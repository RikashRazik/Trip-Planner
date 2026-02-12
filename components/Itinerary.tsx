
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
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* Header Section */}
      <div className="px-1 flex justify-between items-end">
        <div>
          <h2 className="font-serif text-2xl font-bold text-stone-800 tracking-tight">The Journal</h2>
          <p className="text-stone-400 text-[9px] uppercase tracking-widest font-black italic">Honeymoon Chapters</p>
        </div>
        <div className="bg-yellow-50 p-2.5 rounded-xl text-yellow-700 border border-yellow-200/50 shadow-sm shadow-yellow-100/50">
          <CalendarDays size={18} />
        </div>
      </div>

      {/* Modern Day Selector */}
      <div className="flex gap-1.5 px-0.5">
        {data.map((day) => (
          <button
            key={day.dayNumber}
            onClick={() => setActiveDay(day.dayNumber)}
            className={`flex-1 flex flex-col items-center py-2 rounded-xl transition-all duration-300 border ${
              activeDay === day.dayNumber
                ? 'bg-stone-900 text-white border-stone-900 shadow-lg shadow-stone-200 scale-105 z-10'
                : 'bg-white text-stone-400 border-stone-100 hover:border-yellow-200'
            }`}
          >
            <span className="text-[12px] font-black">0{day.dayNumber}</span>
            <span className="text-[6px] font-black uppercase tracking-tighter opacity-60">AUG</span>
          </button>
        ))}
      </div>

      {/* Active Day Header Area */}
      {currentDayData && (
        <div className="animate-in fade-in zoom-in-95 duration-300">
          <div className="mb-6 px-1.5">
            <div className="flex items-center justify-between">
              <div className="space-y-0">
                <div className="flex items-center gap-1">
                  <Sparkles size={8} className="text-yellow-600" />
                  <p className="text-[8px] uppercase tracking-[0.3em] font-black text-stone-400">{currentDayData.date}</p>
                </div>
                <h3 className="font-serif text-xl font-bold text-stone-800 tracking-tight">{currentDayData.city}</h3>
              </div>
              
              <div className="flex items-center gap-2">
                {/* Add Stop Button */}
                <button 
                  onClick={handleOpenAdd}
                  className="bg-stone-900 text-white p-2 rounded-xl active:scale-90 transition-transform shadow-lg shadow-stone-200"
                >
                  <Plus size={14} />
                </button>
                {/* Green Purpose Widget */}
                <div className="bg-green-50 text-green-700 text-[8px] font-black uppercase tracking-widest px-3 py-1.5 rounded-xl border border-green-200/50 flex items-center gap-1.5 shadow-sm shadow-green-100/30">
                  <span className="w-1 h-1 bg-green-500 rounded-full animate-pulse" />
                  {currentDayData.items.length} STOPS
                </div>
              </div>
            </div>
          </div>

          {/* Activity Cards */}
          <div className="space-y-3 px-0.5">
            {currentDayData.items.length === 0 ? (
              <div className="bg-stone-50/50 border-2 border-dashed border-stone-200 rounded-[22px] p-8 text-center italic text-stone-400 text-xs">
                No stops planned for this day. Click + to add one.
              </div>
            ) : (
              currentDayData.items.map((item, iIdx) => (
                <div 
                  key={item.id} 
                  className="bg-white p-3.5 rounded-[22px] shadow-sm border border-stone-100/60 flex gap-4 relative group transition-all hover:border-yellow-200/50 hover:shadow-md active:scale-[0.99]"
                >
                  {/* Time Indicator */}
                  <div className="flex flex-col items-center gap-1 min-w-[42px] pt-0.5">
                    <div className="w-6 h-6 rounded-full bg-stone-50 flex items-center justify-center text-yellow-600 mb-0.5 group-hover:bg-yellow-50 transition-colors">
                      <Clock size={10} />
                    </div>
                    <div className="flex flex-col items-center leading-none">
                      <span className="text-[11px] font-black text-stone-800 tracking-tighter">
                        {item.time.split(' ')[0]}
                      </span>
                      <span className="text-[6px] text-stone-400 font-black uppercase tracking-widest">{item.time.split(' ')[1] || 'PM'}</span>
                    </div>
                  </div>
                  
                  {/* Text Content */}
                  <div className="flex-1 space-y-1">
                    <div className="flex justify-between items-start pr-1">
                      <h4 className="font-black text-stone-800 text-[13px] leading-snug">
                        {item.activity}
                      </h4>
                      {/* Controls - visible on hover or mobile always if needed */}
                      <div className="flex items-center gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <button onClick={() => handleOpenEdit(activeDay, item)} className="text-stone-300 hover:text-yellow-600 p-1">
                          <Edit2 size={10} />
                        </button>
                        <button onClick={() => onRemoveItem(activeDay, item.id)} className="text-stone-300 hover:text-red-500 p-1">
                          <Trash2 size={10} />
                        </button>
                      </div>
                    </div>
                    {item.description && (
                      <p className="text-[10px] text-stone-400 font-medium leading-relaxed italic pr-8">
                        {item.description}
                      </p>
                    )}
                    {item.location && (
                      <div className="flex items-center gap-1 text-yellow-700/60 pt-0.5">
                        <MapPin size={8} />
                        <span className="text-[7px] font-black uppercase tracking-widest">{item.location}</span>
                      </div>
                    )}
                  </div>
                  
                  {/* Visual Connector Line */}
                  {iIdx < currentDayData.items.length - 1 && (
                    <div className="absolute left-[34px] bottom-[-16px] w-[1px] h-4 bg-stone-100" />
                  )}
                </div>
              ))
            )}
          </div>
        </div>
      )}

      {/* Modal for Add/Edit */}
      {(isAdding || editingItem) && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-stone-900/40 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-2xl border border-yellow-100 space-y-5 animate-in zoom-in-95 duration-200">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-stone-800 text-xl">{isAdding ? 'New Stop' : 'Edit Stop'}</h3>
              <button onClick={() => { setIsAdding(false); setEditingItem(null); }} className="text-stone-300 p-1"><X size={24} /></button>
            </div>
            
            <form onSubmit={handleSubmit} className="space-y-4">
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Time</label>
                  <input 
                    type="text" 
                    value={formState.time}
                    onChange={(e) => setFormState({...formState, time: e.target.value})}
                    placeholder="10:00 AM"
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400"
                    required
                  />
                </div>
                <div className="space-y-1">
                  <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Activity</label>
                  <input 
                    type="text" 
                    value={formState.activity}
                    onChange={(e) => setFormState({...formState, activity: e.target.value})}
                    placeholder="Visit Cafe"
                    className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400"
                    required
                  />
                </div>
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Description</label>
                <textarea 
                  value={formState.description}
                  onChange={(e) => setFormState({...formState, description: e.target.value})}
                  placeholder="Short note about the plan..."
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-medium outline-none focus:ring-1 focus:ring-yellow-400 min-h-[80px]"
                />
              </div>

              <div className="space-y-1">
                <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Location</label>
                <input 
                  type="text" 
                  value={formState.location}
                  onChange={(e) => setFormState({...formState, location: e.target.value})}
                  placeholder="e.g. Old Quarter"
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400"
                />
              </div>

              <button type="submit" className="w-full bg-stone-800 text-white font-black py-4 rounded-2xl text-[11px] uppercase tracking-widest shadow-xl shadow-stone-100 transition-transform active:scale-95">
                Save to Journal
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
