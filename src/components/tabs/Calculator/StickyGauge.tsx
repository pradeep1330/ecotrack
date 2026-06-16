import React from 'react';

interface StickyGaugeProps {
  outputs: {
    transport: number;
    energy: number;
    food: number;
    lifestyle: number;
    total: number;
  };
}

export const StickyGauge: React.FC<StickyGaugeProps> = ({ outputs }) => {
  const { transport, energy, food, lifestyle, total } = outputs;

  const getPercent = (value: number) => {
    if (total === 0) return 0;
    return Math.round((value / total) * 100);
  };

  return (
    <div className="sticky top-0 bg-[#0A1628]/95 backdrop-blur-md z-20 border border-emerald-400/20 p-4 rounded-2xl shadow-xl flex flex-col md:flex-row items-center justify-between gap-4 mt-[-10px]">
      <div>
        <p className="text-xs uppercase font-mono tracking-widest text-[#00D68F] font-bold">Diagnostic Live Footprint Gauge</p>
        <p className="text-2xl font-bold font-mono text-emerald-300">
          {total.toFixed(0)} <span className="text-sm font-normal">kg CO2e / year</span>
        </p>
      </div>
      
      <div className="flex gap-4 w-full md:w-auto">
        <div className="flex-1 text-center bg-white/5 px-2 py-1.5 rounded border border-[#152e4b]">
          <span className="text-[10px] text-slate-400 block pb-0.5">✈️ Transport</span>
          <span className="text-xs font-bold font-mono text-blue-400">
            {getPercent(transport)} %
          </span>
        </div>
        <div className="flex-1 text-center bg-white/5 px-2 py-1.5 rounded border border-[#152e4b]">
          <span className="text-[10px] text-slate-400 block pb-0.5">⚡ Energy</span>
          <span className="text-xs font-bold font-mono text-yellow-400">
            {getPercent(energy)} %
          </span>
        </div>
        <div className="flex-1 text-center bg-white/5 px-2 py-1.5 rounded border border-[#152e4b]">
          <span className="text-[10px] text-slate-400 block pb-0.5">🍽️ Diet</span>
          <span className="text-xs font-bold font-mono text-emerald-400">
            {getPercent(food)} %
          </span>
        </div>
        <div className="flex-1 text-center bg-white/5 px-2 py-1.5 rounded border border-[#152e4b]">
          <span className="text-[10px] text-slate-400 block pb-0.5">🛍️ Shop</span>
          <span className="text-xs font-bold font-mono text-red-400">
            {getPercent(lifestyle)} %
          </span>
        </div>
      </div>
    </div>
  );
};
