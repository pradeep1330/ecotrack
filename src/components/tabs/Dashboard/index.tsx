import React from 'react';
import { EmissionsHero } from './EmissionsHero';
import { ComparisonCards } from './ComparisonCards';
import { DonutChart } from './DonutChart';
import { TrendChart } from './TrendChart';
import { LogEntry, CalculatorState } from '../../../types';

interface DashboardTabProps {
  logs: LogEntry[];
  calculatorData: CalculatorState;
}

export const DashboardTab: React.FC<DashboardTabProps> = ({ logs, calculatorData }) => {
  // Read current metrics: use latest log entry or fallback to saved calculator state
  let rawTonnes = 0;
  let breakdown = { transport: 0, energy: 0, food: 0, lifestyle: 0 };

  if (logs.length > 0) {
    const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    const latest = sorted[sorted.length - 1];
    breakdown = {
      transport: latest.tr * 12,
      energy: latest.en * 12,
      food: latest.fd * 12,
      lifestyle: latest.lf * 12
    };
    rawTonnes = (latest.total * 12) / 1000;
  } else if (calculatorData && calculatorData.total) {
    breakdown = {
      transport: calculatorData.transport,
      energy: calculatorData.energy,
      food: calculatorData.food,
      lifestyle: calculatorData.lifestyle
    };
    rawTonnes = calculatorData.tonnes;
  } else {
    // Elegant system fallback values
    rawTonnes = 4.2;
    breakdown = {
      transport: 1500,
      energy: 1200,
      food: 1000,
      lifestyle: 500
    };
  }

  return (
    <div className="tab-content space-y-6">
      {/* Hero Header component */}
      <EmissionsHero tonnes={rawTonnes} />

      {/* Numerical Comparison cards */}
      <ComparisonCards tonnes={rawTonnes} />

      {/* Multi-graphic statistical chart grid */}
      <div className="grid grid-cols-1 lg:grid-cols-5 gap-6">
        <DonutChart breakdown={breakdown} />
        <TrendChart logs={logs} fallbackTonnes={rawTonnes} />
      </div>
    </div>
  );
};
export default DashboardTab;
