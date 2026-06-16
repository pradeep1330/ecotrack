import React from 'react';
import { Sidebar } from './Sidebar';
import { MobileNav } from './MobileNav';
import { Globe, User, Clock } from 'lucide-react';

interface LayoutProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tonnes: number;
  children: React.ReactNode;
}

export const Layout: React.FC<LayoutProps> = ({
  activeTab,
  setActiveTab,
  tonnes,
  children,
}) => {
  const getTabTitle = () => {
    switch (activeTab) {
      case 'dashboard': return 'Emissions Dashboard';
      case 'calculator': return 'Interactive Carbon Calculator';
      case 'actions': return 'Carbon Commended Actions';
      case 'tracker': return 'Carbon Audit logs';
      case 'challenges': return 'Seasonal Eco Quests';
      default: return 'EcoTrack';
    }
  };

  return (
    <div className="flex bg-[#07101e] text-slate-100 min-h-screen relative font-sans leading-relaxed selection:bg-[#00D68F]/30 select-none pb-20 md:pb-4">
      {/* Dynamic desktop sidebar */}
      <Sidebar activeTab={activeTab} setActiveTab={setActiveTab} tonnes={tonnes} />

      {/* Main Container Area */}
      <div className="flex-1 flex flex-col min-w-0">
        
        {/* Top Header Navigation Panel */}
        <header className="h-16 border-b border-[#152e4b] flex items-center justify-between px-6 bg-[#0A1628]/40 sticky top-0 z-30 backdrop-blur-sm">
          <div className="flex items-center gap-3">
            <h2 className="syne-font font-extrabold text-[#E8F4F8] text-base tracking-wide md:text-lg uppercase">
              {getTabTitle()}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            {/* UTC Clock Block */}
            <div className="hidden lg:flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full text-[10px] font-mono text-[#8BA3BC]-400 text-slate-400">
              <Clock className="w-3.5 h-3.5 text-emerald-400" />
              <span>UTC ID: 2026-06-16</span>
            </div>

            {/* User display */}
            <div className="flex items-center gap-2 bg-gradient-to-r from-emerald-500/10 to-teal-500/10 border border-emerald-500/20 px-3 py-1.5 rounded-full text-[10px] font-mono font-bold text-emerald-300">
              <User className="w-3.5 h-3.5 text-emerald-400" />
              <span>EARTH SENTINEL</span>
            </div>
          </div>
        </header>

        {/* Content body wrapper */}
        <main className="p-6 overflow-y-auto flex-1 max-w-7xl mx-auto w-full space-y-6">
          {children}
        </main>
      </div>

      {/* Bottom mobile navigation panel */}
      <MobileNav activeTab={activeTab} setActiveTab={setActiveTab} />
    </div>
  );
};
export default Layout;
