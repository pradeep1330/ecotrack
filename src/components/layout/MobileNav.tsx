import React from 'react';
import {
  LayoutDashboard,
  Calculator,
  CheckSquare,
  History,
  Trophy
} from 'lucide-react';

interface MobileNavProps {
  activeTab: string;
  setActiveTab: (tab: string) => void;
}

export const MobileNav: React.FC<MobileNavProps> = ({ activeTab, setActiveTab }) => {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: LayoutDashboard },
    { id: 'calculator', label: 'Calculator', icon: Calculator },
    { id: 'actions', label: 'Actions', icon: CheckSquare },
    { id: 'tracker', label: 'History', icon: History },
    { id: 'challenges', label: 'Challenges', icon: Trophy },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 h-16 bg-[#0A1628]/95 backdrop-blur-md border-t border-[#152e4b] flex items-center justify-around px-2 z-40 md:hidden shadow-2xl">
      {navItems.map((item) => {
        const isActive = activeTab === item.id;
        const Icon = item.icon;
        return (
          <button
            key={item.id}
            type="button"
            onClick={() => setActiveTab(item.id)}
            className={`flex flex-col items-center justify-center p-1.5 rounded-xl cursor-pointer outline-none transition-all ${
              isActive ? 'text-[#00D68F] font-bold' : 'text-slate-400'
            }`}
            aria-label={`Switch to ${item.label}`}
          >
            <Icon className="w-5 h-5 mb-0.5" />
            <span className="text-[10px] font-bold font-sans tracking-wide">{item.label}</span>
          </button>
        );
      })}
    </nav>
  );
};
export default MobileNav;
