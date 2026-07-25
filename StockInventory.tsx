import React, { useState } from 'react';
import { StockItem } from '../types';
import { TranslationDictionary } from '../data/translations';
import { Package, Plus, AlertTriangle } from 'lucide-react';

interface StockInventoryProps {
  stockItems: StockItem[];
  onAddStockQuantity: (id: string, qty: number) => void;
  onAddNewItem: (name: string, category: string, quantity: number, unit: string) => void;
  lang: TranslationDictionary;
}

export const StockInventory: React.FC<StockInventoryProps> = ({
  stockItems,
  onAddStockQuantity,
  onAddNewItem,
  lang,
}) => {
  const [showAddModal, setShowAddModal] = useState(false);
  const [newItemName, setNewItemName] = useState('');
  const [newItemCategory, setNewItemCategory] = useState('Grains & Flour');
  const [newItemQty, setNewItemQty] = useState('');
  const [newItemUnit, setNewItemUnit] = useState('kg');

  const handleAddNewSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const qty = parseFloat(newItemQty);
    if (newItemName.trim() && !isNaN(qty) && qty > 0) {
      onAddNewItem(newItemName.trim(), newItemCategory, qty, newItemUnit);
      setNewItemName('');
      setNewItemQty('');
      setShowAddModal(false);
    }
  };

  return (
    <div className="space-y-6">
      
      {/* Header Info */}
      <div className="bg-white rounded-2xl border border-slate-200 p-5 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h3 className="text-base font-bold text-slate-900 flex items-center gap-2">
            <Package className="w-5 h-5 text-orange-600" />
            {lang.stockTitle}
          </h3>
          <p className="text-xs text-slate-500 mt-0.5">
            Voice actions like "10 kg Sugar added to stock" automatically update shop stock quantities.
          </p>
        </div>

        <button
          onClick={() => setShowAddModal(true)}
          className="px-4 py-2.5 bg-slate-900 hover:bg-slate-800 text-white rounded-xl text-xs font-bold flex items-center gap-2 shadow cursor-pointer"
        >
          <Plus className="w-4 h-4 text-orange-400" />
          <span>{lang.addItem}</span>
        </button>
      </div>

      {/* Stock Cards Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        {stockItems.map((item) => {
          const isLow = item.quantity <= item.minThreshold;
          return (
            <div
              key={item.id}
              className={`bg-white rounded-2xl border p-5 shadow-sm space-y-3 transition-all ${
                isLow ? 'border-amber-300 ring-2 ring-amber-100' : 'border-slate-200 hover:border-slate-300'
              }`}
            >
              <div className="flex items-start justify-between">
                <div>
                  <span className="text-[10px] font-bold text-slate-400 uppercase tracking-wider block">
                    {item.category}
                  </span>
                  <h4 className="text-sm font-bold text-slate-900 mt-0.5">{item.name}</h4>
                </div>
                {isLow && (
                  <span className="flex items-center gap-1 text-[10px] font-bold bg-amber-100 text-amber-800 px-2 py-0.5 rounded-full">
                    <AlertTriangle className="w-3 h-3 text-amber-600" />
                    Low Stock Alert
                  </span>
                )}
              </div>

              <div className="flex items-baseline space-x-2">
                <span className="text-3xl font-black font-mono text-slate-900">{item.quantity}</span>
                <span className="text-sm font-bold text-slate-500">{item.unit}</span>
              </div>

              <div className="flex items-center justify-between text-xs text-slate-500 pt-2 border-t border-slate-100">
                <span>Updated: {item.lastUpdated}</span>
                <div className="flex items-center space-x-1">
                  <button
                    onClick={() => onAddStockQuantity(item.id, 5)}
                    className="px-2 py-1 bg-slate-100 hover:bg-slate-200 text-slate-800 rounded font-bold text-xs cursor-pointer"
                    title="Add +5 Stock"
                  >
                    +5 {item.unit}
                  </button>
                  <button
                    onClick={() => onAddStockQuantity(item.id, 10)}
                    className="px-2 py-1 bg-orange-100 hover:bg-orange-200 text-orange-900 rounded font-bold text-xs cursor-pointer"
                    title="Add +10 Stock"
                  >
                    +10 {item.unit}
                  </button>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Add Item Modal */}
      {showAddModal && (
        <div className="fixed inset-0 bg-slate-950/60 backdrop-blur-xs z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4">
            <h3 className="text-lg font-bold text-slate-900">{lang.addItem}</h3>

            <form onSubmit={handleAddNewSubmit} className="space-y-4">
              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.itemName} *</label>
                <input
                  type="text"
                  required
                  value={newItemName}
                  onChange={(e) => setNewItemName(e.target.value)}
                  placeholder="e.g. Sugar / சர்க்கரை / चीनी"
                  className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                />
              </div>

              <div className="grid grid-cols-2 gap-3">
                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.stockQuantity} *</label>
                  <input
                    type="number"
                    required
                    min="1"
                    value={newItemQty}
                    onChange={(e) => setNewItemQty(e.target.value)}
                    placeholder="25"
                    className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none"
                  />
                </div>

                <div>
                  <label className="block text-xs font-bold text-slate-700 uppercase mb-1">Unit</label>
                  <select
                    value={newItemUnit}
                    onChange={(e) => setNewItemUnit(e.target.value)}
                    className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none bg-white"
                  >
                    <option value="kg">kg (Kilogram)</option>
                    <option value="packets">Packets</option>
                    <option value="litres">Litres</option>
                    <option value="bags">Bags</option>
                    <option value="units">Units</option>
                  </select>
                </div>
              </div>

              <div>
                <label className="block text-xs font-bold text-slate-700 uppercase mb-1">{lang.category}</label>
                <select
                  value={newItemCategory}
                  onChange={(e) => setNewItemCategory(e.target.value)}
                  className="w-full text-sm p-2.5 border border-slate-300 rounded-xl focus:ring-2 focus:ring-orange-500 outline-none bg-white"
                >
                  <option value="Grains & Flour">Grains & Flour</option>
                  <option value="Edible Oils">Edible Oils</option>
                  <option value="Spices & Essentials">Spices & Essentials</option>
                  <option value="Pulses">Pulses</option>
                  <option value="Beverages & Snacks">Beverages & Snacks</option>
                </select>
              </div>

              <div className="flex items-center justify-end space-x-2 pt-2 border-t border-slate-100">
                <button
                  type="button"
                  onClick={() => setShowAddModal(false)}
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
