
import React, { useState } from 'react';
import { CheckCircle2, Circle, FileText, Pill, Bath, Shirt, Backpack, Plus, Trash2, Edit2, X } from 'lucide-react';
import { ChecklistItem } from '../types';

interface ChecklistProps {
  items: ChecklistItem[];
  onToggle: (id: string) => void;
  onAddItem: (text: string, category: string) => void;
  onUpdateItem: (id: string, updates: Partial<ChecklistItem>) => void;
  onRemoveItem: (id: string) => void;
}

const CATEGORIES = [
  { name: 'Documents', icon: <FileText size={18} /> },
  { name: 'Emergency & Medicine', icon: <Pill size={18} /> },
  { name: 'Toiletries', icon: <Bath size={18} /> },
  { name: 'Apparels', icon: <Shirt size={18} /> },
  { name: 'Essentials', icon: <Backpack size={18} /> }
];

export const Checklist: React.FC<ChecklistProps> = ({ items, onToggle, onAddItem, onUpdateItem, onRemoveItem }) => {
  const [activeCategory, setActiveCategory] = useState(CATEGORIES[0].name);
  const [newItemText, setNewItemText] = useState('');
  const [editingItem, setEditingItem] = useState<ChecklistItem | null>(null);
  const [editValue, setEditValue] = useState('');

  const completedCount = items.filter(i => i.completed).length;
  const progress = Math.round((completedCount / items.length) * 100);

  const filteredItems = items.filter(item => item.category === activeCategory);
  const categoryTotal = filteredItems.length;
  const categoryDone = filteredItems.filter(i => i.completed).length;
  const categoryProgress = categoryTotal > 0 ? Math.round((categoryDone / categoryTotal) * 100) : 0;

  const handleAdd = (e: React.FormEvent) => {
    e.preventDefault();
    if (newItemText.trim()) {
      onAddItem(newItemText.trim(), activeCategory);
      setNewItemText('');
    }
  };

  const handleOpenEdit = (item: ChecklistItem) => {
    setEditingItem(item);
    setEditValue(item.text);
  };

  const handleSaveEdit = (e: React.FormEvent) => {
    e.preventDefault();
    if (editingItem && editValue.trim()) {
      onUpdateItem(editingItem.id, { text: editValue.trim() });
      setEditingItem(null);
    }
  };

  return (
    <div className="space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">
      {/* Header Summary Card */}
      <div className="bg-white p-6 rounded-3xl shadow-sm border border-yellow-100 mx-1">
        <h2 className="font-serif text-2xl font-bold text-stone-800 mb-2">Packing List</h2>
        <p className="text-stone-400 text-[10px] font-bold mb-6 uppercase tracking-[0.2em] italic">Vietnam Honeymoon 2026</p>
        
        <div className="space-y-4">
          <div className="flex justify-between items-end text-[10px] font-bold uppercase tracking-widest text-stone-500">
            <span>Overall Readiness</span>
            <span className="text-yellow-700">{progress}%</span>
          </div>
          <div className="h-1.5 bg-stone-50 rounded-full border border-stone-100 overflow-hidden">
            <div 
              className="h-full bg-yellow-600 transition-all duration-1000 ease-out"
              style={{ width: `${progress}%` }}
            />
          </div>
        </div>
      </div>

      {/* Tab Navigation (Icon Only) */}
      <div className="bg-white p-1.5 rounded-2xl shadow-sm border border-stone-100 mx-1 flex justify-between items-center">
        {CATEGORIES.map((cat) => {
          const isActive = activeCategory === cat.name;
          const catItems = items.filter(i => i.category === cat.name);
          const isCatComplete = catItems.length > 0 && catItems.every(i => i.completed);

          return (
            <button
              key={cat.name}
              onClick={() => {
                setActiveCategory(cat.name);
                setNewItemText('');
              }}
              className={`flex-1 flex flex-col items-center justify-center p-3 rounded-xl transition-all relative ${
                isActive 
                  ? 'bg-stone-900 text-white shadow-md scale-105' 
                  : 'text-stone-400 hover:text-stone-600 hover:bg-stone-50'
              }`}
            >
              {cat.icon}
              {isCatComplete && !isActive && (
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-green-500 rounded-full" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="space-y-4 px-1 animate-in fade-in slide-in-from-right-4 duration-300" key={activeCategory}>
        <div className="flex items-center justify-between px-2 pb-1">
          <h3 className="text-[11px] font-black uppercase tracking-[0.2em] text-stone-500">
            {activeCategory}
          </h3>
          <span className="text-[10px] font-black text-yellow-700 bg-yellow-50 px-2 py-0.5 rounded-full border border-yellow-100">
            {categoryDone}/{categoryTotal} Packed
          </span>
        </div>

        {/* Category Progress Line */}
        <div className="h-0.5 w-full bg-stone-100 rounded-full overflow-hidden mx-1">
          <div 
            className="h-full bg-yellow-500 transition-all duration-500"
            style={{ width: `${categoryProgress}%` }}
          />
        </div>

        <div className="space-y-2.5">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={`group flex items-center gap-2 transition-all duration-300 ${
                item.completed ? 'opacity-60' : 'opacity-100'
              }`}
            >
              <div 
                className={`flex-1 flex items-center justify-between p-4 rounded-2xl transition-all duration-300 ${
                  item.completed 
                    ? 'bg-stone-50/50 border border-transparent' 
                    : 'bg-white border border-stone-100 shadow-sm'
                }`}
              >
                <div 
                  className="flex items-center gap-4 cursor-pointer flex-1"
                  onClick={() => onToggle(item.id)}
                >
                  <div className={`transition-all duration-300 shrink-0 ${item.completed ? 'text-green-500' : 'text-stone-300 group-hover:text-yellow-500'}`}>
                    {item.completed ? <CheckCircle2 size={22} fill="currentColor" stroke="white" /> : <Circle size={22} />}
                  </div>
                  <span className={`text-[13px] font-semibold text-stone-800 leading-tight ${item.completed ? 'line-through text-stone-400' : ''}`}>
                    {item.text}
                  </span>
                </div>

                {/* Integrated Action Group */}
                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0">
                  <button 
                    onClick={() => handleOpenEdit(item)} 
                    className="p-2 text-stone-300 hover:text-yellow-600 transition-colors rounded-lg active:scale-90"
                    title="Edit Item"
                  >
                    <Edit2 size={14} />
                  </button>
                  <button 
                    onClick={() => onRemoveItem(item.id)}
                    className="p-2 text-stone-300 hover:text-red-400 transition-colors rounded-lg active:scale-90"
                    title="Remove Item"
                  >
                    <Trash2 size={14} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          {/* Add Item Form */}
          <form onSubmit={handleAdd} className="mt-6 flex items-center gap-2 px-1">
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                placeholder={`Add to ${activeCategory}...`}
                className="w-full bg-stone-100/50 border-stone-200 border rounded-2xl py-3 px-4 text-xs font-semibold focus:ring-2 focus:ring-yellow-400 focus:bg-white outline-none transition-all pr-10"
              />
              <button 
                type="submit"
                disabled={!newItemText.trim()}
                className={`absolute right-2 top-1/2 -translate-y-1/2 p-1.5 rounded-lg transition-all ${
                  newItemText.trim() ? 'bg-stone-900 text-white shadow-sm' : 'bg-stone-200 text-stone-400'
                }`}
              >
                <Plus size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-stone-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-2xl border border-yellow-100 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-stone-800 text-xl">Edit Item</h3>
              <button onClick={() => setEditingItem(null)} className="text-stone-300 p-1"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSaveEdit} className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Item Name</label>
                <input 
                  autoFocus
                  type="text" 
                  value={editValue}
                  onChange={(e) => setEditValue(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-3 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400"
                  required
                />
              </div>

              <button type="submit" className="w-full bg-stone-800 text-white font-black py-4 rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-stone-100 transition-transform active:scale-95">
                Save Changes
              </button>
            </form>
          </div>
        </div>
      )}

      {/* Completion Celebration */}
      {progress === 100 && (
        <div className="bg-gradient-to-br from-green-50 to-white text-green-700 p-8 rounded-[40px] text-center border border-green-100 animate-in zoom-in duration-500 shadow-xl shadow-green-100/20 mt-4 mx-2">
          <div className="w-16 h-16 bg-green-100 text-green-600 rounded-full flex items-center justify-center mx-auto mb-4">
             <CheckCircle2 size={32} />
          </div>
          <p className="font-serif text-2xl font-bold mb-1">Adventure Ready!</p>
          <p className="text-[10px] font-black uppercase tracking-[0.2em] opacity-70">Everything is packed for Vietnam.</p>
        </div>
      )}
    </div>
  );
};
