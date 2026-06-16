import React from 'react';
import { ChevronDown, ChevronUp, ShoppingBag } from 'lucide-react';

interface LifestyleSectionProps {
  inputs: {
    shoppingFactor: string;
    onlineOrders: number;
    clothingItems: number;
    digitalMultiplier: string;
  };
  onChange: (field: string, value: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const LifestyleSection: React.FC<LifestyleSectionProps> = ({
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
            <ShoppingBag className="w-5 h-5 text-purple-400" /> Code D — Shopping, Lifestyle & Tech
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
              <label htmlFor="shopping-habits" className="text-xs font-bold uppercase text-slate-300">
                General Consumerist Habit
              </label>
              <select
                id="shopping-habits"
                value={inputs.shoppingFactor}
                onChange={(e) => onChange('shoppingFactor', e.target.value)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-purple-400"
              >
                <option value="10">Minimalist (Rarely buy new items)</option>
                <option value="25">Average (Normal items replace routines)</option>
                <option value="60">Heavy Spender (Frequent purchases)</option>
                <option value="100">Intense Trend Hunter (Constant renewals)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="online-orders" className="text-xs font-bold uppercase text-slate-300">
                Online Orders delivered per month
              </label>
              <input
                type="number"
                id="online-orders"
                value={inputs.onlineOrders || ''}
                min="0"
                max="100"
                onChange={(e) => onChange('onlineOrders', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-purple-400"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="new-clothes" className="text-xs font-bold uppercase text-slate-300">
                New Fashion/Clothing acquired per month
              </label>
              <input
                type="number"
                id="new-clothes"
                value={inputs.clothingItems || ''}
                min="0"
                max="50"
                onChange={(e) => onChange('clothingItems', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-purple-400"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="digital-usage" className="text-xs font-bold uppercase text-slate-300">
                Digital/Streaming Activity
              </label>
              <select
                id="digital-usage"
                value={inputs.digitalMultiplier}
                onChange={(e) => onChange('digitalMultiplier', e.target.value)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-purple-400"
              >
                <option value="1">Light Use (Under 2 hours daily)</option>
                <option value="2">Medium Use (Socials & normal HD streams)</option>
                <option value="5">Intense UltraHD / Gaming / cloud loads</option>
              </select>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
};
export default LifestyleSection;
