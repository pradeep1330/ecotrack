import React, { useEffect } from 'react';
import confetti from 'canvas-confetti';
import { CheckCircle2 } from 'lucide-react';

export interface MilestoneDetails {
  title: string;
  description: string;
  points: number;
}

interface MilestoneModalProps {
  milestone: MilestoneDetails | null;
  onClose: () => void;
}

export const MilestoneModal: React.FC<MilestoneModalProps> = ({ milestone, onClose }) => {
  useEffect(() => {
    if (milestone) {
      // Fire confetti celebrate blast!
      confetti({
        particleCount: 150,
        spread: 80,
        origin: { y: 0.6 },
        colors: ['#00D68F', '#4FACFE', '#FFD93D']
      });
    }
  }, [milestone]);

  if (!milestone) return null;

  return (
    <div
      id="milestone-modal"
      className="fixed inset-0 bg-black/90 backdrop-blur-md z-50 flex items-center justify-center p-4"
      aria-modal="true"
      role="dialog"
    >
      <div className="glass-card max-w-sm w-full text-center border-yellow-400/50 p-6 space-y-4 animate-slideup">
        <div className="text-6xl animate-bounce">🏆</div>
        <h3 className="syne-font text-2xl font-extrabold text-[#FFD93D]">{milestone.title}</h3>
        <p className="text-sm text-slate-300 leading-relaxed">{milestone.description}</p>
        <div className="inline-block p-2 px-4 rounded-full bg-yellow-500/10 text-yellow-300 font-bold border border-yellow-500/20 text-center text-xs">
          +{milestone.points} Points Awarded
        </div>
        <button
          onClick={onClose}
          className="btn-primary w-full py-2.5 rounded-xl font-bold mt-2 flex items-center justify-center gap-2 cursor-pointer"
          aria-label="Awesome button"
        >
          Awesome! <CheckCircle2 className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
};
