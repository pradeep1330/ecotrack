import React from 'react';
import * as Icons from 'lucide-react';
import { BADGES } from '../../../types';

interface BadgesGridProps {
  earnedBadges: string[];
}

export const BadgesGrid: React.FC<BadgesGridProps> = ({ earnedBadges }) => {
  return (
    <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-4" id="badges-grid">
      {BADGES.map((b) => {
        const isEarned = earnedBadges.includes(b.key);
        
        // Map icon strings dynamically! Map some standard equivalents if exact one isn't in lucide-react
        let iconName = b.icon;
        if (iconName === 'Seedling') iconName = 'Sprout';
        if (iconName === 'Bolt') iconName = 'Zap';

        const IconComponent = (Icons as any)[iconName] || Icons.Award;

        return (
          <div
            key={b.key}
            className={`p-4 rounded-xl flex flex-col items-center text-center justify-center border transition-all ${
              isEarned
                ? `bg-gradient-to-b ${b.col} text-navy-950 border-white/20 shadow-lg scale-102 font-bold`
                : 'bg-white/5 border-[#152e4b] opacity-40 grayscale text-slate-400'
            }`}
          >
            <IconComponent className="w-9 h-9 mb-2 animate-pulse-slow" />
            <span className="text-[11px] font-bold block font-sans">{b.label}</span>
            <span className="text-[8px] leading-tight block mt-1 tracking-tight">{b.hint}</span>
          </div>
        );
      })}
    </div>
  );
};
export default BadgesGrid;
