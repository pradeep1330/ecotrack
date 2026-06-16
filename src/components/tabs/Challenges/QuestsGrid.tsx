import React, { useState } from 'react';
import { CHALLENGE_DATA, ChallengeItem, ChallengesMap } from '../../../types';
import { CheckCircle2 } from 'lucide-react';

interface QuestsGridProps {
  challenges: ChallengesMap;
  onUpdateProgress: (id: string, value: number, maxVal: number, points: number) => void;
}

export const QuestsGrid: React.FC<QuestsGridProps> = ({ challenges, onUpdateProgress }) => {
  // We keep a local state of inputs for currently editing quest values
  const [localInputs, setLocalInputs] = useState<{ [id: string]: number }>(() => {
    const initial: { [id: string]: number } = {};
    CHALLENGE_DATA.forEach((q) => {
      initial[q.id] = challenges[q.id]?.val || 0;
    });
    return initial;
  });

  const handleInputChange = (id: string, value: number, maxVal: number) => {
    const validated = Math.min(maxVal, Math.max(0, value));
    setLocalInputs((prev) => ({
      ...prev,
      [id]: validated,
    }));
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4" id="challenges-grid">
      {CHALLENGE_DATA.map((q) => {
        const userStatus = challenges[q.id] || { val: 0, state: 'Not Started' };
        const isCompleted = userStatus.state === 'Completed';
        const progressPercent = Math.min(100, Math.round((userStatus.val / q.maxVal) * 100));

        return (
          <div
            key={q.id}
            className={`glass-card p-5 space-y-4 relative flex flex-col justify-between transition-all ${
              isCompleted ? 'border-emerald-500/50 bg-[#00D68F]/5' : ''
            }`}
          >
            <div className="space-y-2">
              <div className="flex justify-between items-start">
                <span className="text-4xl block">{q.emoji}</span>
                <span
                  className={`text-[10px] font-bold uppercase font-mono px-2.5 py-0.5 rounded-full border ${
                    q.diff === 'Hard'
                      ? 'bg-red-400/15 border-red-500/30 text-red-300'
                      : q.diff === 'Medium'
                      ? 'bg-yellow-400/15 border-yellow-500/30 text-yellow-300'
                      : 'bg-green-400/15 border-emerald-500/30 text-emerald-300'
                  }`}
                >
                  {q.diff}
                </span>
              </div>
              <h4 className="syne-font font-bold text-sm text-[#E8F4F8]">{q.title}</h4>
              <p className="text-[11px] text-slate-400 leading-normal">{q.desc}</p>
            </div>

            <div className="space-y-3 pt-2">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-emerald-400 font-bold">💚 Saves {q.cost} kg CO2</span>
                <span className="text-amber-400 font-bold">+{q.pts} Points</span>
              </div>

              <div className="space-y-1">
                <div className="flex justify-between text-[10px] text-slate-400 font-mono">
                  <span>Completed: {userStatus.val} / {q.maxVal}</span>
                  <span>{progressPercent}%</span>
                </div>
                <div className="w-full h-1.5 bg-slate-800 rounded-full overflow-hidden">
                  <div
                    className="h-full bg-emerald-400 transition-all duration-300"
                    style={{ width: `${progressPercent}%` }}
                  ></div>
                </div>
              </div>

              {/* Controls inside Card */}
              {isCompleted ? (
                <div className="p-2 border border-emerald-400/30 rounded-lg text-emerald-300 text-center text-xs font-bold font-sans flex items-center justify-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4 text-emerald-400" /> Quest Complete ✓
                </div>
              ) : (
                <div className="flex items-center gap-2 pt-1.5">
                  <span className="text-xs text-slate-400">Add status:</span>
                  <input
                    type="number"
                    id={`inp-q-${q.id}`}
                    value={localInputs[q.id] ?? 0}
                    min="0"
                    max={q.maxVal}
                    onChange={(e) =>
                      handleInputChange(q.id, parseFloat(e.target.value) || 0, q.maxVal)
                    }
                    className="w-16 bg-[#07101e] border border-[#152e4b] p-1.5 rounded text-center text-xs ml-auto font-mono text-white outline-none focus:border-[#00D68F]"
                  />
                  <button
                    type="button"
                    onClick={() =>
                      onUpdateProgress(q.id, localInputs[q.id] || 0, q.maxVal, q.pts)
                    }
                    className="px-4 py-2 bg-emerald-400 text-navy-950 rounded font-bold text-xs hover:bg-[#00b87a] cursor-pointer outline-none transition-all"
                  >
                    Update
                  </button>
                </div>
              )}
            </div>
          </div>
        );
      })}
    </div>
  );
};
export default QuestsGrid;
