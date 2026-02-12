
import React, { useState, useEffect, useRef } from 'react';
import { Languages, Repeat, Plane, Hotel, MapPin, Compass, Clock, MessageCircle, ArrowRight, Wallet } from 'lucide-react';
import { Expense, ChecklistItem } from '../types';
import { TRIP_START_DATE, TRIP_END_DATE, VND_TO_INR_RATE } from '../constants';

interface DashboardProps {
  expenses: Expense[];
  checklist: ChecklistItem[];
  budgetPercentage: number;
  tripProgress: number;
}

export const Dashboard: React.FC<DashboardProps> = ({ expenses, checklist, budgetPercentage, tripProgress }) => {
  const flights = expenses.filter(e => e.fixedType === 'flights' && e.flightDetails);
  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isFutureTrip = now < TRIP_START_DATE;

  const getCountdown = () => {
    const diff = TRIP_START_DATE.getTime() - now.getTime();
    if (diff <= 0) return { days: 0, hours: 0, minutes: 0, seconds: 0 };
    
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const minutes = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const seconds = Math.floor((diff % (1000 * 60)) / 1000);
    return { days, hours, minutes, seconds };
  };

  const countdown = getCountdown();
  const currentDay = isFutureTrip ? 0 : Math.ceil((now.getTime() - TRIP_START_DATE.getTime()) / (1000 * 60 * 60 * 24)) + 1;

  const hotels = [
    {
      id: 1,
      name: "Fivitel Hotel",
      city: "Da Nang",
      address: "388 Tran Hung Dao",
      mapsUrl: "https://www.google.com/maps/dir//Fivitel+Danang+Hotel"
    },
    {
      id: 2,
      name: "Bonne Nuit",
      city: "Hanoi",
      address: "26 P. Cua Dong",
      mapsUrl: "https://www.google.com/maps?q=Bonne+Nuit+Hotel+Hanoi"
    }
  ];

  return (
    <div className="space-y-4 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      <div className="grid grid-cols-2 landscape:grid-cols-3 gap-4">
        
        {/* ROW 1: STATUS & CAPITAL */}
        <Widget title="STATUS" icon={<Clock className="text-rose-500" size={12} />}>
          {isFutureTrip ? (
            <div className="flex flex-col justify-between h-full pt-1">
              <div className="text-center mb-1">
                <span className="text-4xl landscape:text-3xl font-serif font-black text-rose-950 leading-none">
                  {countdown.days}<span className="text-[10px] font-black text-rose-300 ml-1 uppercase">Days</span>
                </span>
              </div>
              
              <div className="bg-[#fffafb] border border-rose-50 rounded-2xl p-2.5 landscape:p-1.5 flex flex-col items-center">
                <div className="flex items-center gap-1.5 mb-2 landscape:mb-1">
                  <div className="w-1.5 h-1.5 rounded-full bg-rose-500 animate-pulse shadow-[0_0_8px_rgba(244,63,94,0.4)]" />
                  <span className="text-[7px] font-black text-rose-400 uppercase tracking-[0.2em]">Live Ticker</span>
                </div>
                <div className="flex items-center gap-2 font-serif text-lg landscape:text-base font-black text-rose-950 leading-none">
                  <div className="w-6 text-center">{String(countdown.hours).padStart(2, '0')}</div>
                  <span className="text-rose-200 text-xs">:</span>
                  <div className="w-6 text-center">{String(countdown.minutes).padStart(2, '0')}</div>
                  <span className="text-rose-200 text-xs">:</span>
                  <div className="w-6 text-center text-rose-500 tabular-nums">{String(countdown.seconds).padStart(2, '0')}</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex flex-col justify-between h-full text-center py-1">
              <div>
                <span className="text-4xl landscape:text-3xl font-serif font-black text-rose-950 block leading-none">{currentDay}</span>
                <span className="text-[7px] font-black text-rose-400 uppercase tracking-[0.2em] mt-2 block">Day Live</span>
              </div>
              <div className="mt-auto px-1 pb-1">
                <div className="flex justify-between mb-1.5 px-0.5">
                    <span className="text-[6px] font-black text-stone-300 uppercase tracking-widest">Voyage Log</span>
                    <span className="text-[6px] font-black text-rose-500">{tripProgress}%</span>
                 </div>
                <div className="h-1 bg-rose-50 rounded-full overflow-hidden">
                  <div className="h-full bg-rose-500" style={{ width: `${tripProgress}%` }} />
                </div>
              </div>
            </div>
          )}
        </Widget>

        <Widget title="CAPITAL" icon={<Wallet className="text-rose-500" size={12} />}>
          <div className="flex flex-col items-center justify-center h-full pt-1">
             <div className="relative w-16 h-16 landscape:w-12 landscape:h-12 flex items-center justify-center mb-1">
                <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                  <circle cx="50" cy="50" r="44" stroke="currentColor" strokeWidth="8" fill="transparent" className="text-rose-50/50" />
                  <circle 
                    cx="50" cy="50" r="44" 
                    stroke="currentColor" strokeWidth="10" fill="transparent" 
                    strokeDasharray={2 * Math.PI * 44} 
                    strokeDashoffset={2 * Math.PI * 44 * (1 - budgetPercentage / 100)} 
                    strokeLinecap="round" 
                    className="text-rose-500 transition-all duration-1000 shadow-sm" 
                  />
                </svg>
                <span className="absolute text-sm landscape:text-xs font-serif font-black text-rose-950">{budgetPercentage}%</span>
             </div>
             <p className="text-[10px] landscape:text-[8px] font-serif font-black text-rose-950 uppercase mt-2">ALLOCATION</p>
             <p className="text-[6px] font-black text-stone-400 uppercase tracking-[0.2em] mt-0.5">Budget Utilized</p>
          </div>
        </Widget>

        {/* ROW 2: TRANSIT (Dynamic sizing for landscape) */}
        <div className="col-span-2 landscape:col-span-1">
          <Widget title="TRANSIT" icon={<Plane className="text-rose-500" size={12} />}>
            <div className="flex flex-col space-y-4 landscape:space-y-2 pt-1">
              {flights.map((flight, idx) => (
                <div key={flight.id} className={`flex items-center justify-between pb-3 landscape:pb-1 ${idx !== flights.length - 1 ? 'border-b border-rose-50 border-dashed' : ''}`}>
                  <div className="flex flex-col">
                    <div className="flex items-center gap-2 mb-1.5 landscape:mb-0.5">
                      <span className="text-[7px] landscape:text-[6px] font-black text-rose-500 bg-rose-50 px-2 py-0.5 rounded-md uppercase tracking-widest leading-none">
                        {flight.flightDetails?.flightNo}
                      </span>
                    </div>
                    <div className="flex items-center gap-2.5">
                      <span className="text-base landscape:text-sm font-serif font-black text-rose-950 tracking-tighter">{flight.flightDetails?.fromCode}</span>
                      <div className="flex items-center gap-1 opacity-40">
                        <Plane size={10} className="text-rose-400 rotate-90" />
                      </div>
                      <span className="text-base landscape:text-sm font-serif font-black text-rose-950 tracking-tighter">{flight.flightDetails?.toCode}</span>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-[10px] landscape:text-[9px] font-black text-rose-950 leading-none">{flight.flightDetails?.depTime.split(' ')[0]}</p>
                    <p className="text-[6px] text-stone-300 font-black uppercase tracking-widest mt-1.5 landscape:mt-0.5">{flight.flightDetails?.depTime.split(' ').slice(1).join(' ')}</p>
                  </div>
                </div>
              ))}
            </div>
          </Widget>
        </div>

        {/* ROW 3: HOTELS */}
        {hotels.map((hotel) => (
          <Widget key={hotel.id} title="RESIDENCE" icon={<Hotel className="text-rose-500" size={12} />}>
            <div className="flex flex-col justify-between h-full pt-1">
              <div>
                <span className="text-[6px] font-black bg-rose-50 text-rose-500 px-1.5 py-0.5 rounded-full uppercase tracking-widest border border-rose-100/50 mb-1.5 inline-block">{hotel.city}</span>
                <h4 className="text-[13px] landscape:text-[11px] font-serif font-black text-rose-950 leading-tight mb-1 truncate">{hotel.name}</h4>
                <div className="flex items-center gap-1 text-stone-400">
                  <MapPin size={8} className="text-rose-300" />
                  <span className="text-[7px] font-bold uppercase tracking-tight truncate">{hotel.address}</span>
                </div>
              </div>
              <a href={hotel.mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-2 landscape:mt-1 flex items-center justify-between bg-white border border-rose-100 text-rose-500 py-2 landscape:py-1 px-3 rounded-xl hover:bg-rose-500 hover:text-white transition-all shadow-sm group/btn">
                <span className="text-[6px] font-black uppercase tracking-widest">GPS</span>
                <Compass size={10} className="group-hover/btn:rotate-45 transition-transform" />
              </a>
            </div>
          </Widget>
        ))}

        {/* ROW 4: VALUATION */}
        <div className="col-span-2 landscape:col-span-1">
          <Widget title="VALUATION" icon={<Repeat className="text-rose-500" size={12} />}>
            <CurrencyConverter />
          </Widget>
        </div>

        {/* ROW 5: VOCABULARY */}
        <div className="col-span-2 landscape:col-span-3">
          <Widget title="VOCABULARY" icon={<Languages className="text-rose-500" size={12} />}>
            <Translator />
          </Widget>
        </div>

      </div>
    </div>
  );
};

const Widget: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <section className="bg-white rounded-[28px] p-4 landscape:p-3 shadow-sm border border-rose-100 flex flex-col min-h-[140px] landscape:min-h-[120px] relative overflow-hidden transition-all">
    <div className="flex items-center gap-2 mb-3 landscape:mb-2 shrink-0">
      <div className="w-0.5 h-3 bg-rose-500 rounded-full" />
      <h3 className="text-[7px] font-black uppercase tracking-[0.3em] text-stone-400">{title}</h3>
    </div>
    <div className="flex-1 relative">
      {children}
    </div>
  </section>
);

