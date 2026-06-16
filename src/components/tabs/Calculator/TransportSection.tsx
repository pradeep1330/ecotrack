import React from 'react';
import { ChevronDown, ChevronUp, Car } from 'lucide-react';

interface TransportSectionProps {
  inputs: {
    vehicle: string;
    dailyKm: number;
    wfhDays: number;
    domesticFlights: number;
    intlFlights: number;
    carpool: boolean;
  };
  onChange: (field: string, value: any) => void;
  isOpen: boolean;
  onToggle: () => void;
}

export const TransportSection: React.FC<TransportSectionProps> = ({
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
            <Car className="w-5 h-5 text-blue-400" /> Code A — Transport & Commutes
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
              <label htmlFor="primary-vehicle" className="text-xs font-bold uppercase text-slate-300">
                Primary Commuting Vehicle
              </label>
              <select
                id="primary-vehicle"
                value={inputs.vehicle}
                onChange={(e) => onChange('vehicle', e.target.value)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-blue-400"
              >
                <option value="petrol_car">Petrol Car (~0.21 kg/km)</option>
                <option value="diesel_car">Diesel Car (~0.17 kg/km)</option>
                <option value="cng_car">CNG Car (~0.12 kg/km)</option>
                <option value="electric_car">Electric Car (~0.05 kg/km)</option>
                <option value="bus">Public Bus (~0.089 kg/km)</option>
                <option value="train">Mainline Train (~0.041 kg/km)</option>
                <option value="metro">Urban Metro (~0.031 kg/km)</option>
                <option value="bicycle">Bicycle (~0 kg/km)</option>
                <option value="walk">Walking / Running (~0 kg/km)</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="commute-km" className="text-xs font-bold uppercase text-slate-300">
                Daily One-Way Commute (km)
              </label>
              <input
                type="number"
                id="commute-km"
                value={inputs.dailyKm || ''}
                min="0"
                max="500"
                onChange={(e) => onChange('dailyKm', Math.max(0, parseFloat(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-blue-400"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="wfh-days" className="text-xs font-bold uppercase text-slate-300">
                Work From Home Days per Week
              </label>
              <select
                id="wfh-days"
                value={inputs.wfhDays}
                onChange={(e) => onChange('wfhDays', parseInt(e.target.value) || 0)}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-semibold cursor-pointer outline-none focus:border-blue-400"
              >
                <option value="0">0 Days (Full Commute)</option>
                <option value="1">1 Day WFH</option>
                <option value="2">2 Days WFH</option>
                <option value="3">3 Days WFH</option>
                <option value="4">4 Days WFH</option>
                <option value="5">5 Days WFH</option>
              </select>
            </div>

            <div className="space-y-1">
              <label htmlFor="domestic-flights" className="text-xs font-bold uppercase text-slate-300">
                Domestic Flights (Trips / year)
              </label>
              <input
                type="number"
                id="domestic-flights"
                value={inputs.domesticFlights || ''}
                min="0"
                max="50"
                onChange={(e) => onChange('domesticFlights', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-blue-400"
              />
            </div>

            <div className="space-y-1">
              <label htmlFor="intl-flights" className="text-xs font-bold uppercase text-slate-300">
                International Flights (Trips / year)
              </label>
              <input
                type="number"
                id="intl-flights"
                value={inputs.intlFlights || ''}
                min="0"
                max="25"
                onChange={(e) => onChange('intlFlights', Math.max(0, parseInt(e.target.value) || 0))}
                className="w-full bg-[#0A1628] border border-[#152e4b] p-3 rounded-lg text-white font-mono outline-none focus:border-blue-400"
              />
            </div>

            <div className="flex items-center gap-3 pt-6">
              <input
                type="checkbox"
                id="carpool-discount"
                checked={inputs.carpool}
                onChange={(e) => onChange('carpool', e.target.checked)}
                className="w-5 h-5 rounded accent-[#00D68F] cursor-pointer"
              />
              <label htmlFor="carpool-discount" className="text-slate-300 text-sm font-medium cursor-pointer select-none">
                I practice ride-sharing/carpooling (removes 40% of commute emissions)
              </label>
            </div>
          </div>
        </div>
      )}
    </fieldset>
  );
};
export default TransportSection;
