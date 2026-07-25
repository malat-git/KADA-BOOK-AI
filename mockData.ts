import { CustomerLedger, LedgerTransaction, StockItem } from '../types';

export const INITIAL_CUSTOMERS: CustomerLedger[] = [
  {
    id: 'c1',
    name: 'சுரேஷ் (Suresh)',
    phone: '+919876543210',
    currentBalance: 1250,
    lastTransactionDate: 'Today, 10:30 AM',
    avatarColor: 'bg-amber-500',
    language: 'Tamil',
  },
  {
    id: 'c2',
    name: 'Ramesh (रमेश)',
    phone: '+919812345678',
    currentBalance: 800,
    lastTransactionDate: 'Yesterday, 06:15 PM',
    avatarColor: 'bg-emerald-600',
    language: 'Hindi/Tanglish',
  },
  {
    id: 'c3',
    name: 'ராமு (Ramu)',
    phone: '+919944112233',
    currentBalance: 450,
    lastTransactionDate: '2 days ago',
    avatarColor: 'bg-indigo-600',
    language: 'Tamil',
  },
  {
    id: 'c4',
    name: 'Priya Sharma',
    phone: '+919711223344',
    currentBalance: 2100,
    lastTransactionDate: '3 days ago',
    avatarColor: 'bg-rose-500',
    language: 'English/Hindi',
  },
  {
    id: 'c5',
    name: 'Anand Reddy',
    phone: '+919888776655',
    currentBalance: 0,
    lastTransactionDate: '5 days ago',
    avatarColor: 'bg-blue-600',
    language: 'Telugu',
  },
];

export const INITIAL_STOCK: StockItem[] = [
  {
    id: 's1',
    name: 'ஆட்டா மாவு (Aashirvaad Atta)',
    category: 'Grains & Flour',
    quantity: 45,
    unit: 'kg',
    lastUpdated: 'Today',
    minThreshold: 10,
  },
  {
    id: 's2',
    name: 'Fortune Sunflower Oil (1L)',
    category: 'Edible Oils',
    quantity: 18,
    unit: 'packets',
    lastUpdated: 'Yesterday',
    minThreshold: 5,
  },
  {
    id: 's3',
    name: 'Ponni Boiled Rice',
    category: 'Grains',
    quantity: 120,
    unit: 'kg',
    lastUpdated: '3 days ago',
    minThreshold: 25,
  },
  {
    id: 's4',
    name: 'Tata Salt (1kg)',
    category: 'Spices & Essentials',
    quantity: 8,
    unit: 'packets',
    lastUpdated: '4 days ago',
    minThreshold: 10,
  },
  {
    id: 's5',
    name: 'Toor Dal (துவரம் பருப்பு)',
    category: 'Pulses',
    quantity: 32,
    unit: 'kg',
    lastUpdated: '1 week ago',
    minThreshold: 15,
  },
];

export const INITIAL_TRANSACTIONS: LedgerTransaction[] = [
  {
    id: 'tx-101',
    customerName: 'சுரேஷ் (Suresh)',
    action: 'ADD_CREDIT',
    amount: 500,
    productName: 'Groceries / provisions',
    quantity: null,
    timestamp: '2026-07-24 10:30 AM',
    rawInput: 'சுரேஷுக்கு 500 ரூபாய் கடன் குறிச்சிக்கோ',
    note: 'Added via Voice Assistant'
  },
  {
    id: 'tx-100',
    customerName: 'Ramesh (रमेश)',
    action: 'COLLECT_PAYMENT',
    amount: 300,
    productName: null,
    quantity: null,
    timestamp: '2026-07-23 06:15 PM',
    rawInput: 'Ramesh paid back 300 rupees',
    note: 'Partial Khata clearance'
  },
  {
    id: 'tx-099',
    customerName: 'Store Inventory',
    action: 'ADD_STOCK',
    amount: null,
    productName: 'ஆட்டா மாவு (Atta Flour)',
    quantity: '10 kg',
    timestamp: '2026-07-22 03:00 PM',
    rawInput: '10 கிலோ ஆட்டா மாவு ஸ்டாக் வந்துருக்கு',
    note: 'Stock Inward'
  }
];
