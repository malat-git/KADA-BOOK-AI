import React, { useState, useEffect } from 'react';
import { Header } from './components/Header';
import { VoiceInputConsole } from './components/VoiceInputConsole';
import { JsonOutputConsole } from './components/JsonOutputConsole';
import { LedgerDashboard } from './components/LedgerDashboard';
import { StockInventory } from './components/StockInventory';
import { ApiTesterBench } from './components/ApiTesterBench';
import { ProfileVerification } from './components/ProfileVerification';

import {
  CustomerLedger,
  LedgerTransaction,
  ParsedTransaction,
  ParseApiResponse,
  StockItem,
  SupportedLanguage,
  MerchantProfile,
} from './types';

import { INITIAL_CUSTOMERS, INITIAL_STOCK, INITIAL_TRANSACTIONS } from './data/mockData';
import { translations } from './data/translations';

export default function App() {
  const [activeTab, setActiveTab] = useState<'parser' | 'ledger' | 'stock' | 'profile' | 'api'>('parser');
  const [preferredLanguage, setPreferredLanguage] = useState<SupportedLanguage>('en');
  
  const [merchantProfile, setMerchantProfile] = useState<MerchantProfile>({
    merchantName: 'K. Suresh Kumar',
    storeName: 'Sri Lakshmi Provision & Kirana Store',
    phone: '+91 98765 43210',
    businessType: 'Kirana & Provision Store',
    gstOrAadhaar: '33AAAAA0000A1Z5',
    isVerified: true,
    verificationDate: '24/07/2026',
    preferredLanguage: 'en',
  });

  const [inputText, setInputText] = useState<string>('சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [parseResponse, setParseResponse] = useState<ParseApiResponse | null>(null);
  const [executedStatus, setExecutedStatus] = useState<string | null>(null);

  // Live Khata Ledger & Inventory State
  const [customers, setCustomers] = useState<CustomerLedger[]>(INITIAL_CUSTOMERS);
  const [transactions, setTransactions] = useState<LedgerTransaction[]>(INITIAL_TRANSACTIONS);
  const [stockItems, setStockItems] = useState<StockItem[]>(INITIAL_STOCK);
  const [apiStatus, setApiStatus] = useState<'checking' | 'connected' | 'fallback'>('checking');

  // Active translation dictionary
  const currentLangDict = translations[preferredLanguage] || translations.en;

  const handleLanguageChange = (newLang: SupportedLanguage) => {
    setPreferredLanguage(newLang);
    setMerchantProfile((prev) => ({ ...prev, preferredLanguage: newLang }));
    
    // Set default sample prompt according to language
    if (newLang === 'ta') {
      setInputText('சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ');
    } else if (newLang === 'hi') {
      setInputText('रमेश को 500 रुपये उधार दर्ज करो');
    } else if (newLang === 'te') {
      setInputText('సురేష్‌కి 500 రూపాయలు అప్పు రాయు');
    } else if (newLang === 'kn') {
      setInputText('ಸುರೇಶ್ 500 ರೂಪಾಯಿ ಸಾಲ ಬರೆ');
    } else {
      setInputText('Give Ramesh 500 credit');
    }
  };

  // Check backend engine health on mount
  useEffect(() => {
    fetch('/api/health')
      .then((res) => res.json())
      .then((data) => {
        if (data.geminiKeyPresent) {
          setApiStatus('connected');
        } else {
          setApiStatus('fallback');
        }
      })
      .catch(() => {
        setApiStatus('fallback');
      });
  }, []);

  // Total credit dues across all accounts
  const totalOutstanding = customers.reduce((sum, c) => sum + (c.currentBalance || 0), 0);

  // Trigger parsing via backend /api/parse (Display ONLY; does NOT insert automatically)
  const handleParse = async (overrideText?: string) => {
    const textToSubmit = overrideText !== undefined ? overrideText : inputText;
    if (!textToSubmit.trim()) return;

    setIsLoading(true);
    setExecutedStatus(null);

    try {
      const res = await fetch('/api/parse', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({ input: textToSubmit }),
      });

      const responseData: ParseApiResponse = await res.json();
      setParseResponse(responseData);
      // NOTE: Data is NOT inserted automatically into state! User must explicitly click 'Confirm & Save'
    } catch (err: any) {
      console.error('Parsing failed:', err);
      // Fallback response for preview
      setParseResponse({
        success: false,
        data: {
          action: 'ADD_CREDIT',
          customer_name: 'Suresh',
          amount: 500,
          product_name: null,
          quantity: null,
        },
        source: 'fallback-rule-engine',
        error: err?.message || 'Network error',
      });
    } finally {
      setIsLoading(false);
    }
  };

  // Execute Parsed JSON Transaction ONLY when explicitly confirmed by user
  const executeTransaction = (
    parsed: ParsedTransaction,
    rawTextPrompt?: string
  ) => {
    const { action, customer_name, amount, product_name, quantity } = parsed;
    const promptText = rawTextPrompt || inputText;
    const nowStr = new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' });

    let statusMsg = '';

    if (action === 'ADD_CREDIT') {
      const targetName = customer_name || 'Suresh';
      const creditAmt = amount || 500;

      setCustomers((prev) =>
        prev.map((c) => {
          if (c.name.toLowerCase().includes(targetName.toLowerCase())) {
            return {
              ...c,
              currentBalance: c.currentBalance + creditAmt,
              lastTransactionDate: `Today, ${nowStr}`,
            };
          }
          return c;
        })
      );

      const newTx: LedgerTransaction = {
        id: `tx-${Date.now()}`,
        customerName: targetName,
        action: 'ADD_CREDIT',
        amount: creditAmt,
        productName: product_name,
        quantity: quantity,
        timestamp: `Today, ${nowStr}`,
        rawInput: promptText,
        note: 'Voice Entry Confirmed',
      };

      setTransactions((prev) => [newTx, ...prev]);
      statusMsg = `✅ Recorded ₹${creditAmt} Credit for ${targetName} into Khata Ledger!`;
    } else if (action === 'COLLECT_PAYMENT') {
      const targetName = customer_name || 'Ramu';
      const paymentAmt = amount || 200;

      setCustomers((prev) =>
        prev.map((c) => {
          if (c.name.toLowerCase().includes(targetName.toLowerCase())) {
            return {
              ...c,
              currentBalance: Math.max(0, c.currentBalance - paymentAmt),
              lastTransactionDate: `Today, ${nowStr}`,
            };
          }
          return c;
        })
      );

      const newTx: LedgerTransaction = {
        id: `tx-${Date.now()}`,
        customerName: targetName,
        action: 'COLLECT_PAYMENT',
        amount: paymentAmt,
        productName: null,
        quantity: null,
        timestamp: `Today, ${nowStr}`,
        rawInput: promptText,
        note: 'Payment Clearance Confirmed',
      };

      setTransactions((prev) => [newTx, ...prev]);
      statusMsg = `✅ Cleared ₹${paymentAmt} Payment from ${targetName}!`;
    } else if (action === 'ADD_STOCK') {
      const stockName = product_name || 'Atta Flour';
      let qtyNum = typeof quantity === 'number' ? quantity : 10;
      if (typeof quantity === 'string') {
        const match = quantity.match(/\d+/);
        if (match) qtyNum = parseInt(match[0], 10);
      }

      setStockItems((prev) =>
        prev.map((s) => {
          if (s.name.toLowerCase().includes(stockName.toLowerCase()) || stockName.toLowerCase().includes('atta') || stockName.toLowerCase().includes('ஆட்டா')) {
            return {
              ...s,
              quantity: s.quantity + qtyNum,
              lastUpdated: `Today, ${nowStr}`,
            };
          }
          return s;
        })
      );

      const newTx: LedgerTransaction = {
        id: `tx-${Date.now()}`,
        customerName: 'Inventory Inward',
        action: 'ADD_STOCK',
        amount: null,
        productName: stockName,
        quantity: quantity || `${qtyNum} kg`,
        timestamp: `Today, ${nowStr}`,
        rawInput: promptText,
        note: 'Stock Inward Record',
      };

      setTransactions((prev) => [newTx, ...prev]);
      statusMsg = `✅ Added ${quantity || `${qtyNum} kg`} of ${stockName} to Shop Stock!`;
    } else if (action === 'CHECK_BALANCE') {
      const targetName = customer_name || 'Suresh';
      const found = customers.find((c) => c.name.toLowerCase().includes(targetName.toLowerCase()));
      const bal = found ? found.currentBalance : 1250;

      statusMsg = `ℹ️ Khata Balance Query: ${targetName} currently has ₹${bal} pending credit balance.`;
    }

    setExecutedStatus(statusMsg);
    setTimeout(() => setExecutedStatus(null), 5000);
  };

  // Manual actions from Ledger tab
  const handleAddCreditManual = (customerId: string, amount: number, note?: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              currentBalance: c.currentBalance + amount,
              lastTransactionDate: 'Just now',
            }
          : c
      )
    );

    const cust = customers.find((c) => c.id === customerId);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        customerName: cust?.name || 'Customer',
        action: 'ADD_CREDIT',
        amount,
        productName: null,
        quantity: null,
        timestamp: 'Just now',
        rawInput: note || 'Manual Credit Record',
      },
      ...prev,
    ]);
  };

  const handleCollectPaymentManual = (customerId: string, amount: number, note?: string) => {
    setCustomers((prev) =>
      prev.map((c) =>
        c.id === customerId
          ? {
              ...c,
              currentBalance: Math.max(0, c.currentBalance - amount),
              lastTransactionDate: 'Just now',
            }
          : c
      )
    );

    const cust = customers.find((c) => c.id === customerId);
    setTransactions((prev) => [
      {
        id: `tx-${Date.now()}`,
        customerName: cust?.name || 'Customer',
        action: 'COLLECT_PAYMENT',
        amount,
        productName: null,
        quantity: null,
        timestamp: 'Just now',
        rawInput: note || 'Manual Payment Clearance',
      },
      ...prev,
    ]);
  };

  const handleAddNewCustomer = (name: string, phone: string) => {
    const newCust: CustomerLedger = {
      id: `c-${Date.now()}`,
      name,
      phone: phone || '+919876543210',
      currentBalance: 0,
      lastTransactionDate: 'Just added',
      avatarColor: 'bg-orange-600',
      language: preferredLanguage.toUpperCase(),
    };
    setCustomers((prev) => [newCust, ...prev]);
  };

  const handleAddStockQuantity = (id: string, qty: number) => {
    setStockItems((prev) =>
      prev.map((item) => (item.id === id ? { ...item, quantity: item.quantity + qty, lastUpdated: 'Just now' } : item))
    );
  };

  const handleAddNewStockItem = (name: string, category: string, quantity: number, unit: string) => {
    const newItem: StockItem = {
      id: `s-${Date.now()}`,
      name,
      category,
      quantity,
      unit,
      lastUpdated: 'Just now',
      minThreshold: 10,
    };
    setStockItems((prev) => [newItem, ...prev]);
  };

  const handleUpdateProfile = (updated: Partial<MerchantProfile>) => {
    setMerchantProfile((prev) => ({ ...prev, ...updated }));
  };

  return (
    <div className="min-h-screen bg-slate-100 text-slate-900 flex flex-col font-sans">
      {/* Global Header Navigation */}
      <Header
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        apiStatus={apiStatus}
        totalOutstanding={totalOutstanding}
        currentLang={preferredLanguage}
        onChangeLanguage={handleLanguageChange}
        lang={currentLangDict}
        profile={merchantProfile}
      />

      {/* Main Workspace Container */}
      <main className="flex-1 max-w-7xl w-full mx-auto px-4 sm:px-6 lg:px-8 py-6">
        
        {/* Tab 1: Voice & Vernacular Parser */}
        {activeTab === 'parser' && (
          <div className="space-y-6">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              <div className="lg:col-span-7">
                <VoiceInputConsole
                  inputText={inputText}
                  setInputText={setInputText}
                  onParse={handleParse}
                  isLoading={isLoading}
                  lang={currentLangDict}
                  currentLang={preferredLanguage}
                />
              </div>

              <div className="lg:col-span-5">
                <JsonOutputConsole
                  parseResponse={parseResponse}
                  isLoading={isLoading}
                  onExecuteTransaction={(parsed) => executeTransaction(parsed, inputText)}
                  executedStatus={executedStatus}
                  lang={currentLangDict}
                />
              </div>
            </div>
          </div>
        )}

        {/* Tab 2: Khata Credit Ledger */}
        {activeTab === 'ledger' && (
          <LedgerDashboard
            customers={customers}
            transactions={transactions}
            onAddCredit={handleAddCreditManual}
            onCollectPayment={handleCollectPaymentManual}
            onAddNewCustomer={handleAddNewCustomer}
            lang={currentLangDict}
          />
        )}

        {/* Tab 3: Stock & Inventory */}
        {activeTab === 'stock' && (
          <StockInventory
            stockItems={stockItems}
            onAddStockQuantity={handleAddStockQuantity}
            onAddNewItem={handleAddNewStockItem}
            lang={currentLangDict}
          />
        )}

        {/* Tab 4: Store Profile & Verification */}
        {activeTab === 'profile' && (
          <ProfileVerification
            profile={merchantProfile}
            onUpdateProfile={handleUpdateProfile}
            lang={currentLangDict}
            currentLang={preferredLanguage}
            onChangeLanguage={handleLanguageChange}
          />
        )}

        {/* Tab 5: API Docs & Testing */}
        {activeTab === 'api' && <ApiTesterBench />}

      </main>

      {/* Footer */}
      <footer className="bg-white border-t border-slate-200 py-4 text-center text-xs text-slate-500">
        <div className="max-w-7xl mx-auto px-4 flex flex-col sm:flex-row items-center justify-between gap-2">
          <span>
            <strong>{currentLangDict.appName}</strong> • {currentLangDict.appSubtitle}
          </span>
          <span className="font-mono text-slate-400 text-[11px]">
            Gemini 3.6 Flash • Strict JSON Parser <code className="text-orange-600">/api/parse</code>
          </span>
        </div>
      </footer>
    </div>
  );
}
