import React, { useState } from 'react';
import { X, ArrowRight, Check, Car, Zap, Utensils, ShoppingBag } from 'lucide-react';

interface OnboardingModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const OnboardingModal: React.FC<OnboardingModalProps> = ({ isOpen, onClose }) => {
  const [slide, setSlide] = useState(1);

  if (!isOpen) return null;

  return (
    <div
      id="onboarding-modal"
      className="fixed inset-0 bg-black/80 backdrop-blur-md z-50 flex items-center justify-center p-4 transition-all"
      aria-modal="true"
      role="dialog"
    >
      <div className="glass-card max-w-lg w-full text-center relative border-emerald-400/50 p-8 space-y-6">
        <button
          className="absolute top-4 right-4 text-gray-400 hover:text-white cursor-pointer outline-none"
          onClick={onClose}
          aria-label="Close modal"
        >
          <X className="w-5 h-5" />
        </button>

        {/* Slide 1 */}
        {slide === 1 && (
          <div id="slide-1" className="space-y-4 animate-fadein">
            <div className="w-20 h-20 bg-emerald-500/10 border border-emerald-500/30 rounded-full flex items-center justify-center mx-auto animate-bounce">
              <span className="text-4xl text-emerald-400">🌍</span>
            </div>
            <h2 className="syne-font text-3xl font-extrabold text-[#00D68F]">Welcome to EcoTrack</h2>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Your personal ecosystem companion to measure, realize, and shrink your carbon emissions. Start your green journey today and become an Earth Guardian.
            </p>
            <button
              onClick={() => setSlide(2)}
              className="btn-primary w-full py-3 rounded-xl mt-4 flex items-center justify-center gap-2"
              aria-label="Next step"
            >
              Next Step <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Slide 2 */}
        {slide === 2 && (
          <div id="slide-2" className="space-y-4 text-left animate-fadein">
            <h3 className="syne-font text-2xl font-bold text-[#4FACFE] text-center mb-4">What We Track</h3>
            <div className="grid grid-cols-2 gap-3">
              <div className="p-3 bg-white/5 rounded-xl border border-blue-500/10 flex items-center gap-3">
                <Car className="w-6 h-6 text-blue-400" />
                <div>
                  <p className="font-semibold text-sm">Transport</p>
                  <p className="text-xs text-slate-400">Commutes & Flights</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-yellow-500/10 flex items-center gap-3">
                <Zap className="w-6 h-6 text-yellow-500" />
                <div>
                  <p className="font-semibold text-sm">Home Energy</p>
                  <p className="text-xs text-slate-400">Power & Cooking LPG</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-emerald-500/10 flex items-center gap-3">
                <Utensils className="w-6 h-6 text-emerald-400" />
                <div>
                  <p className="font-semibold text-sm">Dietary Habits</p>
                  <p className="text-xs text-slate-400">Meals & Waste level</p>
                </div>
              </div>
              <div className="p-3 bg-white/5 rounded-xl border border-purple-500/10 flex items-center gap-3">
                <ShoppingBag className="w-6 h-6 text-purple-400" />
                <div>
                  <p className="font-semibold text-sm">Lifestyle</p>
                  <p className="text-xs text-slate-400">Shopping & Tech use</p>
                </div>
              </div>
            </div>
            <p className="text-xs text-center text-slate-400 mt-4 leading-relaxed">
              We use local data persistence. Your carbon statistics never leave your device.
            </p>
            <button
              onClick={() => setSlide(3)}
              className="btn-primary w-full py-3 rounded-xl mt-4 flex items-center justify-center gap-2"
              aria-label="Next step"
            >
              Almost There <ArrowRight className="w-4 h-4" />
            </button>
          </div>
        )}

        {/* Slide 3 */}
        {slide === 3 && (
          <div id="slide-3" className="space-y-4 text-center animate-fadein">
            <div className="text-5xl">🏆</div>
            <h3 className="syne-font text-2xl font-bold text-[#FFD93D]">Earn Points & Milestones</h3>
            <p className="text-[15px] text-slate-300 leading-relaxed">
              Complete seasonal eco-challenges, log emissions every month, and earn prestigious badges to share. From Seedling level to Earth Guardian!
            </p>
            <button
              onClick={onClose}
              className="btn-primary w-full py-3 rounded-xl mt-4 flex items-center justify-center gap-2"
              aria-label="Get started"
            >
              Get Started! <Check className="w-4 h-4" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};
