import React, { useState, useEffect } from 'react';
import { StickyGauge } from './StickyGauge';
import { TransportSection } from './TransportSection';
import { EnergySection } from './EnergySection';
import { DietSection } from './DietSection';
import { LifestyleSection } from './LifestyleSection';
import { CalculatorState } from '../../../types';
import { RotateCcw, Check } from 'lucide-react';

interface CalculatorTabProps {
  initialData: CalculatorState;
  onSave: (calculated: CalculatorState) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const CalculatorTab: React.FC<CalculatorTabProps> = ({ initialData, onSave, showToast }) => {
  // Accordions open/close status
  const [openSections, setOpenSections] = useState({
    transport: true,
    energy: false,
    diet: false,
    lifestyle: false,
  });

  const toggleSection = (section: 'transport' | 'energy' | 'diet' | 'lifestyle') => {
    setOpenSections((prev) => ({
      ...prev,
      [section]: !prev[section],
    }));
  };

  // Setup form states initialized from parent/defaults
  const [formValues, setFormValues] = useState({
    vehicle: initialData.inputs?.vehicle || 'walk',
    dailyKm: initialData.inputs?.dailyKm || 0,
    wfhDays: initialData.inputs?.wfhDays || 0,
    domesticFlights: initialData.inputs?.domesticFlights || 0,
    intlFlights: initialData.inputs?.intlFlights || 0,
    carpool: initialData.inputs?.carpool || false,
    monthlyKwh: initialData.inputs?.monthlyKwh || 0,
    solarFactor: initialData.inputs?.solarFactor || 1.0,
    lpgCyli: initialData.inputs?.lpgCyli || 0,
    occupants: initialData.inputs?.occupants || 1,
    dietFactor: initialData.inputs?.dietFactor || 142,
    wasteFactor: initialData.inputs?.wasteFactor || '1.0',
    localDisc: initialData.inputs?.localDisc || false,
    compostDisc: initialData.inputs?.compostDisc || false,
    shoppingFactor: initialData.inputs?.shoppingFactor || '10',
    onlineOrders: initialData.inputs?.onlineOrders || 0,
    clothingItems: initialData.inputs?.clothingItems || 0,
    digitalMultiplier: initialData.inputs?.digitalMultiplier || '1',
  });

  // Keep live outputs
  const [outputs, setOutputs] = useState({
    transport: initialData.transport || 0,
    energy: initialData.energy || 0,
    food: initialData.food || 0,
    lifestyle: initialData.lifestyle || 0,
    total: initialData.total || 0,
  });

  const handleFieldChange = (field: string, value: any) => {
    setFormValues((prev) => ({
      ...prev,
      [field]: value,
    }));
  };

  // Perform calculations on state change
  useEffect(() => {
    // A - Transport
    let commuteFactor = 0;
    switch (formValues.vehicle) {
      case 'petrol_car': commuteFactor = 0.21; break;
      case 'diesel_car': commuteFactor = 0.17; break;
      case 'cng_car': commuteFactor = 0.12; break;
      case 'electric_car': commuteFactor = 0.05; break;
      case 'bus': commuteFactor = 0.089; break;
      case 'train': commuteFactor = 0.041; break;
      case 'metro': commuteFactor = 0.031; break;
      default: commuteFactor = 0;
    }

    const wfhMult = (5 - formValues.wfhDays) / 5;
    const weeklyKm = formValues.dailyKm * 2 * 5 * wfhMult;
    let commuteCO2 = weeklyKm * commuteFactor * 52;
    if (formValues.carpool) {
      commuteCO2 *= 0.6; // remove 40%
    }
    const flightsCO2 = (formValues.domesticFlights * 250) + (formValues.intlFlights * 1100);
    const totalTransport = commuteCO2 + flightsCO2;

    // B - Energy
    const powerCO2 = formValues.monthlyKwh * formValues.solarFactor * 0.82 * 12;
    const lpgCO2 = formValues.lpgCyli * 29.5 * 12;
    const totalEnergy = (powerCO2 / formValues.occupants) + lpgCO2;

    // C - Diet
    const wasteFactorNum = parseFloat(formValues.wasteFactor) || 1.0;
    const localMult = formValues.localDisc ? 0.9 : 1.0;
    const compostMult = formValues.compostDisc ? 0.95 : 1.0;
    const totalFood = (formValues.dietFactor * 12 * wasteFactorNum) * localMult * compostMult;

    // D - Shopping / Lifestyle
    const shoppingBaseCO2 = (parseFloat(formValues.shoppingFactor) || 10) * 12;
    const onlineCO2 = formValues.onlineOrders * 2.5 * 12;
    const clothingCO2 = formValues.clothingItems * 5 * 12;
    const streamingCO2 = (parseInt(formValues.digitalMultiplier) || 1) * 12;
    const totalLifestyle = shoppingBaseCO2 + onlineCO2 + clothingCO2 + streamingCO2;

    const netResultTotal = totalTransport + totalEnergy + totalFood + totalLifestyle;

    setOutputs({
      transport: totalTransport,
      energy: totalEnergy,
      food: totalFood,
      lifestyle: totalLifestyle,
      total: netResultTotal,
    });
  }, [formValues]);

  const handleReset = () => {
    setFormValues({
      vehicle: 'walk',
      dailyKm: 0,
      wfhDays: 0,
      domesticFlights: 0,
      intlFlights: 0,
      carpool: false,
      monthlyKwh: 0,
      solarFactor: 1.0,
      lpgCyli: 0,
      occupants: 1,
      dietFactor: 142,
      wasteFactor: '1.0',
      localDisc: false,
      compostDisc: false,
      shoppingFactor: '10',
      onlineOrders: 0,
      clothingItems: 0,
      digitalMultiplier: '1',
    });
    showToast('Carbon calculator values reset successfully!', 'success');
  };

  const handleSaveResult = (e: React.FormEvent) => {
    e.preventDefault();
    const payload: CalculatorState = {
      transport: outputs.transport,
      energy: outputs.energy,
      food: outputs.food,
      lifestyle: outputs.lifestyle,
      total: outputs.total,
      tonnes: outputs.total / 1000,
      inputs: { ...formValues },
    };
    onSave(payload);
    showToast('Calculator diagnostic profile successfully saved locally!', 'success');
  };

  return (
    <form onSubmit={handleSaveResult} className="tab-content space-y-6">
      {/* Dynamic Gauge Header */}
      <StickyGauge outputs={outputs} />

      <div className="space-y-4">
        {/* Section A -> Transport */}
        <TransportSection
          inputs={formValues}
          onChange={handleFieldChange}
          isOpen={openSections.transport}
          onToggle={() => toggleSection('transport')}
        />

        {/* Section B -> Energy */}
        <EnergySection
          inputs={formValues}
          onChange={handleFieldChange}
          isOpen={openSections.energy}
          onToggle={() => toggleSection('energy')}
        />

        {/* Section C -> Diet */}
        <DietSection
          inputs={formValues}
          onChange={handleFieldChange}
          isOpen={openSections.diet}
          onToggle={() => toggleSection('diet')}
        />

        {/* Section D -> Lifestyle */}
        <LifestyleSection
          inputs={formValues}
          onChange={handleFieldChange}
          isOpen={openSections.lifestyle}
          onToggle={() => toggleSection('lifestyle')}
        />
      </div>

      <div className="flex flex-col sm:flex-row gap-3 pt-3">
        <button
          type="button"
          onClick={handleReset}
          className="px-6 py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl flex items-center justify-center gap-2 cursor-pointer outline-none transition-all"
          aria-label="Reset forms"
        >
          <RotateCcw className="w-5 h-5" /> Reset Profiles
        </button>

        <button
          type="submit"
          className="btn-primary flex-1 py-3 px-6 rounded-xl font-bold flex items-center justify-center gap-2 cursor-pointer outline-none transition-all"
          aria-label="Save profile diagnostics"
        >
          <Check className="w-5 h-5" /> Save Diagnostic Profiles
        </button>
      </div>
    </form>
  );
};
export default CalculatorTab;
