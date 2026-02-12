
import { CheckCircle2, Circle, FileText, Pill, Bath, Shirt, Backpack, Plus, Trash2, Edit2, X } from 'lucide-react';
import React, { useState } from 'react';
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
      {/* Minimal Header & Progress Indicator */}
      <div className="px-2 pt-2">
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="font-serif text-2xl font-black text-rose-950 leading-tight">Archive</h2>
            <p className="text-stone-400 text-[8px] font-black uppercase tracking-[0.3em] mt-0.5">Pre-Departure Inventory</p>
          </div>
          <div className="text-right">
            <span className="text-xl font-serif font-black text-rose-500">{progress}%</span>
            <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none">Complete</p>
          </div>
        </div>
        <div className="h-[2px] w-full bg-rose-50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-rose-300 to-rose-500 transition-all duration-1000 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </div>

      {/* Tab Navigation - Minimalist */}
      <div className="flex justify-between items-center bg-white/50 backdrop-blur-sm p-1 rounded-2xl border border-rose-50/50 mx-1">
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
              className={`flex-1 flex flex-col items-center justify-center py-3 rounded-xl transition-all relative ${
                isActive 
                  ? 'bg-white text-rose-500 shadow-sm border border-rose-100' 
                  : 'text-stone-300 hover:text-rose-300'
              }`}
            >
              {cat.icon}
              {isCatComplete && !isActive && (
                <div className="absolute top-1.5 right-1.5 w-1.5 h-1.5 bg-emerald-400 rounded-full shadow-sm" />
              )}
            </button>
          );
        })}
      </div>

      {/* Active Tab Content */}
      <div className="space-y-5 px-1 animate-in fade-in duration-300" key={activeCategory}>
        <div className="flex items-center justify-between px-2">
          <h3 className="text-[9px] font-black uppercase tracking-[0.3em] text-rose-300">
            {activeCategory}
          </h3>
          <span className="text-[8px] font-black text-stone-400 uppercase tracking-widest">
            {categoryDone} of {categoryTotal}
          </span>
        </div>

        <div className="space-y-2.5">
          {filteredItems.map((item) => (
            <div 
              key={item.id} 
              className={`group flex items-center transition-all duration-500 ${
                item.completed ? 'opacity-50' : 'opacity-100'
              }`}
            >
              <div 
                className={`flex-1 flex items-center justify-between px-5 py-4 rounded-[24px] transition-all duration-300 ${
                  item.completed 
                    ? 'bg-stone-50/50 border border-stone-100/50' 
                    : 'bg-white border border-rose-50 shadow-sm'
                }`}
              >
                <div 
                  className="flex items-center gap-4 cursor-pointer flex-1"
                  onClick={() => onToggle(item.id)}
                >
                  <div className={`transition-all duration-500 shrink-0 ${item.completed ? 'text-emerald-500' : 'text-rose-200'}`}>
                    {item.completed ? <CheckCircle2 size={20} fill="currentColor" stroke="white" /> : <Circle size={20} />}
                  </div>
                  <span className={`text-[13px] font-bold text-rose-950 leading-tight ${item.completed ? 'line-through text-stone-300' : ''}`}>
                    {item.text}
                  </span>
                </div>

                <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity ml-2 shrink-0">
                  <button onClick={() => handleOpenEdit(item)} className="p-2 text-stone-300 hover:text-rose-500">
                    <Edit2 size={12} />
                  </button>
                  <button onClick={() => onRemoveItem(item.id)} className="p-2 text-stone-300 hover:text-rose-600">
                    <Trash2 size={12} />
                  </button>
                </div>
              </div>
            </div>
          ))}

          <form onSubmit={handleAdd} className="mt-6 flex items-center gap-2 px-1">
            <div className="flex-1 relative">
              <input 
                type="text" 
                value={newItemText}
                onChange={(e) => setNewItemText(e.target.value)}
                placeholder={`Add to ${activeCategory}...`}
                className="w-full bg-white border border-rose-100/50 rounded-2xl py-3.5 px-5 text-xs font-bold text-rose-950 focus:border-rose-300 outline-none transition-all pr-12 shadow-sm"
              />
              <button 
                type="submit"
                disabled={!newItemText.trim()}
                className={`absolute right-1.5 top-1/2 -translate-y-1/2 p-2 rounded-xl transition-all ${
                  newItemText.trim() ? 'bg-rose-500 text-white shadow-md shadow-rose-100' : 'bg-stone-100 text-stone-300'
                }`}
              >
                <Plus size={16} />
              </button>
            </div>
          </form>
        </div>
      </div>

      {/* Completion Notification */}
      {progress === 100 && (
        <div className="pt-4 text-center animate-in zoom-in duration-500">
          <div className="inline-flex items-center gap-2 px-6 py-3 bg-emerald-50 text-emerald-600 rounded-full border border-emerald-100">
             <CheckCircle2 size={16} />
             <span className="text-[10px] font-black uppercase tracking-widest">Collection Complete</span>
          </div>
        </div>
      )}

      {/* Edit Modal */}
      {editingItem && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-rose-950/20 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white p-8 rounded-[40px] shadow-2xl border border-rose-50 space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-[11px] font-black text-rose-300 uppercase tracking-[0.4em]">Edit Entry</h4>
              <button onClick={() => setEditingItem(null)} className="p-2 text-rose-200"><X size={24} /></button>
            </div>
            <form onSubmit={handleSaveEdit} className="space-y-6">
              <input 
                type="text" 
                value={editValue} 
                onChange={(e) => setEditValue(e.target.value)}
                className="w-full bg-[#fffafb] border border-rose-50 rounded-2xl px-6 py-4 text-sm font-bold text-rose-900 outline-none focus:ring-1 focus:ring-rose-400"
              />
              <button type="submit" className="w-full bg-rose-500 text-white text-[11px] font-black uppercase tracking-widest py-5 rounded-[22px] shadow-xl shadow-rose-100">Update Archive</button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
