import React from 'react';
import { Leaf, Car, ShieldCheck, ThumbsUp, AlertTriangle, AlertOctagon } from 'lucide-react';

interface EmissionsHeroProps {
  tonnes: number;
}

export const EmissionsHero: React.FC<EmissionsHeroProps> = ({ tonnes }) => {
  // Equivalents
  const treesCount = Math.round(tonnes * 45);
  const equivalentKm = Math.round((tonnes * 1000) * 4.7);
  const indianEquivalentDays = Math.round((tonnes * 1000) / 5.2);

  const getSlogan = () => {
    if (tonnes < 2.0) {
      return {
        badge: '🎉 Excellent! You\'re a Carbon Hero!',
        color: 'text-emerald-400 border-emerald-400/30 bg-emerald-500/5',
        icon: <ShieldCheck className="w-4 h-4 mr-1.5" />
      };
    } else if (tonnes <= 4.0) {
      return {
        badge: '👍 Good job! A few actions can make you a hero!',
        color: 'text-blue-400 border-blue-400/30 bg-blue-500/5',
        icon: <ThumbsUp className="w-4 h-4 mr-1.5" />
      };
    } else if (tonnes <= 6.0) {
      return {
        badge: '⚠️ Above normal offsets. Let\'s shrink metrics!',
        color: 'text-yellow-500 border-yellow-400/30 bg-[#FFD93D]/5',
        icon: <AlertTriangle className="w-4 h-4 mr-1.5" />
      };
    } else {
      return {
        badge: '🚨 Intense footprint. Major offset actions required!',
        color: 'text-red-400 border-red-400/30 bg-[#FF6B6B]/5',
        icon: <AlertOctagon className="w-4 h-4 mr-1.5" />
      };
    }
  };

  const slogan = getSlogan();

  return (
    <div className="glass-card flex flex-col md:flex-row items-center md:justify-between gap-6 border-[#00D68F]/30 p-8 text-center md:text-left relative overflow-hidden bg-gradient-to-r from-emerald-950/10 to-[#0A1628]">
      <div className="absolute -right-20 -top-20 w-80 h-80 bg-[#00D68F]/5 rounded-full blur-3xl"></div>
      
      <div className="z-10">
        <span className="text-[11px] uppercase font-mono tracking-widest text-[#00D68F] font-semibold bg-emerald-500/10 px-3 py-1.5 rounded-full border border-emerald-500/20">
          Carbon Diagnostics
        </span>
        <h2 className="syne-font text-5xl md:text-6xl font-extrabold text-[#E8F4F8] mt-4">
          {tonnes.toFixed(1)}
        </h2>
        <p className="text-lg text-slate-300 font-medium">
          Tonnes of CO2 equivalent per year
        </p>
        <div className="mt-4 flex items-center justify-center md:justify-start gap-2">
          <span className={`text-xs font-bold border px-3 py-1.5 rounded-full flex items-center ${slogan.color}`}>
            {slogan.icon} {slogan.badge}
          </span>
        </div>
      </div>

      {/* Offsets section */}
      <div className="z-10 flex flex-col items-center justify-center p-4 bg-white/5 border border-white/10 rounded-2xl md:max-w-xs w-full text-center">
        <h4 className="text-xs text-slate-400 uppercase font-bold tracking-wider mb-2">Offset Equivalents</h4>
        <div className="grid grid-cols-2 gap-4 w-full text-center">
          <div className="p-2 border border-[#152e4b] rounded-lg">
            <span className="text-xl block mb-1">🌳</span>
            <span className="font-bold text-sm block text-emerald-400">
              {treesCount.toLocaleString()}
            </span>
            <span className="text-[9px] text-slate-400">Trees Offsets</span>
          </div>
          <div className="p-2 border border-[#152e4b] rounded-lg">
            <span className="text-xl block mb-1">🚗</span>
            <span className="font-bold text-sm block text-blue-400">
              {equivalentKm.toLocaleString()}
            </span>
            <span className="text-[9px] text-slate-400">Car Km</span>
          </div>
        </div>
        <p className="text-[10px] text-[#8BA3BC] mt-3">
          Equivalent to {indianEquivalentDays} days of average Indian emissions
        </p>
      </div>
    </div>
  );
};
