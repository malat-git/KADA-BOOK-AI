import React, { useState } from 'react';
import { CustomerLedger, LedgerTransaction } from '../types';
import { TranslationDictionary } from '../data/translations';
import { Plus, Minus, Search, Phone, Send, UserPlus, FileText, Clock } from 'lucide-react';

interface LedgerDashboardProps {
  customers: CustomerLedger[];
  transactions: LedgerTransaction[];
  onAddCredit: (customerId: string, amount: number, note?: string) => void;
  onCollectPayment: (customerId: string, amount: number, note?: string) => void;
  onAddNewCustomer: (name: string, phone: string) => void;
  lang: TranslationDictionary;
}

export const LedgerDashboard: React.FC<LedgerDashboardProps> = ({
  customers,
  transactions,
  onAddCredit,
  onCollectPayment,
  onAddNewCustomer,
  lang,
}) => {
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedCustomer, setSelectedCustomer] = useState<CustomerLedger | null>(null);
  const [modalAction, setModalAction] = useState<'credit' | 'payment' | 'new_customer' | null>(null);
  const [actionAmount, setActionAmount] = useState<string>('');
  const [actionNote, setActionNote] = useState<string>('');

  // New customer form state
  const [newCustName, setNewCustName] = useState('');
  const [newCustPhone, setNewCustPhone] = useState('');

  const filteredCustomers = customers.filter(
    (c) =>
      c.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      (c.phone && c.phone.includes(searchTerm))
  );

  const totalCreditDues = customers.reduce((sum, c) => sum + c.currentBalance, 0);

  const handleModalSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const amt = parseFloat(actionAmount);

    if (modalAction === 'credit' && selectedCustomer && !isNaN(amt) && amt > 0) {
      onAddCredit(selectedCustomer.id, amt, actionNote || 'Manual Ledger Entry');
    } else if (modalAction === 'payment' && selectedCustomer && !isNaN(amt) && amt > 0) {
      onCollectPayment(selectedCustomer.id, amt, actionNote || 'Payment Collected');
    } else if (modalAction === 'new_customer' && newCustName.trim()) {
      onAddNewCustomer(newCustName.trim(), newCustPhone.trim());
      setNewCustName('');
      setNewCustPhone('');
    }

    setModalAction(null);
    setSelectedCustomer(null);
    setActionAmount('');
    setActionNote('');
  };

  const getWhatsAppReminderUrl = (customer: CustomerLedger) => {
    const text = encodeURIComponent(
      `வணக்கம் ${customer.name}, Kada-Book AI கணக்கின்படி உங்கள் பாக்கித் தொகை ₹${customer.currentBalance} உள்ளது. தயவுசெய்து செலுத்தவும். (Greetings ${customer.name}, your Kirana store credit balance pending is Rs ${customer.currentBalance}. Please clear via UPI/Cash.)`
    );
    const phoneClean = customer.phone ? customer.phone.replace(/[^0-9]/g, '') : '';
    return phoneClean ? `https://wa.me/${phoneClean}?text=${text}` : `https://wa.me/?text=${text}`;
  };

  return (
    <div className="space-y-6">
      
      {/* Top Banner Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        <div className="bg-gradient-to-br from-amber-500 to-orange-600 rounded-2xl p-5 text-slate-950 shadow-md flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-950/80">
              {lang.totalDues}
            </span>
            <div className="text-3xl font-black font-mono mt-1 text-slate-950">
              ₹{totalCreditDues.toLocaleString('en-IN')}
            </div>
            <span className="text-xs font-semibold text-slate-900/90 mt-1 block">
              Across {customers.filter((c) => c.currentBalance > 0).length} active customers
            </span>
          </div>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang.ledgerTitle}
            </span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
              {customers.length} Accounts
            </div>
            <span className="text-xs text-slate-500 mt-1 block">
              Logged in store khata
            </span>
          </div>
          <button
            onClick={() => setModalAction('new_customer')}
            className="p-3 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-1.5 shadow"
          >
            <UserPlus className="w-4 h-4 text-orange-400" />
            <span>{lang.addCustomer}</span>
          </button>
        </div>

        <div className="bg-white rounded-2xl p-5 border border-slate-200 shadow-sm flex items-center justify-between">
          <div>
            <span className="text-xs font-bold uppercase tracking-wider text-slate-500">
              {lang.recentTransactions}
            </span>
            <div className="text-2xl font-bold font-mono text-slate-900 mt-1">
              {transactions.length} Entries
            </div>
            <span className="text-xs text-slate-500 mt-1 block">
              Audited Ledger Logs
            </span>
          </div>
        </div>
      </div>

      {/* Main Customer List & Controls */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm overflow-hidden">
        
        {/* Search & Header */}
        <div className="p-4 sm:p-5 border-b border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h3 className="text-base font-bold text-slate-900">
              {lang.ledgerTitle}
            </h3>
            <p className="text-xs text-slate-500">
              Manage individual customer credit balances, add credit, collect payments, and send WhatsApp payment reminders.
            </p>
          </div>

          <div className="relative w-full sm:w-64">
            <Search className="w-4 h-4 text-slate-400 absolute left-3 top-3" />
            <input
              type="text"
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              placeholder={lang.searchCustomer}
              className="w-full text-xs font-medium pl-9 pr-3 py-2 bg-slate-50 border border-slate-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-orange-500"
            />
          </div>
        </div>

        {/* Customer Cards Grid */}
        <div className="divide-y divide-slate-100">
          {filteredCustomers.length === 0 ? (
            <div className="p-8 text-center text-slate-500 text-sm">
              No customers found matching "{searchTerm}"
            </div>
          ) : (
            filteredCustomers.map((customer) => (
              <div
                key={customer.id}
                className="p-4 sm:p-5 hover:bg-slate-50/80 transition-colors flex flex-col sm:flex-row sm:items-center justify-between gap-4"
              >
                {/* Customer Info */}
                <div className="flex items-center space-x-3">
                  <div
                    className={`w-11 h-11 rounded-full ${customer.avatarColor} text-white font-bold flex items-center justify-center text-sm shadow-sm`}
                  >
                    {customer.name.slice(0, 2).toUpperCase()}
                  </div>
                  <div>
                    <h4 className="text-sm font-bold text-slate-900 flex items-center gap-2">
                      {customer.name}
                      {customer.language && (
                        <span className="text-[10px] bg-slate-100 text-slate-600 px-1.5 py-0.5 rounded font-medium">
                          {customer.language}
                        </span>
                      )}
                    </h4>
                    <div className="flex items-center space-x-3 text-xs text-slate-500 mt-0.5">
                      {customer.phone && (
                        <span className="flex items-center gap-1">
                          <Phone className="w-3 h-3 text-slate-400" />
                          {customer.phone}
                        </span>
                      )}
                      <span className="flex items-center gap-1">
                        <Clock className="w-3 h-3 text-slate-400" />
                        {customer.lastTransactionDate}
                      </span>
                    </div>
                  </div>
                </div>

                {/* Balance & Actions */}
                <div className="flex items-center justify-between sm:justify-end gap-4 border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                  <div className="text-left sm:text-right">
                    <span className="text-[10px] uppercase font-bold text-slate-400 block tracking-wider">
                      {lang.currentBalance}
                    </span>
                    <span
                      className={`text-lg font-bold font-mono ${
                        customer.currentBalance > 0 ? 'text-amber-600' : 'text-emerald-600'
                      }`}
                    >
                      ₹{customer.currentBalance.toLocaleString('en-IN')}
                    </span>
                  </div>

                  <div className="flex items-center space-x-2">
                    {/* Add Credit Button */}
                    <button
                      onClick={() => {
                        setSelectedCustomer(customer);
                        setModalAction('credit');
                      }}
                      className="px-3 py-1.5 bg-amber-50 hover:bg-amber-100 text-amber-800 border border-amber-200 text-xs font-bold rounded-lg flex items-center gap-1 transition"
                      title="Add credit to this customer balance"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>{lang.giveCredit}</span>
                    </button>

                    {/* Collect Payment Button */}
                    <button
                      onClick={() => {
                        setSelectedCustomer(customer);
                        setModalAction('payment');
                      }}
                      className="px-3 py-1.5 bg-emerald-50 hover:bg-emerald-100 text-emerald-800 border border-emerald-200 text-xs font-bold rounded-lg flex items-center gap-1 transition"
                      title="Collect payment / clear balance"
                    >
                      <Minus className="w-3.5 h-3.5" />
                      <span>{lang.collectPayment}</span>
                    </button>

                    {/* WhatsApp Reminder Button */}
                    {customer.currentBalance > 0 && (
                      <a
                        href={getWhatsAppReminderUrl(customer)}
                        target="_blank"
                        rel="noreferrer"
                        className="p-2 bg-emerald-600 hover:bg-emerald-700 text-white rounded-lg transition shadow-sm"
                        title="Send WhatsApp Khata Payment Reminder"
                      >
                        <Send className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Transaction Audit History Log */}
      <div className="bg-white rounded-2xl border border-slate-200 shadow-sm p-5 space-y-4">
        <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
          <FileText className="w-4 h-4 text-orange-600" />
          {lang.recentTransactions}
        </h3>

        <div className="overflow-x-auto">
          <table className="w-full text-left text-xs">
            <thead>
              <tr className="border-b border-slate-200 text-slate-500 uppercase font-bold text-[10px]">
                <th className="py-2.5 px-3">Timestamp</th>
                <th className="py-2.5 px-3">{lang.customerName}</th>
                <th className="py-2.5 px-3">{lang.actionType}</th>
                <th className="py-2.5 px-3">Vernacular Prompt Input</th>
                <th className="py-2.5 px-3 text-right">{lang.amount}</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-100">
              {transactions.map((tx) => (
                <tr key={tx.id} className="hover:bg-slate-50">
                  <td className="py-3 px-3 text-slate-500 font-mono whitespace-nowrap">{tx.timestamp}</td>
                  <td className="py-3 px-3 font-bold text-slate-900">{tx.customerName}</td>
                  <td className="py-3 px-3">
                    <span
                      className={`text-[10px] font-bold px-2 py-0.5 rounded border ${
                        tx.action === 'ADD_CREDIT'
                          ? 'bg-amber-100 text-amber-800 border-amber-200'
                          : tx.action === 'COLLECT_PAYMENT'
                          ? 'bg-emerald-100 text-emerald-800 border-emerald-200'
                          : tx.action === 'ADD_STOCK'
                          ? 'bg-blue-100 text-blue-800 border-blue-200'
                          : 'bg-purple-100 text-purple-800 border-purple-200'
                      }`}
                    >
                      {tx.action}
                    </span>
                  </td>
                  <td className="py-3 px-3 text-slate-700 italic font-medium max-w-xs truncate">
                    "{tx.rawInput}"
                  </td>
                  <td className="py-3 px-3 text-right font-mono font-bold text-slate-900">
                    {tx.amount ? `₹${tx.amount}` : tx.quantity || '-'}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Modal for Add Credit / Collect Payment / New Customer */}
      {modalAction && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4 animate-scale-in">
            <h3 className="text-lg font-bold text-slate-900">
              {modalAction === 'credit' && `${lang.giveCredit} - ${selectedCustomer?.name}`}
              {modalAction === 'payment' && `${lang.collectPayment} - ${selectedCustomer?.name}`}
              {modalAction === 'new_customer' && lang.addCustomer}
            </h3>

            <form onSubmit={handleModalSubmit} className="space-y-4">
              {modalAction === 'new_customer' ? (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.customerName} *</label>
                    <input
                      type="text"
                      required
                      value={newCustName}
                      onChange={(e) => setNewCustName(e.target.value)}
                      placeholder="e.g. Suresh / சுரேஷ்"
                      className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.phone}</label>
                    <input
                      type="text"
                      value={newCustPhone}
                      onChange={(e) => setNewCustPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </>
              ) : (
                <>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.amount} *</label>
                    <input
                      type="number"
                      required
                      min="1"
                      step="any"
                      value={actionAmount}
                      onChange={(e) => setActionAmount(e.target.value)}
                      placeholder="e.g. 500"
                      className="w-full text-base font-bold font-mono p-3 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                  <div>
                    <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Particulars / Note</label>
                    <input
                      type="text"
                      value={actionNote}
                      onChange={(e) => setActionNote(e.target.value)}
                      placeholder="e.g. Grocery items bill"
                      className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                    />
                  </div>
                </>
              )}

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setModalAction(null)}
                  className="px-4 py-2 bg-slate-100 hover:bg-slate-200 text-slate-700 text-xs font-bold rounded-xl"
                >
                  {lang.cancel}
                </button>
                <button
                  type="submit"
                  className="px-5 py-2 bg-orange-600 hover:bg-orange-700 text-white text-xs font-bold rounded-xl shadow"
                >
                  {lang.confirmSaveBtn}
                </button>
              </div>
            </form>
          </div>
        </div>
      )}

    </div>
  );
};
