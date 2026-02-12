
import React from 'react';
import { Home, Map, Wallet, CheckSquare, Heart } from 'lucide-react';
import { Tab } from '../types';

interface LayoutProps {
  children: React.ReactNode;
  activeTab: Tab;
  setActiveTab: (tab: Tab) => void;
}

export const Layout: React.FC<LayoutProps> = ({ children, activeTab, setActiveTab }) => {
  return (
    <div className="fixed inset-0 flex flex-col bg-stone-50 overflow-hidden select-none">
      {/* Fixed Header */}
      <header className="shrink-0 z-[60] bg-white/80 backdrop-blur-md border-b border-yellow-200/50 px-4 md:px-8 py-4 flex items-center justify-between shadow-sm">
        <div className="w-full max-w-6xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Heart className="text-yellow-600 fill-yellow-600 w-4 h-4" />
            <h1 className="font-serif text-lg md:text-xl font-bold text-stone-800 tracking-tight">Vietnam 2026</h1>
          </div>
          <div className="text-[9px] md:text-[10px] uppercase tracking-[0.2em] font-black text-yellow-700 bg-yellow-50 px-2.5 py-1 rounded-full border border-yellow-200/30">
            The Love Journal
          </div>
        </div>
      </header>

      {/* Main Content Area - Scrollable */}
      <main className="flex-1 overflow-y-auto w-full no-scrollbar">
        {/* Enhanced Max Width and Padding for Tablet View */}
        <div className="max-w-md md:max-w-5xl lg:max-w-6xl mx-auto px-4 md:px-8 lg:px-12 pt-6 pb-32">
          {children}
        </div>
      </main>

      {/* Fixed Bottom Navigation */}
      <nav className="fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-2xl border-t border-stone-200 px-4 pt-3 pb-[calc(1.5rem+env(safe-area-inset-bottom))] md:pb-8 flex justify-center items-center z-[100] shadow-[0_-10px_30px_-5px_rgba(0,0,0,0.05)]">
        <div className="w-full max-w-md md:max-w-xl mx-auto flex justify-around items-center">
          <NavButton 
            active={activeTab === Tab.HOME} 
            onClick={() => setActiveTab(Tab.HOME)} 
            icon={<Home size={22} />} 
            label="Home" 
          />
          <NavButton 
            active={activeTab === Tab.ITINERARY} 
            onClick={() => setActiveTab(Tab.ITINERARY)} 
            icon={<Map size={22} />} 
            label="Trip" 
          />
          <NavButton 
            active={activeTab === Tab.EXPENSES} 
            onClick={() => setActiveTab(Tab.EXPENSES)} 
            icon={<Wallet size={22} />} 
            label="Budget" 
          />
          <NavButton 
            active={activeTab === Tab.CHECKLIST} 
            onClick={() => setActiveTab(Tab.CHECKLIST)} 
            icon={<CheckSquare size={22} />} 
            label="List" 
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
    className={`flex flex-col items-center gap-1.5 transition-all duration-300 relative py-1 px-4 rounded-2xl ${
      active ? 'text-yellow-700 scale-105' : 'text-stone-400'
    }`}
  >
    <div className={`transition-all duration-300 ${active ? 'transform -translate-y-0.5' : ''}`}>
      {icon}
    </div>
    <span className={`text-[9px] md:text-[10px] font-bold uppercase tracking-wider transition-opacity duration-300 ${active ? 'opacity-100' : 'opacity-60'}`}>
      {label}
    </span>
    {active && (
      <div className="absolute -bottom-1 w-1 h-1 bg-yellow-600 rounded-full animate-pulse" />
    )}
  </button>
);
