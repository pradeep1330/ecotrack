import React, { useEffect, useState } from 'react';

interface LoadingScreenProps {
  isLoading: boolean;
}

export const LoadingScreen: React.FC<LoadingScreenProps> = ({ isLoading }) => {
  const [visible, setVisible] = useState(true);

  useEffect(() => {
    if (!isLoading) {
      const timer = setTimeout(() => {
        setVisible(false);
      }, 500); // match transition durations
      return () => clearTimeout(timer);
    }
  }, [isLoading]);

  if (!visible) return null;

  return (
    <div
      id="loading-screen"
      className={`fixed inset-0 bg-[#0A1628] z-50 flex flex-col items-center justify-center space-y-4 transition-opacity duration-300 ${
        isLoading ? 'opacity-100' : 'opacity-0 pointer-events-none'
      }`}
    >
      <div className="w-16 h-16 border-4 border-dashed border-[#00D68F] border-t-transparent rounded-full animate-spin"></div>
      <div className="flex items-center gap-2">
        <span className="text-2xl">🌍</span>
        <h1 className="syne-font text-2xl font-extrabold text-[#00D68F] tracking-wide">EcoTrack</h1>
      </div>
      <p className="text-xs text-slate-400 animate-pulse">Loading your carbon data...</p>
    </div>
  );
};
