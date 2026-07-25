export type TransactionAction = 'ADD_CREDIT' | 'COLLECT_PAYMENT' | 'ADD_STOCK' | 'CHECK_BALANCE';

export type SupportedLanguage = 'en' | 'ta' | 'hi' | 'te' | 'kn';

export interface MerchantProfile {
  merchantName: string;
  storeName: string;
  phone: string;
  businessType: string;
  gstOrAadhaar: string;
  isVerified: boolean;
  verificationDate?: string;
  preferredLanguage: SupportedLanguage;
}

export interface ParsedTransaction {
  action: TransactionAction;
  customer_name: string | null;
  amount: number | null;
  product_name: string | null;
  quantity: number | string | null;
}

export interface ParseApiResponse {
  success: boolean;
  data: ParsedTransaction;
  rawResponse?: string;
  latencyMs?: number;
  source: 'gemini-3.6-flash' | 'fallback-rule-engine';
  error?: string;
}

export interface CustomerLedger {
  id: string;
  name: string;
  phone?: string;
  currentBalance: number; // Positive = customer owes money (Credit balance)
  lastTransactionDate: string;
  avatarColor: string;
  language?: string;
}

export interface LedgerTransaction {
  id: string;
  customerId?: string;
  customerName: string;
  action: TransactionAction;
  amount: number | null;
  productName: string | null;
  quantity: number | string | null;
  timestamp: string;
  note?: string;
  rawInput: string;
}

export interface StockItem {
  id: string;
  name: string;
  category: string;
  quantity: number;
  unit: string;
  lastUpdated: string;
  minThreshold: number;
}

export interface VernacularPreset {
  id: string;
  label: string;
  language: 'Tamil' | 'Hindi' | 'Telugu' | 'Kannada' | 'Tanglish' | 'Hinglish' | 'English';
  text: string;
  translation: string;
  expectedAction: TransactionAction;
}
