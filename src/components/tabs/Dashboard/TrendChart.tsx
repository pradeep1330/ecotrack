import React, { useEffect, useRef } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip } from 'chart.js';
import { LogEntry } from '../../../types';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Tooltip);

interface TrendChartProps {
  logs: LogEntry[];
  fallbackTonnes: number;
}

export const TrendChart: React.FC<TrendChartProps> = ({ logs, fallbackTonnes }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Map chronologically
    const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    
    const labels = sortedLogs.length > 0 
      ? sortedLogs.map(l => l.date) 
      : ['Baseline'];
      
    const data = sortedLogs.length > 0 
      ? sortedLogs.map(l => (l.total * 12) / 1000) 
      : [fallbackTonnes];

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: {
        labels: labels,
        datasets: [{
          label: 'Tonnes/yr',
          data: data,
          borderColor: '#00D68F',
          backgroundColor: 'rgba(0, 214, 143, 0.05)',
          fill: true,
          tension: 0.4,
          borderWidth: 2,
          pointRadius: 4,
          pointBackgroundColor: '#0A1628',
          pointBorderColor: '#00D68F',
          pointBorderWidth: 2
        }]
      },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: { display: false },
          tooltip: {
            callbacks: {
              label: (item) => ` ${item.parsed.y.toFixed(2)} t CO2e / year`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#8BA3BC', font: { size: 10 } }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#8BA3BC', font: { size: 10 } }
          }
        }
      }
    });

    return () => {
      if (chartInstanceRef.current) {
        chartInstanceRef.current.destroy();
        chartInstanceRef.current = null;
      }
    };
  }, [logs, fallbackTonnes]);

  return (
    <div className="glass-card lg:col-span-3 flex flex-col justify-between">
      <div className="flex items-center justify-between mb-2">
        <div>
          <h3 className="syne-font text-lg font-bold">Carbon Trend Line</h3>
          <p className="text-xs text-[#8BA3BC]">Annualized trend over consecutive cycles</p>
        </div>
        <span className="text-xs bg-[#00D68F]/10 border border-[#00D68F]/20 text-[#00D68F] px-2.5 py-1 rounded font-mono font-bold">
          Steady Reduction
        </span>
      </div>
      <div className="w-full flex-1 min-h-[220px]">
        <canvas ref={canvasRef} aria-label="Historical carbon emission charts" role="img"></canvas>
      </div>
    </div>
  );
};
