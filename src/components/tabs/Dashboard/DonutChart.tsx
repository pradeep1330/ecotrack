import React, { useEffect, useRef } from 'react';
import { Chart, DoughnutController, ArcElement, Tooltip, Legend } from 'chart.js';

Chart.register(DoughnutController, ArcElement, Tooltip, Legend);

interface DonutChartProps {
  breakdown: {
    transport: number;
    energy: number;
    food: number;
    lifestyle: number;
  };
}

export const DonutChart: React.FC<DonutChartProps> = ({ breakdown }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    // Destroy existing instance
    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    chartInstanceRef.current = new Chart(ctx, {
      type: 'doughnut',
      data: {
        labels: ['Transport', 'Energy', 'Diet', 'Shopping'],
        datasets: [{
          data: [breakdown.transport, breakdown.energy, breakdown.food, breakdown.lifestyle],
          backgroundColor: ['#4FACFE', '#FFD93D', '#00D68F', '#FF6B6B'],
          borderWidth: 0,
          hoverOffset: 4
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => ` ${item.label}: ${Math.round(item.raw as number)} kg CO2e`
            }
          }
        },
        cutout: '72%'
      }
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [breakdown]);

  return (
    <div className="glass-card lg:col-span-2 flex flex-col items-center">
      <h3 className="syne-font text-lg font-bold mr-auto">Footprint Breakdown</h3>
      <p className="text-xs text-[#8BA3BC] mr-auto mb-4">Relative weight by category in kg/year</p>
      
      <div className="relative w-full max-w-[220px] aspect-square flex items-center justify-center">
        <canvas ref={canvasRef} aria-label="Emissions distribution wheel" role="img"></canvas>
      </div>

      <div className="mt-4 grid grid-cols-2 gap-4 w-full">
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#4FACFE] inline-block"></span>
          <span className="text-xs text-slate-300">Transport: <strong>{Math.round(breakdown.transport).toLocaleString()}</strong> kg</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FFD93D] inline-block"></span>
          <span className="text-xs text-slate-300">Energy: <strong>{Math.round(breakdown.energy).toLocaleString()}</strong> kg</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#00D68F] inline-block"></span>
          <span className="text-xs text-slate-300">Diet: <strong>{Math.round(breakdown.food).toLocaleString()}</strong> kg</span>
        </div>
        <div className="flex items-center gap-2">
          <span className="w-3 h-3 rounded-full bg-[#FF6B6B] inline-block"></span>
          <span className="text-xs text-slate-300">Shopping: <strong>{Math.round(breakdown.lifestyle).toLocaleString()}</strong> kg</span>
        </div>
      </div>
    </div>
  );
};
