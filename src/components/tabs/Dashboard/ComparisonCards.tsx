import React from 'react';

interface ComparisonCardsProps {
  tonnes: number;
}

export const ComparisonCards: React.FC<ComparisonCardsProps> = ({ tonnes }) => {
  const usMax = 14.2;
  const userPerc = Math.min(100, Math.round((tonnes / usMax) * 100));

  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
      {/* User card */}
      <div className="glass-card p-4 space-y-2 border-l-4 border-l-[#00D68F] bg-[#00D68F]/5">
        <p className="text-xs font-mono text-[#00D68F] tracking-wide">YOUR ACTUAL EMISSIONS</p>
        <h3 className="syne-font text-2xl font-bold font-mono">
          {tonnes.toFixed(1)} <span className="text-xs font-normal">t/yr</span>
        </h3>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-[#00D68F] transition-all duration-500" style={{ width: `${userPerc}%` }}></div>
        </div>
        <p className="text-[10px] text-[#8BA3BC]">Calculated or logged baseline value</p>
      </div>

      {/* India card */}
      <div className="glass-card p-4 space-y-2">
        <p className="text-xs font-mono text-[#4FACFE] tracking-wide">INDIA NATIONAL AVG</p>
        <h3 className="syne-font text-2xl font-bold font-mono">
          1.9 <span className="text-xs font-normal">t/yr</span>
        </h3>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-blue-400 transition-all duration-500" style={{ width: '13.3%' }}></div>
        </div>
        <p className="text-[10px] text-[#8BA3BC]">Target threshold for global balance</p>
      </div>

      {/* Global Average card */}
      <div className="glass-card p-4 space-y-2">
        <p className="text-xs font-mono text-[#FFD93D] tracking-wide">GLOBAL AVERAGE AVG</p>
        <h3 className="syne-font text-2xl font-bold font-mono">
          4.7 <span className="text-xs font-normal">t/yr</span>
        </h3>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-yellow-400 transition-all duration-500" style={{ width: '33%' }}></div>
        </div>
        <p className="text-[10px] text-[#8BA3BC]">Average footprint globally per capita</p>
      </div>

      {/* US card */}
      <div className="glass-card p-4 space-y-2 pb-5">
        <p className="text-xs font-mono text-[#FF6B6B] tracking-wide">UNITED STATES AVG</p>
        <h3 className="syne-font text-2xl font-bold font-mono">
          14.2 <span className="text-xs font-normal">t/yr</span>
        </h3>
        <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
          <div className="h-full bg-red-400 transition-all duration-500" style={{ width: '100%' }}></div>
        </div>
        <p className="text-[10px] text-[#8BA3BC]">Typically industrial footprint average</p>
      </div>
    </div>
  );
};
