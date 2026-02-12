import React, { useState, useEffect, useRef } from 'react';
import { Languages, Repeat, TrendingUp, Calendar, ExternalLink, Plane, Hotel, Phone, MapPin, ShieldCheck, Clock, Ticket } from 'lucide-react';
import { Expense } from '../types';
import { TRIP_START_DATE, TRIP_END_DATE, TOTAL_BUDGET_INR, VND_TO_INR_RATE } from '../constants';

interface DashboardProps {
  expenses: Expense[];
}

export const Dashboard: React.FC<DashboardProps> = ({ expenses }) => {
  const totalSpent = expenses.filter(e => e.isPaid).reduce((sum, e) => sum + e.inr, 0);
  const budgetPercentage = Math.min(Math.round((totalSpent / TOTAL_BUDGET_INR) * 100), 100);

  const flights = expenses.filter(e => e.fixedType === 'flights' && e.flightDetails);
  const visa = expenses.find(e => e.fixedType === 'visa');

  const [now, setNow] = useState(new Date());

  useEffect(() => {
    const timer = setInterval(() => setNow(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const isFutureTrip = now < TRIP_START_DATE;
  const totalDays = Math.ceil((TRIP_END_DATE.getTime() - TRIP_START_DATE.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const currentDay = isFutureTrip ? 0 : Math.ceil((now.getTime() - TRIP_START_DATE.getTime()) / (1000 * 60 * 60 * 24)) + 1;
  const tripProgress = isFutureTrip ? 0 : Math.min(Math.round((currentDay / totalDays) * 100), 100);

  const getCountdown = () => {
    const diff = TRIP_START_DATE.getTime() - now.getTime();
    const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    const mins = Math.floor((diff % (1000 * 60 * 60)) / (1000 * 60));
    const secs = Math.floor((diff % (1000 * 60)) / 1000);
    return { days, hours, mins, secs };
  };

  const countdown = getCountdown();

  return (
    <div className="space-y-6 md:space-y-8 animate-in fade-in slide-in-from-bottom-4 duration-500 pb-10">
      {/* Top Row: Status & Budget */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        <Widget title="Trip Status" icon={<Calendar className="text-yellow-600" size={18} />}>
          {isFutureTrip ? (
            <div className="space-y-4">
              <div className="flex items-center gap-2 text-stone-400 mb-1">
                <span className="text-[10px] uppercase tracking-widest font-bold">Countdown to Vietnam</span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                <CountdownUnit value={countdown.days} label="Days" />
                <CountdownUnit value={countdown.hours} label="Hrs" />
                <CountdownUnit value={countdown.mins} label="Min" />
                <CountdownUnit value={countdown.secs} label="Sec" />
              </div>
            </div>
          ) : (
            <div className="space-y-3">
              <div className="flex justify-between items-end">
                <span className="text-3xl font-serif font-bold text-stone-800">
                  Day {currentDay}
                  <span className="text-sm font-sans font-normal text-stone-500 ml-1">of {totalDays}</span>
                </span>
                <span className="text-stone-500 text-xs font-medium uppercase tracking-widest">{tripProgress}%</span>
              </div>
              <div className="h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
                <div 
                  className="h-full bg-gradient-to-r from-yellow-400 to-yellow-600 transition-all duration-1000"
                  style={{ width: `${tripProgress}%` }}
                />
              </div>
            </div>
          )}
        </Widget>

        <Widget title="Budget Snapshot" icon={<TrendingUp className="text-yellow-600" size={18} />}>
          <div className="space-y-4">
            <div className="flex justify-between">
              <div>
                <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Spent</p>
                <p className="text-2xl font-serif font-bold text-stone-800">INR {totalSpent.toLocaleString('en-IN')}</p>
              </div>
              <div className="text-right">
                <p className="text-[10px] uppercase tracking-widest text-stone-400 font-bold mb-1">Limit</p>
                <p className="text-xl font-medium text-stone-600">INR {TOTAL_BUDGET_INR.toLocaleString('en-IN')}</p>
              </div>
            </div>
            <div className="h-2 bg-stone-100 rounded-full overflow-hidden border border-stone-200">
              <div 
                className={`h-full transition-all duration-1000 ${budgetPercentage > 90 ? 'bg-red-500' : 'bg-green-500'}`}
                style={{ width: `${budgetPercentage}%` }}
              />
            </div>
          </div>
        </Widget>
      </div>

      {/* Accommodation & Documentation Row */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        {/* Hotel 1 */}
        <HotelCard 
          name="Fivitel Danang"
          phone="+84 236 3555 688"
          address="388 Tran Hung Dao, Da Nang"
          mapsUrl="https://www.google.com/maps/dir//Fivitel+Danang+Hotel"
        />
        {/* Hotel 2 */}
        <HotelCard 
          name="Bonne Nuit Hotel"
          phone="+84 989 946 483"
          address="26 P. Cua Dong, Ha Noi"
          mapsUrl="https://www.google.com/maps?q=Bonne+Nuit+Hotel+Hanoi"
        />
        {/* Multi-Flight Widget */}
        <BoardingPassesWidget flights={flights} />
        {/* Detailed Visa Widget */}
        {visa && <VisaWidget visa={visa} />}
      </div>

      {/* Bottom Row: Converter & Translator */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4 md:gap-8">
        <Widget title="Quick Converter" icon={<Repeat className="text-yellow-600" size={18} />}>
          <CurrencyConverter />
        </Widget>
        <Widget title="Real-Time Translator" icon={<Languages className="text-yellow-600" size={18} />}>
          <Translator />
        </Widget>
      </div>
    </div>
  );
};

const HotelCard: React.FC<{ name: string; phone: string; address: string; mapsUrl: string }> = ({ name, phone, address, mapsUrl }) => (
  <div className="bg-white border border-yellow-500/10 rounded-2xl p-4 shadow-sm flex flex-col justify-between relative overflow-hidden group active:scale-[0.98] transition-all min-h-[160px]">
    <div className="absolute -right-4 -top-4 w-12 h-12 bg-yellow-50 rounded-full opacity-30 group-hover:scale-150 transition-transform duration-700" />
    <div className="flex justify-between items-start">
      <Hotel size={16} className="text-yellow-600" />
      <div className="flex items-center gap-1.5">
        <span className="w-1.5 h-1.5 bg-green-500 rounded-full animate-pulse" />
        <span className="text-[8px] font-black text-stone-400 uppercase tracking-widest">Reserved</span>
      </div>
    </div>
    <div className="mt-2">
      <h4 className="text-sm font-serif font-black text-stone-800 leading-tight">{name}</h4>
      <div className="mt-2 space-y-1">
        <div className="flex items-start gap-2 text-stone-400">
          <MapPin size={10} className="mt-0.5 shrink-0" />
          <span className="text-[9px] font-semibold leading-tight">{address}</span>
        </div>
        <div className="flex items-center gap-2 text-stone-400">
          <Phone size={10} className="shrink-0" />
          <span className="text-[9px] font-semibold">{phone}</span>
        </div>
      </div>
    </div>
    <a href={mapsUrl} target="_blank" rel="noopener noreferrer" className="mt-4 flex items-center justify-between bg-stone-900 text-white py-2.5 px-3 rounded-xl hover:bg-yellow-700 transition-colors">
      <span className="text-[8px] font-black uppercase tracking-[0.2em]">Map View</span>
      <ExternalLink size={10} />
    </a>
  </div>
);

const BoardingPassesWidget: React.FC<{ flights: Expense[] }> = ({ flights }) => (
  <div className="bg-white border border-yellow-500/10 rounded-2xl p-4 shadow-sm flex flex-col relative overflow-hidden min-h-[160px]">
    <div className="flex justify-between items-center mb-3">
      <div className="flex items-center gap-2">
        <Plane size={14} className="text-yellow-600 rotate-45" />
        <span className="text-[9px] font-black text-stone-400 uppercase tracking-widest">Flight Schedule</span>
      </div>
      <Ticket size={12} className="text-yellow-100" />
    </div>
    
    <div className="space-y-3 flex-1">
      {flights.map((flight, idx) => (
        <div key={flight.id} className={`flex items-center justify-between ${idx !== flights.length - 1 ? 'border-b border-dashed border-stone-100 pb-3' : ''}`}>
          <div className="flex flex-col">
            <span className="text-[7px] font-black text-yellow-600 uppercase tracking-tighter leading-none mb-0.5">
              {flight.flightDetails?.flightNo}
            </span>
            <div className="flex items-center gap-2">
              <span className="text-xs font-serif font-black text-stone-800">{flight.flightDetails?.fromCode}</span>
              <div className="w-4 h-[1px] bg-stone-200 relative">
                <div className="absolute right-0 top-1/2 -translate-y-1/2 w-[2px] h-[2px] bg-stone-300 rounded-full" />
              </div>
              <span className="text-xs font-serif font-black text-stone-800">{flight.flightDetails?.toCode}</span>
            </div>
          </div>
          <div className="text-right">
            <p className="text-[10px] font-black text-stone-800 leading-none">{flight.flightDetails?.depTime.split(' ')[0]}</p>
            <p className="text-[6px] text-stone-400 font-bold uppercase mt-1 tracking-widest">{flight.flightDetails?.depTime.split(' ')[1]}</p>
          </div>
        </div>
      ))}
    </div>
  </div>
);

const VisaWidget: React.FC<{ visa: Expense }> = ({ visa }) => (
  <div className="bg-white border border-yellow-600/10 rounded-2xl p-4 shadow-sm flex flex-col relative overflow-hidden min-h-[160px] group transition-all">
    <div className="absolute top-0 right-0 p-3 opacity-5 pointer-events-none group-hover:scale-110 transition-transform duration-700">
      <ShieldCheck size={56} />
    </div>
    
    <div className="flex justify-between items-center mb-4">
      <div className="flex items-center gap-2">
        <ShieldCheck size={14} className="text-yellow-700" />
        <span className="text-[9px] font-black text-yellow-600 uppercase tracking-widest">Official E-Visa</span>
      </div>
      <span className="text-[8px] px-2 py-0.5 rounded-full bg-green-50 text-green-600 font-black uppercase border border-green-100">Approved</span>
    </div>

    <div className="grid grid-cols-2 gap-y-3 gap-x-2 flex-1">
      <div>
        <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none mb-1">Passport</p>
        <p className="text-[11px] font-black text-stone-800 uppercase tracking-tight">{visa.visaDetails?.passportNo}</p>
      </div>
      <div>
        <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none mb-1">ID Code</p>
        <p className="text-[11px] font-bold text-stone-800 uppercase tracking-tighter truncate">{visa.visaDetails?.visaNumber.split('-').pop()}</p>
      </div>
      <div className="col-span-2">
        <p className="text-[7px] font-black text-stone-300 uppercase tracking-widest leading-none mb-1">Validity Period</p>
        <div className="flex items-center gap-2 text-stone-800">
          <span className="text-[10px] font-bold">{visa.visaDetails?.validFrom.split(' ')[0]} {visa.visaDetails?.validFrom.split(' ')[1]}</span>
          <div className="h-[1px] w-4 bg-yellow-200" />
          <span className="text-[10px] font-bold text-yellow-700">{visa.visaDetails?.validTo.split(' ')[0]} {visa.visaDetails?.validTo.split(' ')[1]}</span>
        </div>
      </div>
    </div>

    <div className="mt-4 pt-3 border-t border-dashed border-stone-100 flex items-center justify-between">
      <span className="text-[7px] font-black text-stone-400 uppercase tracking-widest">Status: Single Entry</span>
      <Clock size={10} className="text-stone-300" />
    </div>
  </div>
);

const CountdownUnit: React.FC<{ value: number; label: string }> = ({ value, label }) => (
  <div className="bg-stone-50 rounded-xl p-3 border border-yellow-100/50 flex flex-col items-center flex-1">
    <span className="text-xl md:text-2xl font-serif font-bold text-stone-800 leading-none">{value}</span>
    <span className="text-[8px] md:text-[9px] uppercase tracking-tighter text-stone-400 font-bold mt-1">{label}</span>
  </div>
);

const Widget: React.FC<{ title: string; icon: React.ReactNode; children: React.ReactNode }> = ({ title, icon, children }) => (
  <section className="bg-white rounded-2xl p-5 md:p-6 shadow-sm border border-yellow-100/50 h-full">
    <div className="flex items-center gap-2 mb-4 border-b border-stone-50 pb-2">
      {icon}
      <h3 className="text-[11px] font-bold uppercase tracking-[0.2em] text-stone-500">{title}</h3>
    </div>
    {children}
  </section>
);

const CurrencyConverter: React.FC = () => {
  const [vnd, setVnd] = useState<string>('');
  const inrValue = (parseFloat(vnd || '0') * VND_TO_INR_RATE).toFixed(2);
  return (
    <div className="grid grid-cols-2 gap-4">
      <div className="space-y-1">
        <label className="text-[10px] text-stone-400 font-semibold uppercase tracking-widest">VND Amount</label>
        <div className="relative">
          <input type="number" value={vnd} onChange={(e) => setVnd(e.target.value)} placeholder="0" className="w-full bg-stone-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400 text-lg font-bold transition-all" />
          <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] font-bold text-stone-400">VND</span>
        </div>
      </div>
      <div className="space-y-1">
        <label className="text-[10px] text-stone-400 font-semibold uppercase tracking-widest">INR Result</label>
        <div className="bg-yellow-50/50 border border-yellow-100 rounded-xl py-3 px-4 flex items-center justify-between">
          <span className="text-lg font-serif font-bold text-stone-800">INR {inrValue}</span>
          <span className="text-[10px] font-bold text-yellow-700">INR</span>
        </div>
      </div>
    </div>
  );
};

const Translator: React.FC = () => {
  const [text, setText] = useState('');
  const [translation, setTranslation] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(false);
  const timeoutRef = useRef<number | null>(null);

  const translate = async (query: string) => {
    if (!query.trim()) {
      setTranslation('');
      return;
    }
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(`https://api.mymemory.translated.net/get?q=${encodeURIComponent(query)}&langpair=en|vi`);
      const data = await res.json();
      if (data.responseData?.translatedText) {
        setTranslation(data.responseData.translatedText);
      } else {
        setError(true);
      }
    } catch (e) {
      setError(true);
    } finally {
      setLoading(false);
    }
  };

  const handleInputChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const val = e.target.value;
    setText(val);
    if (timeoutRef.current) clearTimeout(timeoutRef.current);
    timeoutRef.current = window.setTimeout(() => {
      translate(val);
    }, 800);
  };

  return (
    <div className="space-y-4">
      <div className="space-y-1">
        <label className="text-[10px] text-stone-400 font-semibold uppercase tracking-widest">Type English</label>
        <input type="text" value={text} onChange={handleInputChange} placeholder="e.g. How much is this?" className="w-full bg-stone-50 border-none rounded-xl py-3 px-4 focus:ring-2 focus:ring-yellow-400 text-stone-800 text-sm" />
      </div>
      <div className="min-h-[80px] bg-yellow-50/30 border-2 border-dashed border-yellow-200 rounded-2xl flex flex-col items-center justify-center p-4 text-center">
        {loading ? (
          <div className="animate-pulse text-yellow-600 font-medium italic text-xs">Translating...</div>
        ) : error ? (
          <div className="space-y-2">
            <p className="text-red-400 text-[10px] font-medium tracking-tighter">Translation failed.</p>
            <a href={`https://translate.google.com/?sl=en&tl=vi&text=${encodeURIComponent(text)}`} target="_blank" rel="noopener noreferrer" className="flex items-center gap-1 text-[10px] font-bold text-yellow-700 uppercase bg-yellow-100 px-3 py-1 rounded-full border border-yellow-200 hover:bg-yellow-200 transition-colors">
              Google Translate <ExternalLink size={10} />
            </a>
          </div>
        ) : translation ? (
          <div className="space-y-1">
            <p className="text-[9px] text-stone-400 uppercase font-bold tracking-widest">Vietnamese</p>
            <p className="text-lg md:text-xl font-serif font-bold text-stone-800 leading-tight">{translation}</p>
          </div>
        ) : (
          <p className="text-stone-300 italic text-xs">Translation will appear here</p>
        )}
      </div>
    </div>
  );
};