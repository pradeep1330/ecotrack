import React from 'react';
import { QuestsGrid } from './QuestsGrid';
import { BadgesGrid } from './BadgesGrid';
import { ChallengesMap } from '../../../types';
import { Trophy, HelpCircle } from 'lucide-react';

interface ChallengesTabProps {
  points: number;
  challenges: ChallengesMap;
  earnedBadges: string[];
  onUpdateChallengeProgress: (id: string, value: number, maxVal: number, points: number) => void;
}

export const ChallengesTab: React.FC<ChallengesTabProps> = ({
  points,
  challenges,
  earnedBadges,
  onUpdateChallengeProgress,
}) => {
  // Compute level thresholds!
  let currentLevel = '🌱 Seedling';
  let ptsToNext = 100;
  let nextLevel = '🌿 Sprout';
  let progressRatio = 0;

  if (points >= 1000) {
    currentLevel = '🌍 Earth Guardian';
    ptsToNext = 0;
    nextLevel = 'MAX LEVEL';
    progressRatio = 100;
  } else if (points >= 600) {
    currentLevel = '🌲 Forest Ranger';
    const range = points - 600;
    ptsToNext = 1000 - points;
    nextLevel = '🌍 Earth Guardian';
    progressRatio = (range / 400) * 100;
  } else if (points >= 300) {
    currentLevel = '🌳 Tree Sentinel';
    const range = points - 300;
    ptsToNext = 600 - points;
    nextLevel = '🌲 Forest Ranger';
    progressRatio = (range / 300) * 100;
  } else if (points >= 100) {
    currentLevel = '🌿 Sprout';
    const range = points - 100;
    ptsToNext = 300 - points;
    nextLevel = '🌳 Tree Sentinel';
    progressRatio = (range / 200) * 100;
  } else {
    currentLevel = '🌱 Seedling';
    ptsToNext = 100 - points;
    nextLevel = '🌿 Sprout';
    progressRatio = (points / 100) * 105; // style scale helper
  }

  return (
    <div className="tab-content space-y-6">
      {/* Top tier status */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="glass-card p-6 md:col-span-2 flex flex-col justify-between border-[#FFD93D]/30 relative overflow-hidden bg-gradient-to-r from-amber-950/10 to-[#0A1628]">
          <div className="flex justify-between items-start">
            <div className="space-y-1">
              <span className="text-[10px] font-mono tracking-wider font-bold uppercase bg-amber-500/10 border border-amber-500/20 px-2.5 py-1 rounded-full text-amber-300">
                Level Status Status
              </span>
              <h3 className="syne-font text-3xl font-extrabold mt-3 text-white flex items-center gap-2">
                Level Tier: <span className="text-amber-300">{currentLevel}</span>
              </h3>
            </div>
            <Trophy className="w-10 h-10 text-[#FFD93D] animate-bounce" />
          </div>

          <div className="space-y-2 mt-6">
            <div className="flex justify-between text-xs text-slate-400 font-mono">
              <span id="challenge-next-pts">
                {ptsToNext > 0 
                  ? `${ptsToNext} more Eco points required to unlock level tier: ${nextLevel}` 
                  : 'Highest level achieved! Earth Sentinel.'
                }
              </span>
              <span>{Math.min(100, Math.round(progressRatio))}%</span>
            </div>
            <div className="w-full h-2 bg-slate-800 rounded-full overflow-hidden">
              <div
                className="h-full bg-gradient-to-r from-amber-400 to-yellow-500 transition-all duration-500"
                style={{ width: `${Math.min(100, progressRatio)}%` }}
              ></div>
            </div>
          </div>
        </div>

        <div className="glass-card p-6 text-center flex flex-col items-center justify-center border-[#00D68F]/30 bg-[#00D68F]/5">
          <div className="w-12 h-12 bg-white/5 border border-white/10 rounded-full flex items-center justify-center mb-3">
            <Trophy className="w-6 h-6 text-[#FFD93D]" />
          </div>
          <span className="text-xs uppercase font-mono tracking-wider font-bold text-[#00D68F]">Ecosystem Wallet Balance</span>
          <h2 className="syne-font text-4xl font-extrabold text-[#E8F4F8] mt-2 font-mono">
            {points.toLocaleString()}
          </h2>
          <span className="text-[10px] text-slate-400 mt-1 block">Active Eco Points</span>
        </div>
      </div>

      {/* Quests section */}
      <QuestsGrid challenges={challenges} onUpdateProgress={onUpdateChallengeProgress} />

      {/* Badges section */}
      <div className="space-y-4">
        <div className="flex items-center gap-2 border-b border-[#152e4b] pb-2">
          <h4 className="syne-font text-lg font-bold">Prestigious Unlocked Badges</h4>
          <span className="text-[10px] font-mono font-bold bg-white/5 border border-white/10 text-slate-400 px-2 py-0.5 rounded">
            Unlocked: {earnedBadges.length}
          </span>
        </div>
        <BadgesGrid earnedBadges={earnedBadges} />
      </div>
    </div>
  );
};
export default ChallengesTab;
