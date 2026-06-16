import React from 'react';
import { ChevronDown, ChevronUp, Utensils } from 'lucide-react';

interface DietSectionProps {
  inputs: {
    dietFactor: number;
    wasteFactor: string;
    localDisc: boolean;
    compostDisc: boolean;
  };
  onChange: (field: string, value: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const DietSection: React.FC<DietSectionProps> = ({
  inputs,
  onChange,
  isOpen,
  onToggle,
}) => {
  const diets = [
    { val: 125, label: 'Strict Vegan', desc: '~125 kg CO2', emoji: '🌱' },
    { val: 142, label: 'Vegetarian', desc: '~142 kg CO2', emoji: '🥗' },
    { val: 208, label: 'Omnivore', desc: '~208 kg CO2', emoji: '🍗' },
    { val: 275, label: 'Meat Heavy', desc: '~275 kg CO2', emoji: '🥩' },
  ];

  return (
    <fieldset className="glass-card border-none space-y-4">
      <legend className="w-full">
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center justify-between text-left border-b border-[#152e4b] pb-3 outline-none cursor-pointer"
        >
          <span className="syne-font text-xl font-bold flex items-center gap-3">
            <Utensils className="w-5 h-5 text-emerald-400" /> Code C — Diet & Kitchen Footprint
          </span>
          {isOpen ? (
            <ChevronUp className="w-5 h-5 text-slate-400" />
          ) : (
            <ChevronDown className="w-5 h-5 text-slate-400" />
          )}
        </button>
      </legend>

      {isOpen && (
        <div className="space-y-4 pt-2 animate-slideup">
          <span className="text-xs font-bold uppercase text-slate-300 block">Primary Dietary Profile</span>
          
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-3">
            {diets.map((d) => {
              const isActive = inputs.dietFactor === d.val;
              return (
                <button
                  key={d.val}
                  type="button"
                  onClick={() => onChange('dietFactor', d.val)}
                  className={`p-3 rounded-xl border text-center flex flex-col items-center justify-center gap-2 transition-all cursor-pointer ${
                    isActive
                      ? 'border-emerald-400/50 bg-[#00D68F]/5 text-white scale-102 font-semibold shadow-md'
                      : 'border-[#152e4b] bg-white/5 text-slate-300 hover:border-[#00D68F]/50 hover:bg-white/10'
                  }`}
                >
                  <span className="text-3xl">{d.emoji}</span>
                  <span className="text-xs font-bold block">{d.label}</span>
                  <span className="text-[9px] text-slate-400 font-mono">{d.desc}</span>
                </button>
              );
            })}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4 pt-4">
            <div className="space-y-1">
              <label htmlFor="food-waste" className="text-xs font-bold uppercase text-slate-300">
                Food Waste Level
              </label>
              <select
                id="food-waste"
                value={inputs.wasteFactor}
                onChange={(e) => onChange('wasteFactor', e.target.value)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-emerald-400"
              >
                <option value="1.0">Low Waste (I clear plates cleanly)</option>
                <option value="1.15">Medium Waste (Some scrap leftovers)</option>
                <option value="1.3">High Waste (Considerable scrap throwaways)</option>
              </select>
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="local-produce"
                checked={inputs.localDisc}
                onChange={(e) => onChange('localDisc', e.target.checked)}
                className="w-5 h-5 rounded accent-[#00D68F] cursor-pointer"
              />
              <label htmlFor="local-produce" className="text-slate-300 text-sm font-medium cursor-pointer select-none">
                I buy local/seasonal produces (-10%)
              </label>
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="compost-waste"
                checked={inputs.compostDisc}
                onChange={(e) => onChange('compostDisc', e.target.checked)}
                className="w-5 h-5 rounded accent-[#00D68F] cursor-pointer"
              />
              <label htmlFor="compost-waste" className="text-slate-300 text-sm font-medium cursor-pointer select-none">
                I compost organic food wastes (-5%)
              </label>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
};
export default DietSection;
