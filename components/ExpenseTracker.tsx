
import React, { useState } from 'react';
import { Plus, Trash2, IndianRupee, Banknote, Utensils, ShoppingBag, Car, Signal, Flower2, AlertCircle, Edit2, X, Plane, ShieldCheck, Ticket, MapPin, CheckCircle2, Circle } from 'lucide-react';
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
  
  // Inline editing state
  const [editingItemId, setEditingItemId] = useState<string | null>(null);
  const [tempItemName, setTempItemName] = useState<string>('');
  const [tempItemInr, setTempItemInr] = useState<string>('');
  const [tempFlightDetails, setTempFlightDetails] = useState<FlightDetails | null>(null);
  const [tempTripDetails, setTempTripDetails] = useState<string[]>([]);
  const [tempVisaDetails, setTempVisaDetails] = useState<VisaDetails | null>(null);

  // Calculations
  const totalSpent = expenses.filter(e => e.isPaid).reduce((sum, e) => sum + e.inr, 0);
  const remaining = TOTAL_BUDGET_INR - totalSpent;

  // Filters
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
    
    // Reset specific details
    setTempFlightDetails(expense.flightDetails ? { ...expense.flightDetails } : null);
    setTempTripDetails(expense.details ? [...expense.details] : []);
    setTempVisaDetails(expense.visaDetails ? { ...expense.visaDetails } : null);
  };

  const saveItemChanges = (id: string) => {
    const newInr = parseFloat(tempItemInr);
    const updates: Partial<Expense> = {
      name: tempItemName,
      inr: isNaN(newInr) ? 0 : newInr,
      vnd: isNaN(newInr) ? 0 : newInr / VND_TO_INR_RATE,
    };

    if (tempFlightDetails) updates.flightDetails = tempFlightDetails;
    if (tempTripDetails.length > 0) updates.details = tempTripDetails;
    if (tempVisaDetails) updates.visaDetails = tempVisaDetails;

    onUpdateExpense(id, updates);
    setEditingItemId(null);
    setTempFlightDetails(null);
    setTempTripDetails([]);
    setTempVisaDetails(null);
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
      className={`transition-all duration-300 shrink-0 transform active:scale-125 ${checked ? 'text-green-500' : 'text-stone-300 hover:text-yellow-500'}`}
    >
      {checked ? <CheckCircle2 size={22} fill="currentColor" stroke="white" /> : <Circle size={22} />}
    </button>
  );

  // Grouped Action Component for consistent Look & Feel
  const ActionGroup = ({ onEdit, onDelete, className = "" }: { onEdit: () => void; onDelete: () => void; className?: string }) => (
    <div className={`flex items-center gap-1.5 ${className}`}>
      <button 
        onClick={(e) => { e.stopPropagation(); onEdit(); }} 
        className="p-1.5 text-stone-300 hover:text-yellow-600 transition-colors rounded-lg active:scale-90"
      >
        <Edit2 size={12} />
      </button>
      <button 
        onClick={(e) => { e.stopPropagation(); onDelete(); }}
        className="p-1.5 text-stone-300 hover:text-red-400 transition-colors rounded-lg active:scale-90"
      >
        <Trash2 size={12} />
      </button>
    </div>
  );

  return (
    <div className="relative min-h-[calc(100vh-200px)] space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-20">
      {/* Overview Stats */}
      <div className="grid grid-cols-2 gap-3">
        <div className="bg-white p-4 rounded-2xl border border-yellow-500/10 shadow-sm">
          <p className="text-[9px] uppercase tracking-widest text-yellow-700 font-bold mb-1">Total Spent</p>
          <span className="text-2xl font-serif font-bold text-stone-800">₹{totalSpent.toLocaleString('en-IN', { maximumFractionDigits: 0 })}</span>
        </div>
        <div className="bg-white p-4 rounded-2xl border border-stone-100 shadow-sm">
          <p className="text-[9px] uppercase tracking-widest text-stone-400 font-bold mb-1">Remaining</p>
          <span className={`text-2xl font-serif font-bold ${remaining < 5000 ? 'text-red-500' : 'text-stone-800'}`}>
            ₹{remaining.toLocaleString('en-IN', { maximumFractionDigits: 0 })}
          </span>
        </div>
      </div>

      {/* Sub-Tabs Navigation */}
      <div className="flex gap-1 bg-stone-100/50 p-1 rounded-2xl border border-stone-100">
        {(Object.values(SubTab)).map((tab) => (
          <button
            key={tab}
            onClick={() => setActiveSubTab(tab)}
            className={`flex-1 py-2.5 rounded-xl text-[9px] font-black uppercase tracking-widest transition-all ${
              activeSubTab === tab 
                ? 'bg-white text-yellow-700 shadow-sm border border-yellow-100' 
                : 'text-stone-400'
            }`}
          >
            {tab}
          </button>
        ))}
      </div>

      {/* Content based on Sub-Tab */}
      {activeSubTab === SubTab.PERSONAL && (
        <div className="space-y-4 animate-in fade-in duration-300">
          <div className="bg-gradient-to-br from-yellow-50 to-white p-5 rounded-3xl border border-yellow-200/50 shadow-sm">
            <div className="flex justify-between items-end mb-4">
              <div>
                <h3 className="font-serif text-lg font-bold text-stone-800 leading-none mb-1">Daily Spending</h3>
                <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">Target: ₹{PERSONAL_SPENDING_TARGET.toLocaleString()}</p>
              </div>
              <span className="text-2xl font-serif font-bold text-yellow-700">₹{personalSpent.toLocaleString()}</span>
            </div>
            <div className="h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
              <div 
                className={`h-full transition-all duration-1000 ${personalProgress > 95 ? 'bg-red-500' : 'bg-yellow-600'}`} 
                style={{ width: `${personalProgress}%` }} 
              />
            </div>
          </div>

          <div className="flex items-center justify-between px-1">
            <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest">History</h4>
            <button 
              onClick={() => setShowAdd(true)}
              className="flex items-center gap-2 bg-stone-900 text-white px-4 py-2 rounded-xl text-[10px] font-bold uppercase tracking-widest shadow-lg active:scale-95 transition-all"
            >
              <Plus size={14} /> Add Entry
            </button>
          </div>

          <div className="space-y-3">
            {personalExpenses.map(expense => (
              <div key={expense.id} className={`bg-white p-4 rounded-2xl shadow-sm border border-stone-50 flex items-center justify-between group active:bg-stone-50 transition-colors`}>
                <div className="flex items-center gap-3">
                  <Checkbox checked={expense.isPaid} onClick={() => toggleIsPaid(expense)} />
                  <div className="w-9 h-9 rounded-xl flex items-center justify-center bg-stone-50 text-stone-400 group-hover:bg-yellow-50 group-hover:text-yellow-600 transition-colors">
                    {getIconForCategory(expense.category)}
                  </div>
                  <div className="flex flex-col">
                    <h4 className="font-bold text-sm text-stone-800">{expense.name}</h4>
                    <p className="text-[9px] text-stone-400 font-bold uppercase tracking-widest">{expense.category}</p>
                  </div>
                </div>
                <div className="flex items-center gap-4">
                  <div className="text-right">
                    <p className="text-sm font-black text-stone-800">₹{expense.inr.toLocaleString()}</p>
                  </div>
                  <ActionGroup 
                    onEdit={() => startEditingItem(expense)}
                    onDelete={() => onRemoveExpense(expense.id)}
                    className="opacity-0 group-hover:opacity-100"
                  />
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {activeSubTab === SubTab.FLIGHTS && (
        <div className="space-y-4 animate-in fade-in duration-300">
          {flightExpenses.map(flight => (
            <div key={flight.id} className={`bg-white border border-yellow-200 rounded-3xl p-6 shadow-sm relative overflow-hidden group transition-all`}>
               <div className="absolute top-3 left-3 z-10 flex items-center gap-2">
                 <Checkbox checked={flight.isPaid} onClick={() => toggleIsPaid(flight)} />
                 <ActionGroup 
                   onEdit={() => startEditingItem(flight)}
                   onDelete={() => onRemoveExpense(flight.id)}
                   className="opacity-0 group-hover:opacity-100"
                 />
               </div>
               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><Plane size={64} /></div>
               <div className="flex justify-between items-center mb-6 pt-6">
                 <div>
                    <p className="text-[10px] font-black text-yellow-600 uppercase tracking-widest">{flight.flightDetails?.flightNo}</p>
                    <p className="text-stone-400 text-[10px] font-bold uppercase">{flight.flightDetails?.passengers}</p>
                 </div>
                 <Ticket className="text-yellow-200" />
               </div>
               <div className="flex justify-between items-center">
                 <div className="text-center">
                    <h5 className="text-2xl font-serif font-black text-stone-800 leading-none">{flight.flightDetails?.fromCode}</h5>
                    <p className="text-[10px] text-stone-400 font-bold mt-1 uppercase tracking-tighter">{flight.flightDetails?.depTime}</p>
                 </div>
                 <div className="flex-1 flex flex-col items-center px-4">
                    <div className="w-full h-[2px] bg-stone-100 relative">
                       <Plane size={14} className="absolute left-1/2 -translate-x-1/2 -top-[6px] text-yellow-600 rotate-90" />
                    </div>
                 </div>
                 <div className="text-center">
                    <h5 className="text-2xl font-serif font-black text-stone-800 leading-none">{flight.flightDetails?.toCode}</h5>
                    <p className="text-[10px] text-stone-400 font-bold mt-1 uppercase tracking-tighter">{flight.flightDetails?.arrTime}</p>
                 </div>
               </div>
               <div className="mt-6 pt-4 border-t border-dashed border-stone-100 flex justify-between items-center">
                 <span className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Cost: ₹{flight.inr.toLocaleString()}</span>
                 <span className={`text-[9px] px-3 py-1 rounded-full font-black uppercase tracking-widest ${flight.isPaid ? 'bg-green-100 text-green-700' : 'bg-stone-100 text-stone-500'}`}>
                   {flight.isPaid ? 'Paid' : 'Pending'}
                 </span>
               </div>
            </div>
          ))}
        </div>
      )}

      {activeSubTab === SubTab.TRIP && (
        <div className="space-y-4 animate-in fade-in duration-300 px-1 pb-10">
          {/* Package Card */}
          {tripExpenses.map(trip => (
            <div key={trip.id} className={`bg-white border border-stone-100 rounded-3xl p-5 shadow-sm relative group transition-all`}>
               <div className="absolute top-3 left-3 z-10">
                 <Checkbox checked={trip.isPaid} onClick={() => toggleIsPaid(trip)} />
               </div>
               
               {/* Action Group: Grouped Edit/Delete Bottom-Right */}
               <ActionGroup 
                 onEdit={() => startEditingItem(trip)}
                 onDelete={() => onRemoveExpense(trip.id)}
                 className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100"
               />

               <div className="flex justify-between items-start mb-4 pl-8">
                 <div className="pr-4">
                    <h3 className="font-serif text-lg font-bold text-stone-800 leading-tight">{trip.name}</h3>
                    <p className="text-[8px] text-yellow-600 font-black uppercase tracking-[0.2em] mt-0.5">Al-Kawn Tourism Package</p>
                 </div>
                 <div className="text-right shrink-0">
                    <span className="text-lg font-serif font-black text-stone-800">₹{trip.inr.toLocaleString()}</span>
                 </div>
               </div>

               <div className="grid grid-cols-2 gap-3 mb-5">
                  <div className="bg-green-50/50 border border-green-100/50 rounded-2xl p-3 flex flex-col items-center">
                     <p className="text-[8px] font-black text-green-600 uppercase tracking-[0.15em] mb-1">Total Paid</p>
                     <p className="text-sm font-serif font-black text-green-700">₹{trip.isPaid ? trip.inr.toLocaleString() : "0"}</p>
                  </div>
                  <div className="bg-stone-50 border border-stone-100 rounded-2xl p-3 flex flex-col items-center">
                     <p className="text-[8px] font-black text-stone-400 uppercase tracking-[0.15em] mb-1">Total Pending</p>
                     <p className="text-sm font-serif font-black text-stone-800">₹{trip.isPaid ? "0" : trip.inr.toLocaleString()}</p>
                  </div>
               </div>

               <div className="space-y-2 mb-4">
                  <p className="text-[8px] font-black text-stone-300 uppercase tracking-widest">Inclusions:</p>
                  <div className="grid grid-cols-2 gap-x-2 gap-y-1.5">
                    {trip.details?.map((detail, idx) => (
                      <div key={idx} className="flex items-center gap-1.5 text-[9px] text-stone-600 bg-stone-50/80 px-2 py-1.5 rounded-lg border border-stone-100/50">
                        <CheckCircle2 size={10} className="text-green-500 shrink-0" />
                        <span className="font-semibold truncate">{detail}</span>
                      </div>
                    ))}
                  </div>
               </div>
            </div>
          ))}

          {/* Visa Card */}
          {visaExpenses.map(visa => (
            <div key={visa.id} className={`bg-white border border-yellow-200 rounded-3xl p-6 shadow-sm relative overflow-hidden group transition-all`}>
               <div className="absolute top-4 left-4 z-10">
                 <Checkbox checked={visa.isPaid} onClick={() => toggleIsPaid(visa)} />
               </div>

               {/* Action Group: Grouped Edit/Delete Bottom-Right for Visa */}
               <ActionGroup 
                 onEdit={() => startEditingItem(visa)}
                 onDelete={() => onRemoveExpense(visa.id)}
                 className="absolute bottom-4 right-4 opacity-0 group-hover:opacity-100"
               />

               <div className="absolute top-0 right-0 p-4 opacity-5 pointer-events-none"><ShieldCheck size={72} /></div>
               <div className="flex justify-between items-center mb-6 pl-10">
                  <h4 className="text-[10px] font-black text-yellow-600 uppercase tracking-[0.3em]">Official E-Visa</h4>
                  <ShieldCheck className="text-yellow-600" size={20} />
               </div>
               <div className="grid grid-cols-2 gap-y-4 gap-x-2 pl-2">
                  <div>
                    <p className="text-[8px] font-black text-stone-300 uppercase tracking-widest mb-0.5">Passport</p>
                    <p className="text-xs font-bold text-stone-800 uppercase tracking-wider">{visa.visaDetails?.passportNo}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-stone-300 uppercase tracking-widest mb-0.5">Visa ID</p>
                    <p className="text-xs font-bold text-stone-800 uppercase tracking-tighter">{visa.visaDetails?.visaNumber}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-stone-300 uppercase tracking-widest mb-0.5">Valid From</p>
                    <p className="text-[10px] font-bold text-stone-800">{visa.visaDetails?.validFrom}</p>
                  </div>
                  <div>
                    <p className="text-[8px] font-black text-stone-300 uppercase tracking-widest mb-0.5">Valid Until</p>
                    <p className="text-[10px] font-bold text-stone-800">{visa.visaDetails?.validTo}</p>
                  </div>
               </div>
               <div className="mt-6 pt-4 border-t border-dashed border-stone-100 flex justify-between items-center">
                  <span className="text-[8px] font-black uppercase tracking-widest text-green-600">Approved Cost: ₹{visa.inr.toLocaleString()}</span>
                  <div className="flex items-center gap-1.5">
                    <div className={`w-1.5 h-1.5 rounded-full ${visa.isPaid ? 'bg-green-500' : 'bg-stone-300'}`} />
                    <span className="text-[8px] font-black text-stone-400 uppercase">Single Entry</span>
                  </div>
               </div>
            </div>
          ))}
        </div>
      )}

      {/* Expense Addition Form */}
      {showAdd && (
        <div className="fixed inset-0 z-[100] flex items-end justify-center px-4 pb-24 bg-stone-900/40 backdrop-blur-sm">
          <form onSubmit={handleSubmit} className="w-full max-w-md bg-white p-6 rounded-3xl shadow-2xl border border-yellow-100 space-y-5 animate-in slide-in-from-bottom-8">
            <div className="flex justify-between items-center">
              <h3 className="font-serif font-bold text-stone-800 text-xl">New Expense</h3>
              <button type="button" onClick={() => setShowAdd(false)} className="text-stone-300 p-1"><X size={24} /></button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Description</label>
                <input autoFocus type="text" value={name} onChange={(e) => setName(e.target.value)} placeholder="e.g. Dinner at Rooftop" className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 px-4 text-sm font-medium focus:ring-2 focus:ring-yellow-400 outline-none" />
              </div>
              
              <div className="grid grid-cols-2 gap-3">
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Category</label>
                  <select value={category} onChange={(e) => setCategory(e.target.value)} className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 px-4 text-xs font-bold appearance-none outline-none">
                    {EXPENSE_CATEGORIES.map(cat => <option key={cat.name} value={cat.name}>{cat.name}</option>)}
                  </select>
                </div>
                <div className="space-y-1">
                  <label className="text-[10px] font-bold text-stone-400 uppercase tracking-widest">Amount (₹)</label>
                  <input type="number" value={inrValue} onChange={(e) => setInrValue(e.target.value)} placeholder="0" className="w-full bg-stone-50 border-stone-100 rounded-xl py-3 px-4 text-sm font-bold outline-none" />
                </div>
              </div>
            </div>
            
            <button type="submit" className="w-full bg-yellow-600 text-white font-bold py-4 rounded-2xl text-sm shadow-xl shadow-yellow-100 transition-transform active:scale-95">
              Confirm & Save
            </button>
          </form>
        </div>
      )}

      {/* Editing Modal */}
      {editingItemId && (
        <div className="fixed inset-0 z-[100] flex items-center justify-center px-6 bg-stone-900/40 backdrop-blur-sm overflow-y-auto pt-10 pb-10">
          <div className="w-full max-w-sm bg-white p-6 rounded-3xl shadow-2xl border border-yellow-100 space-y-4 max-h-[90vh] overflow-y-auto">
            <div className="flex justify-between items-center">
              <h4 className="text-[10px] font-black text-stone-400 uppercase tracking-widest">Edit Entry</h4>
              <button onClick={() => setEditingItemId(null)} className="p-1 text-stone-300"><X size={18} /></button>
            </div>
            
            <div className="space-y-4">
              <div className="space-y-1">
                <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Description</label>
                <input 
                  type="text" 
                  value={tempItemName}
                  onChange={(e) => setTempItemName(e.target.value)}
                  className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400"
                />
              </div>

              {tempFlightDetails && (
                <div className="space-y-3 p-3 bg-stone-50 rounded-2xl border border-stone-100">
                  <p className="text-[8px] font-black text-yellow-600 uppercase tracking-widest">Flight Details</p>
                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Flight No.</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.flightNo || ''}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, flightNo: e.target.value})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Passengers</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.passengers || ''}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, passengers: e.target.value})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">From Code</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.fromCode}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, fromCode: e.target.value.toUpperCase()})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">To Code</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.toCode}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, toCode: e.target.value.toUpperCase()})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-2 gap-3">
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Departure</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.depTime}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, depTime: e.target.value})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                    <div className="space-y-1">
                      <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Arrival</label>
                      <input 
                        type="text" 
                        value={tempFlightDetails.arrTime}
                        onChange={(e) => setTempFlightDetails({...tempFlightDetails, arrTime: e.target.value})}
                        className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                      />
                    </div>
                  </div>
                </div>
              )}

              {tempTripDetails.length > 0 && (
                <div className="space-y-3 p-3 bg-stone-50 rounded-2xl border border-stone-100">
                  <div className="flex justify-between items-center">
                    <p className="text-[8px] font-black text-yellow-600 uppercase tracking-widest">Package Inclusions</p>
                    <button 
                      onClick={() => setTempTripDetails([...tempTripDetails, ''])}
                      className="text-[8px] font-black text-stone-400 uppercase tracking-widest hover:text-stone-600"
                    >
                      + Add Item
                    </button>
                  </div>
                  <div className="space-y-2">
                    {tempTripDetails.map((detail, idx) => (
                      <div key={idx} className="flex gap-2">
                        <input 
                          type="text" 
                          value={detail}
                          onChange={(e) => {
                            const newDetails = [...tempTripDetails];
                            newDetails[idx] = e.target.value;
                            setTempTripDetails(newDetails);
                          }}
                          className="flex-1 bg-white border border-stone-100 rounded-lg px-3 py-1.5 text-[10px] font-bold"
                          placeholder="e.g. Daily Breakfast"
                        />
                        <button 
                          onClick={() => setTempTripDetails(tempTripDetails.filter((_, i) => i !== idx))}
                          className="text-stone-300 hover:text-red-500"
                        >
                          <X size={14} />
                        </button>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {tempVisaDetails && (
                <div className="space-y-3 p-3 bg-stone-50 rounded-2xl border border-stone-100">
                   <p className="text-[8px] font-black text-yellow-600 uppercase tracking-widest">Visa Credentials</p>
                   <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Passport</label>
                        <input 
                          type="text" 
                          value={tempVisaDetails.passportNo}
                          onChange={(e) => setTempVisaDetails({...tempVisaDetails, passportNo: e.target.value.toUpperCase()})}
                          className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Visa No.</label>
                        <input 
                          type="text" 
                          value={tempVisaDetails.visaNumber}
                          onChange={(e) => setTempVisaDetails({...tempVisaDetails, visaNumber: e.target.value.toUpperCase()})}
                          className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                   </div>
                   <div className="grid grid-cols-2 gap-3">
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Valid From</label>
                        <input 
                          type="text" 
                          value={tempVisaDetails.validFrom}
                          onChange={(e) => setTempVisaDetails({...tempVisaDetails, validFrom: e.target.value})}
                          className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                      <div className="space-y-1">
                        <label className="text-[9px] font-black text-stone-300 uppercase tracking-widest">Valid To</label>
                        <input 
                          type="text" 
                          value={tempVisaDetails.validTo}
                          onChange={(e) => setTempVisaDetails({...tempVisaDetails, validTo: e.target.value})}
                          className="w-full bg-white border border-stone-100 rounded-xl px-3 py-1.5 text-xs font-bold"
                        />
                      </div>
                   </div>
                </div>
              )}

              <div className="space-y-1">
                <label className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Cost (₹)</label>
                <input type="number" value={tempItemInr} onChange={(e) => setTempItemInr(e.target.value)} className="w-full bg-stone-50 border border-stone-100 rounded-xl px-4 py-2 text-sm font-bold outline-none focus:ring-1 focus:ring-yellow-400" />
              </div>
            </div>

            <div className="pt-2">
              <button onClick={() => saveItemChanges(editingItemId)} className="w-full bg-stone-800 text-white text-[10px] font-black uppercase tracking-widest py-4 rounded-xl hover:bg-stone-700 active:scale-95 transition-all">Save Changes</button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
