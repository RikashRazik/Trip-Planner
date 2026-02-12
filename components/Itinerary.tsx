
import React, { useState } from 'react';
import { MapPin, Clock, CalendarDays, Sparkles, Plus, Edit2, Trash2, X } from 'lucide-react';
import { DayPlan, ItineraryItem } from '../types';

interface ItineraryProps {
  data: DayPlan[];
  onAddItem: (dayNumber: number, item: Omit<ItineraryItem, 'id'>) => void;
  onUpdateItem: (dayNumber: number, itemId: string, updates: Partial<ItineraryItem>) => void;
  onRemoveItem: (dayNumber: number, itemId: string) => void;
}

export const Itinerary: React.FC<ItineraryProps> = ({ data, onAddItem, onUpdateItem, onRemoveItem }) => {
  const [activeDay, setActiveDay] = useState(1);
  const [editingItem, setEditingItem] = useState<{ dayNumber: number; item: ItineraryItem } | null>(null);
  const [isAdding, setIsAdding] = useState(false);

  const [formState, setFormState] = useState({
    time: '',
    activity: '',
    description: '',
    location: ''
  });

  const currentDayData = data.find(day => day.dayNumber === activeDay);

  const handleOpenAdd = () => {
    setFormState({ time: '', activity: '', description: '', location: '' });
    setIsAdding(true);
  };

  const handleOpenEdit = (dayNumber: number, item: ItineraryItem) => {
    setFormState({
      time: item.time,
      activity: item.activity,
      description: item.description || '',
      location: item.location || ''
    });
    setEditingItem({ dayNumber, item });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (isAdding) {
      onAddItem(activeDay, formState);
      setIsAdding(false);
    } else if (editingItem) {
      onUpdateItem(editingItem.dayNumber, editingItem.item.id, formState);
      setEditingItem(null);
    }
  };

  return (
    <div className="space-y-6 landscape:space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="px-1 flex justify-between items-end">
        <div>
          <h2 className="font-serif text-2xl landscape:text-xl font-black text-rose-950 tracking-tight">The Journal</h2>
          <p className="text-rose-600/80 text-[10px] landscape:text-[8px] uppercase tracking-widest font-black italic">Curated Chapters</p>
        </div>
        <div className="bg-rose-50 p-2.5 landscape:p-1.5 rounded-2xl text-rose-600 border border-rose-100 shadow-sm">
          <CalendarDays size={18} className="landscape:w-4 landscape:h-4" />
        </div>
      </div>

      <div className="flex gap-1.5 px-0.5">
        {data.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setActiveDay(day.dayNumber)}
            className={`flex-1 flex flex-col items-center py-3 landscape:py-1.5 rounded-2xl transition-all duration-300 border ${
              activeDay === day.dayNumber
                ? 'bg-rose-500 text-white border-rose-500 shadow-xl shadow-rose-200/50 scale-105 z-10'
                : 'bg-white text-stone-400 border-rose-100 hover:border-rose-300'
            }`}
          >
            <span className="text-[14px] landscape:text-[12px] font-black leading-none">0{day.dayNumber}</span>
            <span className="text-[7px] font-black uppercase tracking-tighter mt-1 opacity-80">AUG</span>
          </button>
        ))}
      </div>

      {currentDayData && (
        <div className="animate-in fade-in zoom-in-95 duration-300">
          <div className="mb-8 landscape:mb-4 px-1.5">
            <div className="flex items-center justify-between gap-4">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5 mb-1.5 landscape:mb-0.5">
                  <Sparkles size={10} className="text-rose-500 shrink-0" />
                  <p className="text-[9px] landscape:text-[8px] uppercase tracking-[0.3em] font-black text-stone-500 whitespace-nowrap overflow-hidden text-ellipsis">{currentDayData.date}</p>
                </div>
                <h3 className="font-serif text-2xl landscape:text-lg font-black text-rose-950 tracking-tight leading-tight truncate">
                  {currentDayData.city}
                </h3>
              </div>
              
              <div className="flex items-center gap-2 shrink-0">
                <button 
                  onClick={handleOpenAdd}
                  className="bg-rose-600 text-white p-3 landscape:p-2 rounded-xl active:scale-90 transition-transform shadow-lg shadow-rose-200/30"
                >
                  <Plus size={18} className="landscape:w-4 landscape:h-4" />
                </button>
                <div className="bg-white text-rose-600 text-[8px] font-black uppercase tracking-widest px-3 py-2.5 landscape:py-1.5 rounded-xl border border-rose-100 flex items-center gap-1.5 shadow-sm whitespace-nowrap">
                  <span className="w-1.5 h-1.5 bg-rose-500 rounded-full animate-pulse" />
                  {currentDayData.items.length} STOPS
                </div>
              </div>
            </div>
          </div>

          <div className="space-y-5 landscape:space-y-0 landscape:grid landscape:grid-cols-2 landscape:gap-4 px-0.5">
            {currentDayData.items.length === 0 ? (
              <div className="col-span-full bg-rose-50/30 border-2 border-dashed border-rose-200 rounded-[32px] p-12 text-center italic text-stone-500 text-xs font-medium">
                No stops planned for this chapter. Click + to add one.
              </div>
            ) : (
              currentDayData.items.map((item, iIdx) => (
                <div 
                  key={item.id} 
                  className="bg-white p-6 landscape:p-4 rounded-[36px] landscape:rounded-[24px] shadow-sm border border-rose-100 flex gap-6 landscape:gap-4 relative group transition-all hover:border-rose-300 hover:shadow-md active:scale-[0.99]"
                >
                  <div className="flex flex-col items-center gap-2 min-w-[54px] landscape:min-w-[45px] pt-1">
                    <div className="w-9 h-9 landscape:w-7 landscape:h-7 rounded-2xl landscape:rounded-xl bg-rose-50 flex items-center justify-center text-rose-500 group-hover:bg-rose-600 group-hover:text-white transition-all duration-500 shadow-sm border border-rose-100">
                      <Clock size={14} className="landscape:w-3.5 landscape:h-3.5" />
                    </div>
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-[13px] landscape:text-[11px] font-black text-rose-950 tracking-tighter">
                        {item.time.split(' ')[0]}
                      </span>
                      <span className="text-[8px] landscape:text-[7px] text-stone-500 font-black uppercase tracking-widest mt-1">{item.time.split(' ')[1] || 'PM'}</span>
                    </div>
                  </div>
                  
                  <div className="flex-1 space-y-2 landscape:space-y-0.5 overflow-hidden">
                    <div className="flex justify-between items-start">
                      <h4 className="font-black text-rose-950 text-base landscape:text-sm leading-snug truncate">
                        {item.activity}
                      </h4>
                      <div className="flex items-center gap-1 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleOpenEdit(activeDay, item)} className="text-stone-400 hover:text-rose-600 p-2 landscape:p-1">
                          <Edit2 size={14} className="landscape:w-3.5 landscape:h-3.5" />
                        </button>
                        <button onClick={() => onRemoveItem(activeDay, item.id)} className="text-stone-400 hover:text-rose-700 p-2 landscape:p-1">
                          <Trash2 size={14} className="landscape:w-3.5 landscape:h-3.5" />
                        </button>
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-[12px] landscape:text-[10px] text-stone-600 font-medium leading-relaxed italic pr-4 line-clamp-2">
                        {item.description}
                      </p>
                    )}
                    {item.location && (
                      <div className="flex items-center gap-2 text-rose-600 pt-1">
                        <MapPin size={12} className="opacity-80 landscape:w-3 landscape:h-3" />
                        <span className="text-[9px] landscape:text-[8px] font-black uppercase tracking-[0.2em] truncate">{item.location}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Connectors - hidden in landscape grid */}
                  {iIdx < currentDayData.items.length - 1 && (
                    <div className="absolute left-[43px] bottom-[-24px] w-[1px] h-6 bg-rose-200 landscape:hidden" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {(isAdding || editingItem) && (
        <div className="fixed inset-0 z-[120] flex items-center justify-center px-6 bg-rose-950/20 backdrop-blur-sm overflow-y-auto">
          <div className="my-8 w-full max-w-sm landscape:max-w-xl bg-white p-8 landscape:p-6 rounded-[40px] landscape:rounded-[32px] shadow-2xl border border-rose-100 space-y-6 landscape:space-y-4 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-black text-rose-950 text-2xl landscape:text-xl">{isAdding ? 'New Stop' : 'Edit Stop'}</h3>
              <button onClick={() => { setIsAdding(false); setEditingItem(null); }} className="text-stone-400 p-1.5"><X size={28} className="landscape:w-6 landscape:h-6" /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-5 landscape:space-y-3">
              <div className="grid grid-cols-2 gap-4">
                <div className="space-y-2">
                  <label className="text-[10px] landscape:text-[8px] font-black text-stone-500 uppercase tracking-widest pl-1">Time</label>
                  <input 
                    type="text" 
                    value={formState.time}
                    onChange={(e) => setFormState({...formState, time: e.target.value})}
                    placeholder="10:00 AM"
                    className="w-full bg-rose-50/30 border border-rose-100 rounded-2xl landscape:rounded-xl px-5 py-4 landscape:py-3 text-sm font-bold text-rose-950 outline-none focus:ring-1 focus:ring-rose-400"
                    required
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-[10px] landscape:text-[8px] font-black text-stone-500 uppercase tracking-widest pl-1">Activity</label>
                  <input 
                    type="text" 
                    value={formState.activity}
                    onChange={(e) => setFormState({...formState, activity: e.target.value})}
                    placeholder="E.g. Cafe Visit"
                    className="w-full bg-rose-50/30 border border-rose-100 rounded-2xl landscape:rounded-xl px-5 py-4 landscape:py-3 text-sm font-bold text-rose-950 outline-none focus:ring-1 focus:ring-rose-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-[10px] landscape:text-[8px] font-black text-stone-500 uppercase tracking-widest pl-1">Description</label>
                <textarea 
                  value={formState.description}
                  onChange={(e) => setFormState({...formState, description: e.target.value})}
                  placeholder="Details..."
                  className="w-full bg-rose-50/30 border border-rose-100 rounded-2xl landscape:rounded-xl px-5 py-4 landscape:py-3 text-sm font-medium text-stone-800 outline-none focus:ring-1 focus:ring-rose-400 min-h-[100px] landscape:min-h-[60px]"
                />
              </div>

              <div className="space-y-2">
                <label className="text-[10px] landscape:text-[8px] font-black text-stone-500 uppercase tracking-widest pl-1">Location</label>
                <input 
                  type="text" 
                  value={formState.location}
                  onChange={(e) => setFormState({...formState, location: e.target.value})}
                  placeholder="Street name or Venue"
                  className="w-full bg-rose-50/30 border border-rose-100 rounded-2xl landscape:rounded-xl px-5 py-4 landscape:py-3 text-sm font-bold text-rose-950 outline-none focus:ring-1 focus:ring-rose-400"
                />
              </div>

              <button type="submit" className="w-full bg-rose-600 text-white font-black py-5 landscape:py-4 rounded-[22px] landscape:rounded-[18px] text-xs uppercase tracking-[0.2em] shadow-xl shadow-rose-200/50 transition-all active:scale-95 hover:bg-rose-700">
                Update Journal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
