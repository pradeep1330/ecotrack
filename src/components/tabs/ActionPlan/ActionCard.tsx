import React from 'react';
import * as Icons from 'lucide-react';
import { ActionItem } from '../../../types';

interface ActionCardProps {
  action: ActionItem;
  isCompleted: boolean;
  onToggle: (id: number) => void;
}

export const ActionCard: React.FC<ActionCardProps> = ({ action, isCompleted, onToggle }) => {
  // Select standard icons dynamically!
  const IconComponent = (Icons as any)[action.icon] || Icons.Activity;

  return (
    <div
      className={`glass-card p-5 flex flex-col justify-between transition-all select-none ${
        isCompleted ? 'border-emerald-500/50 bg-[#00D68F]/5' : ''
      }`}
    >
      <div>
        <div className="flex items-center justify-between">
          <span
            className={`w-10 h-10 rounded-full flex items-center justify-center border transition-colors ${
              isCompleted ? 'bg-emerald-500/20 border-emerald-500/30' : 'bg-white/5 border-white/10'
            }`}
          >
            <IconComponent className={`w-5 h-5 ${isCompleted ? 'text-emerald-400' : 'text-slate-300'}`} />
          </span>
          <span className="text-[10px] font-mono tracking-wider font-bold uppercase bg-white/5 border border-white/10 px-2.5 py-1 rounded-full text-slate-400">
            {action.cat}
          </span>
        </div>
        <h4 className="syne-font font-bold text-sm mt-4 text-[#E8F4F8]">{action.title}</h4>
        <p className="text-[11px] text-slate-400 mt-2 leading-relaxed">{action.desc}</p>
      </div>

      <div className="mt-4 pt-3 border-t border-[#152e4b] space-y-3">
        <div className="flex justify-between items-center text-[10px]">
          <span className="font-bold text-[#00D68F] bg-[#00D68F]/10 px-2 py-0.5 rounded-full border border-emerald-500/20">
            Saves ~{action.impact} kg/mo
          </span>
          <span className="text-slate-400">{action.duration}</span>
        </div>
        
        <button
          type="button"
          onClick={() => onToggle(action.id)}
          className={`w-full py-2 rounded-lg text-xs font-bold transition-all flex items-center justify-center gap-1.5 cursor-pointer outline-none ${
            isCompleted
              ? 'bg-[#00D68F] text-navy-950 hover:bg-[#00b87a]'
              : 'bg-white/5 text-[#E8F4F8] border border-white/10 hover:bg-white/10'
          }`}
          aria-label="Toggle action"
        >
          {isCompleted ? (
            <>
              <Icons.CheckCircle2 className="w-4 h-4" /> Commited ✓
            </>
          ) : (
            'Commence Action'
          )}
        </button>
      </div>
    </div>
  );
};
export default ActionCard;
