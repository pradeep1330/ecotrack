import React from 'react';
import {
  LayoutDashboard,
  Calculator,
  CheckSquare,
  History,
  Trophy,
  TreeDeciduous,
  Sprout,
  AlertOctagon,
  Globe
} from 'lucide-react';

interface SidebarProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
  tonnes: number;
}

export const Sidebar: React.FC<SidebarProps> = ({ activeTab, setActiveTab, tonnes }) => {
  const navItems = [
    { id: 'dashboard', label: 'Overview Dashboard', icon: LayoutDashboard },
    { id: 'calculator', label: 'Live Calculator', icon: Calculator },
    { id: 'actions', label: 'Action Commitments', icon: CheckSquare },
    { id: 'tracker', label: 'Snapshot Tracker', icon: History },
    { id: 'challenges', label: 'Eco Challenges', icon: Trophy },
  ];

  const getSidebarBadge = () => {
    if (tonnes < 2.0) {
      return {
        icon: <TreeDeciduous className="w-5 h-5 text-emerald-400 rotate-2" />,
        text: 'Carbon Hero',
        col: 'text-emerald-400 border-emerald-400/20 bg-emerald-500/5',
      };
    } else if (tonnes <= 6.0) {
      return {
        icon: <Sprout className="w-5 h-5 text-yellow-400" />,
        text: 'Sprout',
        col: 'text-yellow-400 border-yellow-400/20 bg-yellow-500/5',
      };
    } else {
      return {
        icon: <AlertOctagon className="w-5 h-5 text-red-500 animate-bounce" />,
        text: 'Audit Alert',
        col: 'text-red-400 border-red-500/20 bg-red-500/5',
      };
    }
  };

  const badge = getSidebarBadge();

  return (
    <aside className="w-64 bg-[#0A1628] border-r border-[#152e4b] flex flex-col justify-between p-4 hidden md:flex sticky top-0 h-screen overflow-y-auto">
      <div className="space-y-6">
        {/* Branding header */}
        <div className="flex items-center gap-3 py-2 pl-2">
          <div className="w-10 h-10 rounded-full bg-[#00D68F]/10 border border-emerald-400/20 flex items-center justify-center">
            <Globe className="w-5 h-5 text-[#00D68F]" />
          </div>
          <div>
            <h1 className="syne-font text-lg font-extrabold text-[#00D68F] tracking-wider uppercase">EcoTrack</h1>
            <p className="text-[10px] text-slate-400 font-mono">My Carbon audit Platform</p>
          </div>
        </div>

        {/* Navigation list */}
        <nav className="flex flex-col gap-1.5 pt-4">
          {navItems.map((item) => {
            const isActive = activeTab === item.id;
            const Icon = item.icon;
            return (
              <button
                key={item.id}
                type="button"
                onClick={() => setActiveTab(item.id)}
                className={`w-full flex items-center gap-3.5 px-4 py-3 rounded-xl text-left border text-xs font-bold transition-all cursor-pointer outline-none ${
                  isActive
                    ? 'bg-[#00D68F]/10 text-[#00D68F] border-[#00D68F]/30 shadow-md font-bold'
                    : 'text-slate-400 border-transparent hover:bg-white/5 hover:text-white'
                }`}
              >
                <Icon className="w-4 h-4" /> {item.label}
              </button>
            );
          })}
        </nav>
      </div>

      {/* Bottom Status panel */}
      <div className="space-y-3">
        <div className={`p-4 rounded-2xl border flex items-center gap-3 ${badge.col}`}>
          <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center">
            {badge.icon}
          </div>
          <div>
            <p className="text-[9px] font-mono text-slate-400 uppercase tracking-widest font-bold">Annual Rate</p>
            <h4 className="font-bold text-sm text-white font-mono mt-0.5">{tonnes.toFixed(1)} t CO2</h4>
            <p className="text-[9px] font-semibold mt-1 flex items-center">{badge.text}</p>
          </div>
        </div>
        <p className="text-[10px] text-center text-slate-500 font-medium">Platform persistent via LocalStorage</p>
      </div>
    </aside>
  );
};
export default Sidebar;
