import React from 'react';
import { LogEntry } from '../../../types';
import { Trash2, ArrowDown, ArrowUp } from 'lucide-react';

interface TrackerTableProps {
  logs: LogEntry[];
  onDeleteLog: (date: string) => void;
}

export const TrackerTable: React.FC<TrackerTableProps> = ({ logs, onDeleteLog }) => {
  // Sort logs newest first
  const sortedLogs = [...logs].sort((a, b) => b.date.localeCompare(a.date));

  return (
    <div className="glass-card p-0 overflow-hidden border-[#152e4b]">
      <div className="p-4 border-b border-[#152e4b] flex items-center justify-between">
        <h4 className="syne-font font-bold text-sm">Emissions Audit History</h4>
        <span className="text-[10px] font-mono text-slate-400">Total Entries: {logs.length}</span>
      </div>

      <div className="overflow-x-auto">
        <table className="w-full text-left border-collapse">
          <thead>
            <tr className="bg-white/5 border-b border-[#152e4b] text-[10px] tracking-wider uppercase text-slate-400 font-mono">
              <th className="p-3 font-semibold">Period</th>
              <th className="p-3 text-right font-semibold">Net Carbon Load</th>
              <th className="p-3 text-right font-semibold">✈️ Transport</th>
              <th className="p-3 text-right font-semibold">⚡ Energy</th>
              <th className="p-3 text-right font-semibold">🥗 Diet</th>
              <th className="p-3 text-right font-semibold">🛍️ Shopping</th>
              <th className="p-3 text-center font-semibold">Variance</th>
              <th className="p-3 font-semibold">Notes Diary</th>
              <th className="p-3 text-center font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-[#152e4b] text-xs">
            {sortedLogs.map((log, index) => {
              // Calculate deviation comparing with the next chronologically (which is subsequent in sorted newest first)
              let deviationHtml = <span className="text-slate-400">-</span>;
              const olderLog = sortedLogs[index + 1];

              if (olderLog) {
                const diff = log.total - olderLog.total;
                const pct = Math.round((diff / olderLog.total) * 100);
                if (diff < 0) {
                  deviationHtml = (
                    <span className="text-emerald-400 text-[10px] font-bold flex items-center justify-center gap-0.5">
                      <ArrowDown className="w-3 h-3" /> {Math.abs(pct)}% less
                    </span>
                  );
                } else if (diff > 0) {
                  deviationHtml = (
                    <span className="text-rose-500 text-[10px] font-bold flex items-center justify-center gap-0.5">
                      <ArrowUp className="w-3 h-3" /> {pct}% more
                    </span>
                  );
                } else {
                  deviationHtml = <span className="text-slate-400 text-[10px]">-</span>;
                }
              }

              return (
                <tr key={log.date} className="hover:bg-white/5 transition-colors">
                  <td className="p-3 font-bold text-[#E8F4F8]">{log.date}</td>
                  <td className="p-3 text-right font-bold text-[#FFD93D]">{Math.round(log.total).toLocaleString()} kg</td>
                  <td className="p-3 text-right text-blue-300">{Math.round(log.tr).toLocaleString()} kg</td>
                  <td className="p-3 text-right text-yellow-300">{Math.round(log.en).toLocaleString()} kg</td>
                  <td className="p-3 text-right text-emerald-400">{Math.round(log.fd).toLocaleString()} kg</td>
                  <td className="p-3 text-right text-rose-300">{Math.round(log.lf).toLocaleString()} kg</td>
                  <td className="p-3 text-center">{deviationHtml}</td>
                  <td className="p-3 text-slate-400 italic max-w-xs truncate" title={log.note}>
                    {log.note || '-'}
                  </td>
                  <td className="p-3 text-center">
                    <button
                      type="button"
                      onClick={() => onDeleteLog(log.date)}
                      className="text-rose-400 hover:text-red-600 outline-none cursor-pointer p-1"
                      aria-label="Delete entry"
                    >
                      <Trash2 className="w-4 h-4" />
                    </button>
                  </td>
                </tr>
              );
            })}

            {logs.length === 0 && (
              <tr>
                <td colSpan={9} className="text-center text-slate-500 py-8 italic">
                  No carbon audit logs registered yet. Pre-fill and submit the form above to initialize tracking.
                </td>
              </tr>
            )}
          </tbody>
        </table>
      </div>
    </div>
  );
};
export default TrackerTable;
