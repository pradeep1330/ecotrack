import React, { useState } from 'react';
import { ActionCard } from './ActionCard';
import { ACTION_DATA, ActionItem } from '../../../types';
import { Send, CheckSquare, Leaf } from 'lucide-react';

interface ActionPlanTabProps {
  completedActions: number[];
  onToggleAction: (id: number) => void;
  showToast: (message: string, type: 'success' | 'error') => void;
}

export const ActionPlanTab: React.FC<ActionPlanTabProps> = ({
  completedActions,
  onToggleAction,
  showToast,
}) => {
  const [activeFilter, setActiveFilter] = useState<'all' | 'transport' | 'energy' | 'food' | 'shopping'>('all');

  // Calculate potential savings
  const totalSaved = completedActions.reduce((accum, actionId) => {
    const found = ACTION_DATA.find((a) => a.id === actionId);
    return accum + (found ? found.impact : 0);
  }, 0);

  const filteredActions = ACTION_DATA.filter(
    (action) => activeFilter === 'all' || action.cat === activeFilter
  );

  const handleShareCommitments = () => {
    let msg = "🌍 I am reducing my carbon footprint with EcoTrack! Commend savings: ";
    const titles = completedActions
      .map((id) => ACTION_DATA.find((a) => a.id === id)?.title)
      .filter(Boolean);

    if (titles.length > 0) {
      msg += `${titles.join(', ')} (Total potential savings: ${totalSaved} kg CO2/month)`;
    } else {
      msg += "Starting carbon audits today!";
    }

    if (navigator.clipboard) {
      navigator.clipboard
        .writeText(msg)
        .then(() => {
          showToast('Footprint offset commitments copied to clipboard! Share anywhere.', 'success');
        })
        .catch(() => {
          showToast('Clipboard write errored.', 'error');
        });
    } else {
      showToast('Clipboard API not available in iframe.', 'error');
    }
  };

  const categories: { key: 'all' | 'transport' | 'energy' | 'food' | 'shopping'; label: string }[] = [
    { key: 'all', label: 'All Recs' },
    { key: 'transport', label: 'Commuting' },
    { key: 'energy', label: 'Home Energy' },
    { key: 'food', label: 'Dietary Hub' },
    { key: 'shopping', label: 'Lifestyle' },
  ];

  return (
    <div className="tab-content space-y-6">
      {/* Header section */}
      <div className="glass-card p-6 flex flex-col md:flex-row items-center justify-between gap-4 border-[#00D68F]/20">
        <div className="space-y-1 text-center md:text-left">
          <h2 className="syne-font text-2xl font-bold flex items-center justify-center md:justify-start gap-2.5">
            <Leaf className="w-5 h-5 text-emerald-400" /> Action & Commitment Plan
          </h2>
          <p className="text-xs text-[#8BA3BC]">Select personalized lifestyle shifts to reduce carbon outputs</p>
        </div>
        <div className="flex gap-3">
          <span
            id="actions-saving-badge"
            className="bg-emerald-500/10 border border-emerald-500/20 text-emerald-300 font-bold px-4 py-2 rounded-xl text-xs flex items-center gap-1.5"
          >
            💚 Saving Potential: {totalSaved} kg CO2 / month
          </span>

          <button
            type="button"
            onClick={handleShareCommitments}
            className="bg-white/5 hover:bg-white/10 text-white border border-white/10 px-4 py-2 rounded-xl text-xs font-bold flex items-center justify-center gap-2 cursor-pointer outline-none transition-all"
            aria-label="Share achievements"
          >
            <Send className="w-4 h-4 text-emerald-400" /> Share Commitments
          </button>
        </div>
      </div>

      {/* Filters & Content grid split */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
        {/* Left Side: Category Filters & Completed Checklists */}
        <div className="space-y-4 lg:col-span-1">
          <div className="glass-card p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400">Categories</h4>
            <div className="flex flex-row lg:flex-col gap-2 overflow-x-auto pb-2 lg:pb-0 font-semibold text-xs" id="actions-filters">
              {categories.map((cat) => {
                const isActive = activeFilter === cat.key;
                return (
                  <button
                    key={cat.key}
                    type="button"
                    onClick={() => setActiveFilter(cat.key)}
                    className={`px-4 py-2.5 rounded-lg border text-left whitespace-nowrap cursor-pointer transition-all ${
                      isActive
                        ? 'border-[#00D68F] text-[#00D68F] bg-[#00D68F]/5 font-bold'
                        : 'border-[#152e4b] bg-white/5 text-slate-400 hover:border-[#00D68F]/30 hover:text-white'
                    }`}
                  >
                    {cat.label}
                  </button>
                );
              })}
            </div>
          </div>

          <div className="glass-card p-4 space-y-3">
            <h4 className="text-xs font-bold uppercase tracking-wider text-slate-400 flex items-center gap-1.5">
              <CheckSquare className="w-4 h-4 text-emerald-400" /> Active Commitments ({completedActions.length})
            </h4>
            <ul className="divide-y divide-[#152e4b] max-h-56 overflow-y-auto pr-1 flex flex-col">
              {completedActions.map((id) => {
                const found = ACTION_DATA.find((a) => a.id === id);
                if (!found) return null;
                return (
                  <li key={id} className="py-2.5 flex justify-between items-center text-xs">
                    <span className="font-semibold text-slate-300 truncate max-w-[150px]" title={found.title}>
                      ✓ {found.title}
                    </span>
                    <span className="font-mono text-emerald-400 font-bold font-mono text-xs whitespace-nowrap">
                      -{found.impact} kg/mo
                    </span>
                  </li>
                );
              })}
              {completedActions.length === 0 && (
                <p className="text-left text-slate-500 text-xs py-4 pr-1">
                  No active savings marked completed. Click "Commence Action" on recommend cards!
                </p>
              )}
            </ul>
          </div>
        </div>

        {/* Right Side: recommendations cards grid */}
        <div className="lg:col-span-3 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4" id="actions-grid">
          {filteredActions.map((act) => (
            <ActionCard
              key={act.id}
              action={act}
              isCompleted={completedActions.includes(act.id)}
              onToggle={onToggleAction}
            />
          ))}
        </div>
      </div>
    </div>
  );
};
export default ActionPlanTab;
