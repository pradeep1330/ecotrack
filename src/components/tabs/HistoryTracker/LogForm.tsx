import React, { useState, useEffect } from 'react';
import { LogEntry, CalculatorState } from '../../../types';
import { Calendar, Plus } from 'lucide-react';

interface LogFormProps {
  onSaveLog: (entry: LogEntry) => void;
  calculatorData: CalculatorState;
}

export const LogForm: React.FC<LogFormProps> = ({ onSaveLog, calculatorData }) => {
  const [date, setDate] = useState('');
  const [tr, setTr] = useState(0);
  const [en, setEn] = useState(0);
  const [fd, setFd] = useState(0);
  const [lf, setLf] = useState(0);
  const [note, setNote] = useState('');

  // Set default current month YYYY-MM
  useEffect(() => {
    const today = new Date();
    const monthStr = today.toISOString().substring(0, 7);
    setDate(monthStr);

    // Pre-fill fields safely with monthly values derived from calculator if available!
    if (calculatorData && calculatorData.total) {
      setTr(Math.round(calculatorData.transport / 12));
      setEn(Math.round(calculatorData.energy / 12));
      setFd(Math.round(calculatorData.food / 12));
      setLf(Math.round(calculatorData.lifestyle / 12));
    }
  }, [calculatorData]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!date) return;

    const total = tr + en + fd + lf;
    onSaveLog({
      date,
      tr,
      en,
      fd,
      lf,
      total,
      note,
    });
    setNote('');
  };

  return (
    <form onSubmit={handleSubmit} className="glass-card p-5 space-y-4">
      <h3 className="syne-font text-lg font-bold flex items-center gap-2">
        <Calendar className="w-5 h-5 text-emerald-400" /> Log Diagnostic Audit
      </h3>
      <p className="text-xs text-slate-400">Record a monthly footprint snapshot (in kg CO2) to append to history</p>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-3">
        {/* Date Month */}
        <div className="space-y-1">
          <label htmlFor="log-month" className="text-[10px] font-bold uppercase text-slate-300">Period Month</label>
          <input
            type="month"
            id="log-month"
            value={date}
            onChange={(e) => setDate(e.target.value)}
            required
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs font-semibold text-white focus:border-[#00D68F] outline-none"
          />
        </div>

        {/* Transport */}
        <div className="space-y-1">
          <label htmlFor="log-tr" className="text-[10px] font-bold uppercase text-slate-300">✈️ Transport (kg)</label>
          <input
            type="number"
            id="log-tr"
            value={tr || ''}
            min="0"
            max="10000"
            onChange={(e) => setTr(Math.max(0, parseFloat(e.target.value) || 0))}
            required
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs font-mono text-white focus:border-[#00D68F] outline-none"
          />
        </div>

        {/* Energy */}
        <div className="space-y-1">
          <label htmlFor="log-en" className="text-[10px] font-bold uppercase text-slate-300">⚡ Home Energy (kg)</label>
          <input
            type="number"
            id="log-en"
            value={en || ''}
            min="0"
            max="10000"
            onChange={(e) => setEn(Math.max(0, parseFloat(e.target.value) || 0))}
            required
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs font-mono text-white focus:border-[#00D68F] outline-none"
          />
        </div>

        {/* Diet */}
        <div className="space-y-1">
          <label htmlFor="log-fd" className="text-[10px] font-bold uppercase text-slate-300">🍱 Food/Diet (kg)</label>
          <input
            type="number"
            id="log-fd"
            value={fd || ''}
            min="0"
            max="10000"
            onChange={(e) => setFd(Math.max(0, parseFloat(e.target.value) || 0))}
            required
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs font-mono text-white focus:border-[#00D68F] outline-none"
          />
        </div>

        {/* Shopping */}
        <div className="space-y-1">
          <label htmlFor="log-lf" className="text-[10px] font-bold uppercase text-slate-300">🛍️ Shopping (kg)</label>
          <input
            type="number"
            id="log-lf"
            value={lf || ''}
            min="0"
            max="10000"
            onChange={(e) => setLf(Math.max(0, parseFloat(e.target.value) || 0))}
            required
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs font-mono text-white focus:border-[#00D68F] outline-none"
          />
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-4 gap-3">
        {/* Notes */}
        <div className="space-y-1 sm:col-span-3">
          <label htmlFor="log-note" className="text-[10px] font-bold uppercase text-slate-300">Footprint Dairy Notes</label>
          <input
            type="text"
            id="log-note"
            value={note}
            onChange={(e) => setNote(e.target.value)}
            placeholder="e.g., Traveled less, bought a bicycle, switched to plant-based days..."
            className="w-full bg-[#0A1628] border border-[#152e4b] p-2.5 rounded-lg text-xs text-white focus:border-[#00D68F] outline-none"
          />
        </div>

        <button
          type="submit"
          className="btn-primary py-2.5 rounded-xl font-bold flex items-center justify-center gap-1.5 cursor-pointer outline-none transition-all sm:self-end mt-4 sm:mt-0"
          aria-label="Submit log"
        >
          <Plus className="w-4 h-4" /> Audit Footprint Log
        </button>
      </div>
    </form>
  );
};
export default LogForm;
