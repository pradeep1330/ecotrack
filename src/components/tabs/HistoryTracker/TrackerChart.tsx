import React, { useEffect, useRef, useState } from 'react';
import { Chart, LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Legend, Tooltip } from 'chart.js';
import { LogEntry } from '../../../types';
import { LineChart, BarChart } from 'lucide-react';

Chart.register(LineController, LineElement, PointElement, LinearScale, CategoryScale, Filler, Legend, Tooltip);

interface TrackerChartProps {
  logs: LogEntry[];
}

export const TrackerChart: React.FC<TrackerChartProps> = ({ logs }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const chartInstanceRef = useRef<Chart | null>(null);
  const [chartMode, setChartMode] = useState<'all' | 'total'>('all');

  useEffect(() => {
    if (!canvasRef.current) return;

    if (chartInstanceRef.current) {
      chartInstanceRef.current.destroy();
    }

    const ctx = canvasRef.current.getContext('2d');
    if (!ctx) return;

    // Chronological order
    const sortedLogs = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    const labels = sortedLogs.map(l => l.date);

    let datasets = [];

    if (chartMode === 'all') {
      datasets = [
        { label: 'Transport', data: sortedLogs.map(l => l.tr), borderColor: '#4FACFE', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3 },
        { label: 'Energy', data: sortedLogs.map(l => l.en), borderColor: '#FFD93D', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3 },
        { label: 'Diet', data: sortedLogs.map(l => l.fd), borderColor: '#00D68F', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3 },
        { label: 'Shopping', data: sortedLogs.map(l => l.lf), borderColor: '#FF6B6B', backgroundColor: 'transparent', borderWidth: 2, tension: 0.3 }
      ];
    } else {
      datasets = [{
        label: 'Total kg CO2 LOAD',
        data: sortedLogs.map(l => l.total),
        borderColor: '#00D68F',
        backgroundColor: 'rgba(0, 214, 143, 0.05)',
        borderWidth: 2.5,
        tension: 0.4,
        fill: true
      }];
    }

    chartInstanceRef.current = new Chart(ctx, {
      type: 'line',
      data: { labels, datasets },
      options: {
        responsive: true,
        maintainAspectRatio: false,
        plugins: {
          legend: {
            display: true,
            position: 'top',
            labels: { color: '#8BA3BC', font: { size: 10 } }
          },
          tooltip: {
            callbacks: {
              label: (item) => ` ${item.dataset.label}: ${Math.round(item.raw as number)} kg CO2e`
            }
          }
        },
        scales: {
          x: {
            grid: { display: false },
            ticks: { color: '#8BA3BC', font: { size: 9 } }
          },
          y: {
            grid: { color: 'rgba(255, 255, 255, 0.05)' },
            ticks: { color: '#8BA3BC', font: { size: 9 } }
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
  }, [logs, chartMode]);

  return (
    <div className="glass-card flex flex-col justify-between">
      <div className="flex items-center justify-between mb-4">
        <div>
          <h4 className="syne-font font-bold text-sm">Historical Insights</h4>
          <p className="text-[11px] text-slate-400">Track categories deviations side-by-side or stacked totals</p>
        </div>
        <div className="flex gap-2 bg-white/5 border border-white/10 p-1 rounded-xl">
          <button
            type="button"
            onClick={() => setChartMode('all')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all ${
              chartMode === 'all'
                ? 'bg-emerald-400 text-navy-950 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
            aria-label="Filter category line charts"
          >
            <LineChart className="w-3.5 h-3.5" /> Details
          </button>
          <button
            type="button"
            onClick={() => setChartMode('total')}
            className={`px-3 py-1.5 rounded-lg text-xs font-semibold flex items-center gap-1 cursor-pointer transition-all ${
              chartMode === 'total'
                ? 'bg-emerald-400 text-navy-950 font-bold'
                : 'text-slate-400 hover:text-white'
            }`}
            aria-label="Filter stacked total line charts"
          >
            <BarChart className="w-3.5 h-3.5" /> Totals Area
          </button>
        </div>
      </div>

      <div className="w-full flex-1 min-h-[220px]">
        {logs.length > 0 ? (
          <canvas ref={canvasRef} aria-label="Historical carbon logging graph analysis" role="img"></canvas>
        ) : (
          <div className="h-[220px] flex items-center justify-center text-xs text-slate-500 italic">
            Insufficient audit metrics logged to plot analytics.
          </div>
        )}
      </div>
    </div>
  );
};
export default TrackerChart;