const CurrencyConverter: React.FC = () => {
  const [vnd, setVnd] = useState<string>('');
  const [inr, setInr] = useState<string>('');
  
  const handleVndChange = (val: string) => {
    setVnd(val);
    if (val === '') setInr('');
    else setInr((parseFloat(val) * VND_TO_INR_RATE).toFixed(0));
  };
  
  const handleInrChange = (val: string) => {
    setInr(val);
    if (val === '') setVnd('');
    else setVnd((parseFloat(val) / VND_TO_INR_RATE).toFixed(0));
  };

  return (
    <div className="grid grid-cols-2 landscape:grid-cols-1 gap-4 landscape:gap-2 items-center pt-2">
      <div className="relative group">
        <div className="absolute -top-2.5 landscape:top-[-8px] left-4 bg-white px-2 z-10">
          <span className="text-[6px] font-black text-rose-300 uppercase tracking-widest">Vietnam Dong</span>
        </div>
        <div className="flex items-center bg-[#fffafb] border border-rose-50 rounded-2xl focus-within:border-rose-300 transition-colors">
          <div className="pl-4 pr-2 text-stone-300 font-serif font-black text-sm landscape:text-xs">₫</div>
          <input 
            type="number" 
            inputMode="numeric"
            value={vnd} 
            onChange={(e) => handleVndChange(e.target.value)} 
            placeholder="Amount" 
            className="w-full bg-transparent py-4 landscape:py-2 pr-4 text-base landscape:text-sm font-serif font-black text-rose-950 outline-none placeholder:text-stone-200" 
          />
        </div>
      </div>

      <div className="relative group">
        <div className="absolute -top-2.5 landscape:top-[-8px] left-4 bg-white px-2 z-10">
          <span className="text-[6px] font-black text-rose-300 uppercase tracking-widest">Indian Rupee</span>
        </div>
        <div className="flex items-center bg-[#fffafb] border border-rose-50 rounded-2xl focus-within:border-rose-300 transition-colors">
          <div className="pl-4 pr-2 text-stone-300 font-serif font-black text-sm landscape:text-xs">₹</div>
          <input 
            type="number" 
            inputMode="numeric"
            value={inr} 
            onChange={(e) => handleInrChange(e.target.value)} 
            placeholder="Amount" 
            className="w-full bg-transparent py-4 landscape:py-2 pr-4 text-base landscape:text-sm font-serif font-black text-rose-950 outline-none placeholder:text-stone-200" 
          />
        </div>
      </div>
      
      <div className="col-span-full flex justify-center -mt-1">
        <div className="bg-rose-50 px-3 py-1 rounded-full border border-rose-100 flex items-center gap-2">
           <span className="text-[6px] font-black text-rose-400 uppercase tracking-widest">1₫ = ₹{VND_TO_INR_RATE}</span>
        </div>
      </div>
    </div>
  );
};

