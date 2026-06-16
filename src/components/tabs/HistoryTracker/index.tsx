import React from 'react';
import { LogForm } from './LogForm';
import { TrackerTable } from './TrackerTable';
import { TrackerChart } from './TrackerChart';
import { LogEntry, CalculatorState } from '../../../types';
import { Database, Download, FileSpreadsheet, TrendingDown, Award } from 'lucide-react';

interface HistoryTrackerTabProps {
  logs: LogEntry[];
  calculatorData: CalculatorState;
  onSaveLog: (entry: LogEntry) => void;
  onDeleteLog: (date: string) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const HistoryTrackerTab: React.FC<HistoryTrackerTabProps> = ({
  logs,
  calculatorData,
  onSaveLog,
  onDeleteLog,
  showToast,
}) => {
  // Stat calculations
  const totalCount = logs.length;
  const sumAll = logs.reduce((acc, current) => acc + current.total, 0);
  const avgRate = totalCount > 0 ? Math.round(sumAll / totalCount) : 0;
  
  const bestRate = logs.length > 0 
    ? Math.round(Math.min(...logs.map(l => l.total))) 
    : 0;

  let baselineReduction = 0;
  if (totalCount > 1) {
    const chronSorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    baselineReduction = chronSorted[0].total - chronSorted[chronSorted.length - 1].total;
  }

  const exportCSV = () => {
    if (logs.length === 0) {
      showToast('No logged data periods available to export.', 'error');
      return;
    }

    let csvContent = "data:text/csv;charset=utf-8,";
    csvContent += "Date,Transport_kg,Energy_kg,Diet_kg,Shopping_kg,Total_kg,Diary_Notes\n";

    logs.forEach((l) => {
      const cleanNote = (l.note || '').replace(/"/g, '""');
      csvContent += `${l.date},${l.tr},${l.en},${l.fd},${l.lf},${l.total},"${cleanNote}"\n`;
    });

    const encodedUri = encodeURI(csvContent);
    const link = document.createElement("a");
    link.setAttribute("href", encodedUri);
    link.setAttribute("download", `ecotrack_carbon_records_${new Date().toISOString().substring(0, 10)}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
    showToast('Diagnostic metrics CSV exported successfully!', 'success');
  };

  return (
    <div className="tab-content space-y-6">
      {/* Header bar */}
      <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-4 border-[#00D68F]/20">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="syne-font text-2xl font-bold flex items-center justify-center md:justify-start gap-2.5">
            <Database className="w-5 h-5 text-emerald-400" /> Emissions Audit Tracker
          </h2>
          <p className="text-xs text-[#8BA3BC]">Record SNAP audits and monitor historical environmental footprints</p>
        </div>
        <button
          type="button"
          onClick={exportCSV}
          className="bg-white/5 border border-white/10 hover:bg-white/10 text-white px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer outline-none transition-all"
          aria-label="Export dataset CSV"
        >
          <FileSpreadsheet className="w-4 h-4 text-emerald-400" /> Export CSV Dataset
        </button>
      </div>

      {/* Numeric Stats Grid */}
      <div className="grid grid-cols-2 lg:grid-cols-5 gap-4">
        <div className="glass-card p-4 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Audit Records</span>
          <h3 className="syne-font text-2xl font-bold font-mono text-white">{totalCount}</h3>
          <span className="text-[9px] text-slate-500 block">Logged Snapshots</span>
        </div>
        <div className="glass-card p-4 space-y-1">
          <span className="text-[10px] font-mono text-[#00D68F] uppercase">Net Carbon Load</span>
          <h3 className="syne-font text-2xl font-bold font-mono text-emerald-400">{sumAll.toLocaleString()} kg</h3>
          <span className="text-[9px] text-slate-500 block">Logged Cumulative CO2</span>
        </div>
        <div className="glass-card p-4 space-y-1">
          <span className="text-[10px] font-mono text-slate-400 uppercase">Snapshot Rate</span>
          <h3 className="syne-font text-2xl font-bold font-mono text-white">{avgRate.toLocaleString()} kg</h3>
          <span className="text-[9px] text-slate-500 block">Average snap level</span>
        </div>
        <div className="glass-card p-4 space-y-1">
          <span className="text-[10px] font-mono text-yellow-500 uppercase">Best Snapshot</span>
          <h3 className="syne-font text-2xl font-bold font-mono text-yellow-300">{bestRate.toLocaleString()} kg</h3>
          <span className="text-[9px] text-slate-500 block">Lowest record reached</span>
        </div>
        <div className="glass-card p-4 space-y-1 col-span-2 lg:col-span-1 border-l-4 border-l-[#00D68F] bg-[#00D68F]/5">
          <span className="text-[10px] font-mono text-emerald-400 uppercase flex items-center gap-1">
            <TrendingDown className="w-3.5 h-3.5" /> net Shrinkage
          </span>
          <h3 className="syne-font text-2xl font-bold font-mono text-emerald-300">{Math.max(0, baselineReduction).toLocaleString()} kg</h3>
          <span className="text-[9px] text-slate-500 block">Difference from baseline</span>
        </div>
      </div>

      {/* Form Area */}
      <LogForm onSaveLog={onSaveLog} calculatorData={calculatorData} />

      {/* Graphical Insights Split */}
      <div className="grid grid-cols-1 gap-6">
        <TrackerChart logs={logs} />
        <TrackerTable logs={logs} onDeleteLog={onDeleteLog} />
      </div>
    </div>
  );
};
export default HistoryTrackerTab;
