
import React from 'react';
import { Home, Map, Wallet, CheckSquare, Plane, CloudSun } from 'lucide-react';
import { Tab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="fixed inset-0 flex flex-col bg-[#fffafb] overflow-hidden select-none font-sans">
      {/* TRIP IT Luxury Header - De-congested & Optimized */}
      <header className="shrink-0 z-[60] bg-white/95 backdrop-blur-2xl border-b border-rose-100 px-4 md:px-12 py-3.5 landscape:py-2 flex items-center justify-between relative transition-all">
        <div className="w-full max-w-7xl mx-auto flex items-center justify-between gap-4">
          
          {/* Logo Group */}
          <div className="flex items-center gap-3 group cursor-pointer">
            <div className="relative shrink-0">
              <div className="bg-gradient-to-br from-rose-400 to-rose-600 p-2 landscape:p-1.5 rounded-xl landscape:rounded-lg shadow-lg shadow-rose-200/60 transform rotate-12 transition-all duration-500 group-hover:rotate-0 group-hover:scale-105">
                <Plane className="text-white w-4 h-4 landscape:w-3.5 landscape:h-3.5" strokeWidth={2.5} />
              </div>
              {/* Live Status Dot */}
              <div className="absolute -top-0.5 -right-0.5 w-2.5 h-2.5 landscape:w-2 landscape:h-2 bg-rose-300 rounded-full border-2 border-white animate-pulse" />
            </div>
            
            <div className="flex flex-col">
              <h1 className="font-syne text-xl landscape:text-lg font-extrabold text-rose-950 tracking-[0.05em] leading-none uppercase">
                Trip <span className="font-medium text-rose-400">It</span>
              </h1>
              <div className="text-[6.5px] md:text-[8px] uppercase tracking-[0.4em] font-black text-stone-300 mt-1.5 landscape:mt-1">
                The Private Collection
              </div>
            </div>
          </div>
          
          {/* Weather / Location Widget */}
          <div className="flex items-center gap-2.5 bg-rose-50/50 pl-3 pr-2 py-1.5 landscape:py-1 rounded-xl border border-rose-100/50 group shrink-0">
            <div className="text-right">
              <p className="text-[10px] landscape:text-[9px] font-syne font-bold text-rose-950 leading-none">29°C</p>
              <p className="text-[5.5px] font-black text-rose-300 uppercase tracking-widest mt-0.5">DA NANG</p>
            </div>
            <div className="w-[1px] h-5 landscape:h-3 bg-rose-200/50" />
            <CloudSun size={16} className="text-rose-500 group-hover:scale-110 transition-transform duration-500 landscape:w-3.5 landscape:h-3.5" />
          </div>
        </div>
        <div className="absolute bottom-0 left-0 right-0 h-[1px] shimmer-border opacity-20" />
      </header>

      <main className="flex-1 overflow-y-auto w-full no-scrollbar">
        <div className="max-w-md md:max-w-5xl lg:max-w-6xl mx-auto px-4 md:px-8 lg:px-12 pt-6 pb-36 landscape:pb-20">
          {children}
        </div>
      </main>

      {/* Enhanced Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-3xl border-t border-rose-100/50 px-2 pt-0 pb-[calc(1rem+env(safe-area-inset-bottom))] md:pb-8 landscape:pb-1 flex justify-center items-center z-[100] shadow-[0_-10px_30px_-15px_rgba(251,113,133,0.1)] transition-all">
        <div className="w-full max-w-lg mx-auto flex justify-around items-stretch h-16 landscape:h-12">
          <NavButton 
            active={activeTab === Tab.HOME} 
            onClick={() => setActiveTab(Tab.HOME)} 
            icon={<Home size={18} className="landscape:w-4 landscape:h-4" />} 
            label="Home" 
          />
          <NavButton 
            active={activeTab === Tab.ITINERARY} 
            onClick={() => setActiveTab(Tab.ITINERARY)} 
            icon={<Map size={18} className="landscape:w-4 landscape:h-4" />} 
            label="Voyage" 
          />
          <NavButton 
            active={activeTab === Tab.EXPENSES} 
            onClick={() => setActiveTab(Tab.EXPENSES)} 
            icon={<Wallet size={18} className="landscape:w-4 landscape:h-4" />} 
            label="Capital" 
          />
          <NavButton 
            active={activeTab === Tab.CHECKLIST} 
            onClick={() => setActiveTab(Tab.CHECKLIST)} 
            icon={<CheckSquare size={18} className="landscape:w-4 landscape:h-4" />} 
            label="Archive" 
          />
        </div>
      </nav>
    </div>
  );
};

interface NavButtonProps {
  active: boolean;
  onClick: () => void;
  icon: React.ReactNode;
  label: string;
}

const NavButton: React.FC<NavButtonProps> = ({ active, onClick, icon, label }) => (
  <button 
    onClick={onClick}
    className="flex-1 flex flex-col items-center justify-center gap-1.5 landscape:gap-0.5 transition-all duration-300 relative group"
  >
    {active && (
      <div className="absolute top-0 w-8 h-[2px] bg-rose-500 rounded-full shadow-[0_0_8px_rgba(244,63,94,0.4)] animate-in fade-in slide-in-from-top-1 duration-300" />
    )}
    
    <div className={`transition-all duration-500 flex items-center justify-center ${
      active 
        ? 'text-rose-600 transform -translate-y-0.5 landscape:translate-y-0 scale-110' 
        : 'text-stone-300 group-hover:text-rose-300'
    }`}>
      {icon}
    </div>
    
    <span className={`text-[7px] md:text-[8px] landscape:text-[6px] font-black uppercase tracking-[0.25em] transition-all duration-300 ${
      active 
        ? 'text-rose-600 opacity-100 translate-y-0' 
        : 'text-stone-400 opacity-60'
    }`}>
      {label}
    </span>
  </button>
);
