import React from 'react';
import { ChevronDown, ChevronUp, Zap } from 'lucide-react';

interface EnergySectionProps {
  inputs: {
    monthlyKwh: number;
    solarFactor: number;
    lpgCyli: number;
    occupants: number;
  };
  onChange: (field: string, value: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const EnergySection: React.FC<EnergySectionProps> = ({
  inputs,
  onChange,
  isOpen,
  onToggle,
}) => {
  return (
    <fieldset className="glass-card border-none space-y-4">
      <legend className="w-full">
        <button
          type="button"
          onClick={onToggle}
          className="w-full flex items-center justify-between text-left border-b border-[#152e4b] pb-3 outline-none cursor-pointer"
        >
          <span className="syne-font text-xl font-bold flex items-center gap-3">
            <Zap className="w-5 h-5 text-yellow-400" /> Code B — Home Energy & Power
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="space-y-1">
              <label htmlFor="electric-kwh" className="text-xs font-bold uppercase text-slate-300">
                Monthly Power Consumption (kWh)
              </label>
              <input
                type="number"
                id="electric-kwh"
                value={inputs.monthlyKwh || ''}
                min="0"
                max="10000"
                onChange={(e) => onChange('monthlyKwh', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-yellow-400"
              />
              <span className="text-[10px] text-slate-500 block">Typical Indian average household: 90 kWh/month</span>
            </div>

            <div className="space-y-1">
              <label htmlFor="solar-split" className="text-xs font-bold uppercase text-slate-300">
                Energy Source Type
              </label>
              <select
                id="solar-split"
                value={inputs.solarFactor}
                onChange={(e) => onChange('solarFactor', parseFloat(e.target.value) || 1.0)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-yellow-400"
              >
                <option value="1">Grid Power Only (Normal Source)</option>
                <option value="0.5">Hybrid Solar + Grid (Mixed Source)</option>
                <option value="0.2">Predominantly Rooftop Solar (Zero Offsetting)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="lpg-count" className="text-xs font-bold uppercase text-slate-300">
                LPG Cooking Cylinders used per month
              </label>
              <input
                type="number"
                id="lpg-count"
                value={inputs.lpgCyli || ''}
                min="0"
                max="10"
                step="0.5"
                onChange={(e) => onChange('lpgCyli', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-yellow-400"
              />
              <span className="text-[10px] text-slate-500 block">Typically adds around ~29.5 kg CO2 per cylinder</span>
            </div>

            <div className="grid grid-cols-2 gap-2">
              <div className="space-y-1">
                <label htmlFor="house-size" className="text-xs font-bold uppercase text-slate-200">
                  Household Size
                </label>
                <select
                  id="house-size"
                  className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none"
                >
                  <option value="1bhk">1 BHK Style</option>
                  <option value="2bhk">2 BHK Style</option>
                  <option value="3bhk">3 BHK Style</option>
                  <option value="house">Detached House</option>
                </select>
              </div>
              <div className="space-y-1">
                <label htmlFor="house-people" className="text-xs font-bold uppercase text-slate-200">
                  Household Occupants
                </label>
                <input
                  type="number"
                  id="house-people"
                  value={inputs.occupants || ''}
                  min="1"
                  max="15"
                  onChange={(e) => onChange('occupants', Math.max(1, parseInt(e.target.value) || 1))}
                  className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none"
                />
              </div>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
};
export default EnergySection;
