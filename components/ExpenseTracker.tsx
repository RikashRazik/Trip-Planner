
import React, { useState } from 'react';
import { Plus, Trash2, IndianRupee, Utensils, ShoppingBag, Car, Signal, AlertCircle, Edit2, X, Plane, ShieldCheck, Ticket, CheckCircle2, Circle } from 'lucide-react';
import { Expense, FlightDetails, VisaDetails } from '../types';
import { TOTAL_BUDGET_INR, EXPENSE_CATEGORIES, PERSONAL_SPENDING_TARGET, VND_TO_INR_RATE } from '../constants';

interface ExpenseTrackerProps {
  expenses: Expense[];
  onAddExpense: (name: string, vnd: number, category?: string) => void;
  onRemoveExpense: (id: string) => void;
  onUpdateExpense: (id: string, updates: Partial<Expense>) => void;
}

enum SubTab {
  PERSONAL = 'personal',
  FLIGHTS = 'flights',
  TRIP = 'trip'
}

export const ExpenseTracker: React.FC<ExpenseTrackerProps> = ({ expenses, onAddExpense, onRemoveExpense, onUpdateExpense }) => {
  const [activeSubTab, setActiveSubTab] = useState<SubTab>(SubTab.PERSONAL);
  const [name, setName] = useState('');
  const [inrValue, setInrValue] = useState('');
  const [category, setCategory] = useState(EXPENSE_CATEGORIES[0].name);
  const [showAdd, setShowAdd] = useState(false);
  
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [tempItemName, setTempItemName] = useState<string>('');
  const [tempItemInr, setTempItemInr] = useState<string>('');

  const totalSpent = expenses.filter(e => e.isPaid).reduce((sum, e) => sum + e.inr, 0);
  const remaining = TOTAL_BUDGET_INR - totalSpent;
  const totalProgress = Math.min((totalSpent / TOTAL_BUDGET_INR) * 100, 100);

  const personalExpenses = expenses.filter(e => e.type === 'personal');
  const flightExpenses = expenses.filter(e => e.fixedType === 'flights');
  const tripExpenses = expenses.filter(e => e.fixedType === 'trip');
  const visaExpenses = expenses.filter(e => e.fixedType === 'visa');

  const personalSpent = personalExpenses.filter(e => e.isPaid).reduce((sum, e) => sum + e.inr, 0);
  const personalProgress = Math.min((personalSpent / PERSONAL_SPENDING_TARGET) * 100, 100);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!name || !inrValue) return;
    const calculatedVnd = parseFloat(inrValue) / VND_TO_INR_RATE;
    onAddExpense(name, calculatedVnd, category);
    setName('');
    setInrValue('');
    setShowAdd(false);
  };

  const startEditingItem = (expense: Expense) => {
    setEditingItemId(expense.id);
    setTempItemName(expense.name);
    setTempItemInr(expense.inr.toString());
  };

  const saveItemChanges = (id: string) => {
    const newInr = parseFloat(tempItemInr);
    const updates: Partial<Expense> = {
      name: tempItemName,
      inr: isNaN(newInr) ? 0 : newInr,
      vnd: isNaN(newInr) ? 0 : newInr / VND_TO_INR_RATE,
    };
    onUpdateExpense(id, updates);
    setEditingItemId(null);
  };

  const toggleIsPaid = (expense: Expense) => {
    onUpdateExpense(expense.id, { isPaid: !expense.isPaid });
  };

  const getIconForCategory = (cat?: string) => {
    switch(cat) {
      case 'Dining & Cafes': return <Utensils size={14} />;
      case 'Shopping': return <ShoppingBag size={14} />;
      case 'Local Transport': return <Car size={14} />;
      case 'Connectivity': return <Signal size={14} />;
      case 'Contingency': return <AlertCircle size={14} />;
      default: return <IndianRupee size={14} />;
    }
  };

  const Checkbox = ({ checked, onClick }: { checked: boolean; onClick: () => void }) => (
    <button 
      onClick={(e) => { e.stopPropagation(); onClick(); }} 
      className={`transition-all duration-300 shrink-0 transform active:scale-125 ${checked ? 'text-rose-500' : 'text-rose-200 hover:text-rose-400'}`}
    >
      {checked ? <CheckCircle2 size={24} fill="currentColor" stroke="white" /> : <Circle size={24} />}
    </button>
  );

  const ActionButtons = ({ onEdit, onDelete, className = "" }: { onEdit: () => void; onDelete: () => void; className?: string }) => (
    <div className={`flex items-center gap-1 ${className}`}>
      <button onClick={(e) => { e.stopPropagation(); onEdit(); }} className="p-1.5 text-stone-300 hover:text-rose-500 transition-colors">
        <Edit2 size={10} />
      </button>
      <button onClick={(e) => { e.stopPropagation(); onDelete(); }} className="p-1.5 text-stone-300 hover:text-rose-600 transition-colors">
        <Trash2 size={10} />
      </button>
    </div>
  );

  return (
    <div className="relative min-h-[calc(100vh-200px)] space-y-6 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-24">
      {/* Minimal Header & Financial Overview */}
      <div className="px-2 pt-2">
        <div className="flex items-end justify-between mb-3">
          <div>
            <h2 className="font-serif text-2xl font-black text-rose-950 leading-tight">Capital</h2>
            <p className="text-stone-400 text-[8px] font-black uppercase tracking-[0.3em] mt-0.5">Voyage Treasury</p>
          </div>
          <div className="flex gap-6 text-right">
            <div>
              <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none mb-1">Invested</p>
              <span className="text-lg font-serif font-black text-rose-950">₹{totalSpent.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
            <div>
              <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none mb-1">Available</p>
              <span className={`text-lg font-serif font-black ${remaining < 5000 ? 'text-orange-500' : 'text-rose-500'}`}>₹{remaining.toLocaleString(undefined, { maximumFractionDigits: 0 })}</span>
            </div>
          </div>
        </div>
        <div className="h-[2px] w-full bg-rose-50 rounded-full overflow-hidden">
          <div 
            className="h-full bg-gradient-to-r from-rose-300 to-rose-500 transition-all duration-1000 ease-out"
            style={{ width: `${totalProgress}%` }}
          />
        </div>
      </div>

      {/* Navigation Tabs */}
      <div className="flex gap-1 bg-white/50 backdrop-blur-sm p-1 rounded-2xl border border-rose-50/50 mx-1">
        {(Object.values(SubTab)).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`flex-1 py-3 rounded-xl text-[9px] font-black uppercase tracking-[0.2em] transition-all ${
              activeSubTab === tab 
                ? 'bg-white text-rose-500 shadow-sm border border-rose-100' 
                : 'text-stone-300 hover:text-stone-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content Areas */}
      {activeSubTab === SubTab.PERSONAL && (
        <div className="space-y-6 animate-in fade-in duration-300">
          {/* Daily Allowance Minimal Progress Section */}
          <div className="px-3 pt-2">
            <div className="flex justify-between items-end mb-2.5">
              <div>
                <h3 className="font-serif text-lg font-black text-rose-950 leading-none mb-1">Daily Allowance</h3>
                <p className="text-[7px] text-stone-400 font-black uppercase tracking-widest">Target: ₹{PERSONAL_SPENDING_TARGET.toLocaleString()}</p>
              </div>
              <span className="text-xl font-serif font-black text-rose-500">₹{personalSpent.toLocaleString()}</span>
            </div>
            <div className="h-[1.5px] w-full bg-rose-50 rounded-full overflow-hidden">
              <div 
                className={`h-full transition-all duration-1000 ${personalProgress > 95 ? 'bg-orange-400' : 'bg-rose-400'}`} 
                style={{ width: `${personalProgress}%` }} 
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-3 mt-8">
            <h4 className="text-[9px] font-black text-stone-300 uppercase tracking-[0.3em]">Ledger History</h4>
            <button 
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-1.5 text-rose-500 text-[9px] font-black uppercase tracking-widest hover:text-rose-600 transition-colors"
            >
              <Plus size={14} /> Add Entry
            </button>
          </div>

          <div className="space-y-3 px-1">
            {personalExpenses.map(expense => (
              <div key={expense.id} className="bg-white p-4 rounded-[24px] shadow-sm border border-rose-50 flex items-center justify-between group transition-all">
                <div className="flex items-center gap-4 flex-1 min-w-0">
                  <Checkbox checked={expense.isPaid} onClick={() => toggleIsPaid(expense)} />
                  <div className="w-10 h-10 rounded-2xl flex items-center justify-center bg-rose-50/50 text-rose-300 shrink-0">
                    {getIconForCategory(expense.category)}
                  </div>
                  <div className="flex flex-col min-w-0">
                    <h4 className="font-black text-[13px] text-rose-950 leading-tight truncate">{expense.name}</h4>
                    <p className="text-[8px] text-stone-300 font-black uppercase tracking-widest mt-0.5">{expense.category}</p>
                  </div>
                </div>
                
                <div className="flex flex-col items-end shrink-0 pl-3 border-l border-rose-50 ml-2 min-w-[90px]">
                  <span className="text-[15px] font-serif font-black text-rose-950">₹{expense.inr.toLocaleString()}</span>
                  <ActionButtons 
                    onEdit={() => startEditingItem(expense)}
                    onDelete={() => onRemoveExpense(expense.id)}
                    className="opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === SubTab.FLIGHTS && (
        <div className="space-y-4 px-1 animate-in fade-in duration-300">
          {flightExpenses.map(flight => (
            <div key={flight.id} className="bg-white border border-rose-100 rounded-[32px] p-6 shadow-sm group">
               <div className="flex justify-between items-center mb-6">
                 <div className="flex items-center gap-3">
                   <Checkbox checked={flight.isPaid} onClick={() => toggleIsPaid(flight)} />
                   <div>
                      <p className="text-[10px] font-black text-rose-950 uppercase tracking-widest">{flight.flightDetails?.flightNo}</p>
                      <p className="text-stone-300 text-[7px] font-black uppercase">{flight.flightDetails?.passengers}</p>
                   </div>
                 </div>
                 <ActionButtons onEdit={() => startEditingItem(flight)} onDelete={() => onRemoveExpense(flight.id)} className="opacity-0 group-hover:opacity-100" />
               </div>
               
               <div className="flex justify-between items-center px-4 mb-6">
                 <div className="text-center">
                    <h5 className="text-xl font-serif font-black text-rose-950 tracking-tighter">{flight.flightDetails?.fromCode}</h5>
                    <p className="text-[9px] text-stone-400 font-bold mt-1 uppercase">{flight.flightDetails?.depTime}</p>
                 </div>
                 <div className="flex-1 flex flex-col items-center px-6 opacity-30">
                    <div className="w-full h-[1px] bg-rose-200 relative">
                       <Plane size={12} className="absolute left-1/2 -translate-x-1/2 -top-[5.5px] text-rose-400 rotate-90" />
                    </div>
                 </div>
                 <div className="text-center">
                    <h5 className="text-xl font-serif font-black text-rose-950 tracking-tighter">{flight.flightDetails?.toCode}</h5>
                    <p className="text-[9px] text-stone-400 font-bold mt-1 uppercase">{flight.flightDetails?.arrTime}</p>
                 </div>
               </div>
               
               <div className="pt-4 border-t border-rose-50 flex justify-between items-center">
                 <span className={`text-[8px] font-black uppercase tracking-widest ${flight.isPaid ? 'text-emerald-500' : 'text-rose-300'}`}>
                   {flight.isPaid ? 'Settled' : 'Unsettled'}
                 </span>
                 <span className="text-lg font-serif font-black text-rose-950">₹{flight.inr.toLocaleString()}</span>
               </div>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === SubTab.TRIP && (
        <div className="space-y-6 px-1 animate-in fade-in duration-300">
          {tripExpenses.map(trip => (
            <div key={trip.id} className="bg-white border border-rose-50 rounded-[32px] p-6 shadow-sm group">
               <div className="flex justify-between items-start mb-6">
                  <div className="flex items-center gap-3">
                    <Checkbox checked={trip.isPaid} onClick={() => toggleIsPaid(trip)} />
                    <div>
                      <h3 className="font-serif text-lg font-black text-rose-950 leading-tight">{trip.name}</h3>
                      <p className="text-[7px] text-stone-300 font-black uppercase tracking-widest mt-1">Package Collection</p>
                    </div>
                  </div>
                  <ActionButtons onEdit={() => startEditingItem(trip)} onDelete={() => onRemoveExpense(trip.id)} className="opacity-0 group-hover:opacity-100" />
               </div>

               <div className="bg-rose-50/30 rounded-2xl p-4 flex justify-between items-center mb-6">
                  <div>
                    <p className="text-[7px] font-black text-stone-400 uppercase mb-1">Price Point</p>
                    <p className="text-xl font-serif font-black text-rose-950">₹{trip.inr.toLocaleString()}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[7px] font-black text-stone-400 uppercase mb-1">Status</p>
                    <p className={`text-[10px] font-black uppercase tracking-widest ${trip.isPaid ? 'text-emerald-500' : 'text-rose-400'}`}>
                      {trip.isPaid ? 'Complete' : 'Pending'}
                    </p>
                  </div>
               </div>

               <div className="space-y-2">
                  <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest px-1">Curated List:</p>
                  <div className="grid grid-cols-2 gap-2">
                    {trip.details?.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-2 text-[9px] text-stone-600 bg-stone-50/50 px-3 py-2 rounded-xl">
                        <div className="w-1 h-1 bg-rose-300 rounded-full" />
                        <span className="font-bold truncate">{detail}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          ))}

          {visaExpenses.map(visa => (
             <div key={visa.id} className="bg-white border border-rose-50 rounded-[32px] p-6 shadow-sm group">
               <div className="flex justify-between items-start mb-6">
                 <div className="flex items-center gap-3">
                   <Checkbox checked={visa.isPaid} onClick={() => toggleIsPaid(visa)} />
                   <div>
                     <h4 className="font-serif text-lg font-black text-rose-950 leading-tight">Approved E-Visa</h4>
                     <p className="text-[7px] text-stone-300 font-black uppercase tracking-widest mt-1">{visa.visaDetails?.visaNumber}</p>
                   </div>
                 </div>
                 <ActionButtons onEdit={() => startEditingItem(visa)} onDelete={() => onRemoveExpense(visa.id)} className="opacity-0 group-hover:opacity-100" />
               </div>
               
               <div className="grid grid-cols-2 gap-4 border-t border-rose-50 pt-4">
                  <div>
                    <p className="text-[7px] font-black text-stone-300 uppercase mb-0.5">Passport</p>
                    <p className="text-[11px] font-black text-rose-950 uppercase">{visa.visaDetails?.passportNo}</p>
                  </div>
                  <div className="text-right">
                    <p className="text-[7px] font-black text-stone-300 uppercase mb-0.5">Allocation</p>
                    <p className="text-[11px] font-black text-rose-950">₹{visa.inr.toLocaleString()}</p>
                  </div>
               </div>
             </div>
          ))}
        </div>
      )}

      {/* Modals */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-28 bg-rose-950/20 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-8 rounded-[40px] shadow-2xl space-y-6 animate-in slide-in-from-bottom-12">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-black text-rose-950 text-xl">New Entry</h3>
              <button type="button" onClick={() => setShowAdd(false)} className="text-stone-300 p-1.5"><X size={24} /></button>
            </div>
            <div className="space-y-4">
              <input autoFocus type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="Entry Title" className="w-full bg-stone-50 border border-transparent rounded-2xl py-4 px-6 text-sm font-bold text-rose-950 outline-none focus:border-rose-100" />
              <div className="grid grid-cols-2 gap-3">
                <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-stone-50 border border-transparent rounded-2xl py-4 px-6 text-[10px] font-black text-rose-950 outline-none">
                  {EXPENSE_CATEGORIES.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                </select>
                <input type="number" value={inrValue} onChange={(e) => setInrValue(e.target.value)} placeholder="₹ Amount" className="w-full bg-stone-50 border border-transparent rounded-2xl py-4 px-6 text-sm font-bold text-rose-950 outline-none" />
              </div>
            </div>
            <button type="submit" className="w-full bg-rose-500 text-white font-black py-4 rounded-[20px] text-[10px] uppercase tracking-widest shadow-lg shadow-rose-100">
              Record Expense
            </button>
          </form>
        </div>
      )}

      {editingItemId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-rose-950/20 backdrop-blur-sm">
          <div className="w-full max-w-sm bg-white p-8 rounded-[36px] shadow-2xl space-y-6">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-black text-stone-300 uppercase tracking-widest">Edit Record</h4>
              <button onClick={() => setEditingItemId(null)} className="p-2 text-stone-300"><X size={20} /></button>
            </div>
            <div className="space-y-4">
              <input type="text" value={tempItemName} onChange={(e) => setTempItemName(e.target.value)} className="w-full bg-stone-50 border border-transparent rounded-2xl px-6 py-4 text-sm font-bold text-rose-950 outline-none" />
              <input type="number" value={tempItemInr} onChange={(e) => setTempItemInr(e.target.value)} className="w-full bg-stone-50 border border-transparent rounded-2xl px-6 py-4 text-sm font-bold text-rose-950 outline-none" />
              <button onClick={() => saveItemChanges(editingItemId)} className="w-full bg-rose-500 text-white text-[10px] font-black uppercase tracking-widest py-4 rounded-[20px] shadow-lg">Update Record</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
