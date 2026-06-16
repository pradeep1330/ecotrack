import React, { useState, useEffect } from 'react';
import { Layout } from './components/layout/Layout';
import { LoadingScreen } from './components/ui/LoadingScreen';
import { OnboardingModal } from './components/modals/OnboardingModal';
import { MilestoneModal, MilestoneDetails } from './components/modals/MilestoneModal';
import { Toast, ToastMessage } from './components/ui/Toast';

// Tabs
import { DashboardTab } from './components/tabs/Dashboard';
import { CalculatorTab } from './components/tabs/Calculator';
import { ActionPlanTab } from './components/tabs/ActionPlan';
import { HistoryTrackerTab } from './components/tabs/HistoryTracker';
import { ChallengesTab } from './components/tabs/Challenges';

import { LogEntry, CalculatorState, ChallengesMap } from './types';

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [activeTab, setActiveTab] = useState('dashboard');
  const [isOnboardingOpen, setIsOnboardingOpen] = useState(false);
  const [milestone, setMilestone] = useState<MilestoneDetails | null>(null);
  const [toasts, setToasts] = useState<ToastMessage[]>([]);

  // Stored state elements
  const [logs, setLogs] = useState<LogEntry[]>([]);
  const [calculatorData, setCalculatorData] = useState<CalculatorState>({
    transport: 1520,
    energy: 1100,
    food: 1250,
    lifestyle: 480,
    total: 4350,
    tonnes: 4.35,
  });
  const [completedActions, setCompletedActions] = useState<number[]>([]);
  const [challenges, setChallenges] = useState<ChallengesMap>({});
  const [points, setPoints] = useState(0);
  const [badges, setBadges] = useState<string[]>([]);

  // 1. Initial Load & Seed Sample Dataset if none exists
  useEffect(() => {
    // Has visited onboarding check
    const visited = localStorage.getItem('ecotrack_visited');
    if (visited !== 'true') {
      setIsOnboardingOpen(true);
    }

    // Try loads logs
    const storedLogs = localStorage.getItem('ecotrack_tracker_logs');
    if (storedLogs) {
      setLogs(JSON.parse(storedLogs));
    } else {
      // Seed sample records
      const sampleLogs: LogEntry[] = [
        { date: '2026-01', tr: 210, en: 180, fd: 142, lf: 80, total: 612, note: 'Initial baseline diagnostic audit snapshot' },
        { date: '2026-02', tr: 190, en: 175, fd: 142, lf: 75, total: 582, note: 'Began composting kitchen organic food wastes' },
        { date: '2026-03', tr: 180, en: 160, fd: 142, lf: 70, total: 552, note: 'Switched 4 traditional lights to power saving LEDs' },
        { date: '2026-04', tr: 130, en: 145, fd: 142, lf: 65, total: 482, note: 'Began practicing weekly rideshares and carpools' },
        { date: '2026-05', tr: 95, en: 130, fd: 125, lf: 50, total: 400, note: 'Successfully completed public transport week quest' },
        { date: '2026-06', tr: 60, en: 120, fd: 125, lf: 40, total: 345, note: 'Erected solar panels rooftop arrays hybrid support' }
      ];
      setLogs(sampleLogs);
      localStorage.setItem('ecotrack_tracker_logs', JSON.stringify(sampleLogs));
    }

    // Try loads calculator inputs
    const storedCalc = localStorage.getItem('ecotrack_calculator_state');
    if (storedCalc) {
      setCalculatorData(JSON.parse(storedCalc));
    }

    // Try loads active actions
    const storedActions = localStorage.getItem('ecotrack_completed_actions');
    if (storedActions) {
      setCompletedActions(JSON.parse(storedActions));
    }

    // Try loads challenges
    const storedChallenges = localStorage.getItem('ecotrack_quest_challenges');
    if (storedChallenges) {
      setChallenges(JSON.parse(storedChallenges));
    }

    // Try loads points
    const storedPts = localStorage.getItem('ecotrack_points');
    if (storedPts) {
      setPoints(parseInt(storedPts) || 0);
    }

    // Try loads badges
    const storedBadges = localStorage.getItem('ecotrack_badges');
    if (storedBadges) {
      setBadges(JSON.parse(storedBadges));
    }

    // Simulate standard brief loading screen fade out
    const loaderTimer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);

    return () => clearTimeout(loaderTimer);
  }, []);

  const triggerToast = (message: string, type: 'success' | 'error' = 'success') => {
    const id = Date.now().toString();
    setToasts((prev) => [...prev, { id, message, type }]);
  };

  const removeToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id));
  };

  const handleCloseOnboarding = () => {
    localStorage.setItem('ecotrack_visited', 'true');
    setIsOnboardingOpen(false);
    triggerToast('Welcome to EcoTrack! Starting snapshot generated.', 'success');
  };

  // Evaluate milestones checklist and unlock badges
  const checkLogMilestones = (newLogs: LogEntry[], addedDate: string, addedLoad: number) => {
    const currentBadges = [...badges];
    let pointsAwarded = 0;
    let unlockedBadge: { title: string; desc: string; pts: number } | null = null;

    // 1. Starter
    if (!currentBadges.includes('eco_starter')) {
      currentBadges.push('eco_starter');
      unlockedBadge = {
        title: '🌱 Eco Starter',
        desc: 'You recorded your first formal carbon log entry!',
        pts: 50,
      };
      pointsAwarded += 50;
    }

    // Sort chronologically to do comparisons
    const chronSorted = [...newLogs].sort((a, b) => a.date.localeCompare(b.date));
    if (chronSorted.length > 1) {
      const idx = chronSorted.findIndex((c) => c.date === addedDate);
      const prev = chronSorted[idx - 1];
      
      // Decrease from previous period
      if (prev && addedLoad < prev.total) {
        if (!currentBadges.includes('green_commute')) {
          currentBadges.push('green_commute');
          unlockedBadge = {
            title: '🚴 Green Commuter',
            desc: 'Reduced monthly emissions compared to previous logging periods!',
            pts: 75,
          };
          pointsAwarded += 75;
        }
      }

      // Percentage cumulative decreases compared to earliest baseline log
      const firstLog = chronSorted[0];
      const reductionRatio = (firstLog.total - addedLoad) / firstLog.total;

      if (reductionRatio >= 0.05 && !currentBadges.includes('energy_saver')) {
        currentBadges.push('energy_saver');
        unlockedBadge = {
          title: '⚡ Energy Saver',
          desc: 'Reconditioned your lifestyle outputs to score a 5% net reduction!',
          pts: 100,
        };
        pointsAwarded += 100;
      }

      if (reductionRatio >= 0.10 && !currentBadges.includes('plant_warrior')) {
        currentBadges.push('plant_warrior');
        unlockedBadge = {
          title: '🌿 Plant Warrior',
          desc: 'Remarkable progress! Secured 10% reductions below original baseline levels.',
          pts: 150,
        };
        pointsAwarded += 150;
      }

      if (reductionRatio >= 0.20 && !currentBadges.includes('waste_warrior')) {
        currentBadges.push('waste_warrior');
        unlockedBadge = {
          title: '♻️ Waste Hero',
          desc: 'Unheard offsets! Slashed overall carbon footprint down over 20%!',
          pts: 250,
        };
        pointsAwarded += 250;
      }
    }

    // Consistencies checks (6 month entries)
    if (newLogs.length >= 6 && !currentBadges.includes('carbon_hero')) {
      currentBadges.push('carbon_hero');
      unlockedBadge = {
        title: '🏆 Carbon Hero Masterpiece',
        desc: 'Recorded consecutive metrics for 6 months running!',
        pts: 500,
      };
      pointsAwarded += 500;
    }

    if (unlockedBadge) {
      setBadges(currentBadges);
      setPoints((prev) => {
        const next = prev + pointsAwarded;
        localStorage.setItem('ecotrack_points', next.toString());
        return next;
      });
      localStorage.setItem('ecotrack_badges', JSON.stringify(currentBadges));
      setMilestone({
        title: unlockedBadge.title,
        description: unlockedBadge.desc,
        points: unlockedBadge.pts,
      });
    }
  };

  // State Updates
  const handleSaveCalculator = (calculated: CalculatorState) => {
    setCalculatorData(calculated);
    localStorage.setItem('ecotrack_calculator_state', JSON.stringify(calculated));
  };

  const handleToggleAction = (id: number) => {
    let next: number[];
    if (completedActions.includes(id)) {
      next = completedActions.filter((cid) => cid !== id);
      triggerToast('Action removed from commitments list.', 'error');
    } else {
      next = [...completedActions, id];
      triggerToast('Commitment recorded! Savings potential updated.', 'success');
      setPoints((prev) => {
        const nextPts = prev + 15;
        localStorage.setItem('ecotrack_points', nextPts.toString());
        return nextPts;
      });
    }
    setCompletedActions(next);
    localStorage.setItem('ecotrack_completed_actions', JSON.stringify(next));

    // Retroactive badge unlock check for starter
    if (next.length > 0 && !badges.includes('eco_starter')) {
      const current = [...badges, 'eco_starter'];
      setBadges(current);
      localStorage.setItem('ecotrack_badges', JSON.stringify(current));
      setMilestone({
        title: '🌱 Eco Starter',
        description: 'You recorded your first formal carbon log entry!',
        points: 50,
      });
      setPoints((pts) => {
        const nextPts = pts + 50;
        localStorage.setItem('ecotrack_points', nextPts.toString());
        return nextPts;
      });
    }
  };

  const handleSaveLog = (entry: LogEntry) => {
    let next: LogEntry[];
    const matchIdx = logs.findIndex((l) => l.date === entry.date);

    if (matchIdx > -1) {
      next = [...logs];
      next[matchIdx] = entry;
      triggerToast(`Replaced data log values for period ${entry.date}.`, 'success');
    } else {
      next = [...logs, entry];
      triggerToast(`Audit log logged safely for period ${entry.date}!`, 'success');
    }

    setLogs(next);
    localStorage.setItem('ecotrack_tracker_logs', JSON.stringify(next));

    // Validate milestones
    checkLogMilestones(next, entry.date, entry.total);
  };

  const handleDeleteLog = (date: string) => {
    const isConfirmed = window.confirm(`Are you sure you want to delete carbon logs for period ${date}?`);
    if (isConfirmed) {
      const next = logs.filter((l) => l.date !== date);
      setLogs(next);
      localStorage.setItem('ecotrack_tracker_logs', JSON.stringify(next));
      triggerToast(`Data log for ${date} deleted.`, 'error');
    }
  };

  const handleUpdateChallengeProgress = (id: string, value: number, maxVal: number, ptsReward: number) => {
    const nextChallenges = { ...challenges };
    const current = nextChallenges[id] || { val: 0, state: 'Not Started' };
    
    current.val = value;
    if (value >= maxVal) {
      current.state = 'Completed';
      setPoints((prev) => {
        const nextPts = prev + ptsReward;
        localStorage.setItem('ecotrack_points', nextPts.toString());
        return nextPts;
      });
      triggerToast(`Quest finished! +${ptsReward} points awarded.`, 'success');
      
      setMilestone({
        title: '🏆 Quest Conqueror',
        description: `Successfully finalized your Eco challenge challenge milestone: +${ptsReward} Points.`,
        points: ptsReward,
      });
    } else {
      current.state = 'In Progress';
      triggerToast('Challenge progress updated.', 'success');
    }

    nextChallenges[id] = current;
    setChallenges(nextChallenges);
    localStorage.setItem('ecotrack_quest_challenges', JSON.stringify(nextChallenges));
  };

  // Compute live overview tones value
  let activeTonnes = 4.2;
  if (logs.length > 0) {
    const sorted = [...logs].sort((a, b) => a.date.localeCompare(b.date));
    activeTonnes = (sorted[sorted.length - 1].total * 12) / 1000;
  } else if (calculatorData && calculatorData.total) {
    activeTonnes = calculatorData.tonnes;
  }

  return (
    <Layout activeTab={activeTab} setActiveTab={setActiveTab} tonnes={activeTonnes}>
      {/* Loading Screen Overlay */}
      <LoadingScreen isLoading={isLoading} />

      {/* Onboarding Dialogue */}
      <OnboardingModal isOpen={isOnboardingOpen} onClose={handleCloseOnboarding} />

      {/* Badge milestone celebrate popups */}
      <MilestoneModal milestone={milestone} onClose={() => setMilestone(null)} />

      {/* Dynamic Route Content */}
      {activeTab === 'dashboard' && <DashboardTab logs={logs} calculatorData={calculatorData} />}
      {activeTab === 'calculator' && (
        <CalculatorTab
          initialData={calculatorData}
          onSave={handleSaveCalculator}
          showToast={triggerToast}
        />
      )}
      {activeTab === 'actions' && (
        <ActionPlanTab
          completedActions={completedActions}
          onToggleAction={handleToggleAction}
          showToast={triggerToast}
        />
      )}
      {activeTab === 'tracker' && (
        <HistoryTrackerTab
          logs={logs}
          calculatorData={calculatorData}
          onSaveLog={handleSaveLog}
          onDeleteLog={handleDeleteLog}
          showToast={triggerToast}
        />
      )}
      {activeTab === 'challenges' && (
        <ChallengesTab
          points={points}
          challenges={challenges}
          earnedBadges={badges}
          onUpdateChallengeProgress={handleUpdateChallengeProgress}
        />
      )}

      {/* Floating dynamic notifications list */}
      <div className="fixed bottom-6 right-6 space-y-2 z-50">
        {toasts.map((t) => (
          <Toast key={t.id} message={t.message} type={t.type} onClose={() => removeToast(t.id)} />
        ))}
      </div>
    </Layout>
  );
}
export { App };