const Translator: React.FC = () => {
  const [text, setText] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const translate = async (query: string) => {
    if (!query.trim()) { setTranslation(''); return; }
    setLoading(true);
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=en|vi`);
      const data = await res.json();
      setTranslation(data.responseData?.translatedText || '');
    } catch (e) {
      console.error("Translation error", e);
    } finally { setLoading(false); }
  };

  return (
    <div className="space-y-4 landscape:space-y-0 landscape:grid landscape:grid-cols-2 landscape:gap-4 pt-1 pb-2 items-start">
      <div className="relative">
        <div className="absolute left-4 top-4 text-rose-200 landscape:top-2.5">
          <MessageCircle size={14} />
        </div>
        <input 
          type="text" 
          value={text} 
          onChange={(e) => {
            const val = e.target.value; setText(val);
            if (timeoutRef.current) clearTimeout(timeoutRef.current);
            timeoutRef.current = window.setTimeout(() => translate(val), 800);
          }} 
          placeholder="Type English..." 
          className="w-full bg-[#fffafb] border border-rose-50 rounded-2xl pt-3.5 pb-3.5 pl-10 pr-4 landscape:pt-2 landscape:pb-2 text-sm font-bold text-rose-950 outline-none focus:border-rose-300 shadow-inner" 
        />
      </div>

      <div className="relative bg-rose-50/30 rounded-[28px] p-6 landscape:p-3 border border-rose-100/50 min-h-[110px] landscape:min-h-[60px] flex items-center justify-center transition-all overflow-hidden">
        <div className="absolute top-3 left-6 landscape:top-1.5 landscape:left-4 flex items-center gap-1.5">
           <div className="w-1 h-1 rounded-full bg-rose-400 animate-pulse" />
           <span className="text-[7px] font-black text-rose-300 uppercase tracking-widest">Verification Result</span>
        </div>
        
        {loading && !translation ? (
          <span className="text-rose-500 font-black text-[8px] uppercase tracking-[0.3em] animate-pulse">Syncing...</span>
        ) : (text || translation) ? (
          <div className="flex flex-col items-center space-y-4 landscape:space-y-1 w-full animate-in zoom-in-95 duration-300">
            {translation && (
              <div className="flex flex-col items-center">
                <p className="text-xl landscape:text-lg font-serif font-black text-rose-950 leading-tight text-center px-4">
                  {translation}
                </p>
              </div>
            )}
          </div>
        ) : (
          <p className="text-stone-300 font-black text-[7px] uppercase tracking-widest text-center">Awaiting...</p>
        )}
      </div>
    </div>
  );
};
