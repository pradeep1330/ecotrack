export interface LogEntry {
  date: string; // 'YYYY-MM'
  tr: number;
  en: number;
  fd: number;
  lf: number;
  total: number;
  note: string;
}

export interface CalculatorState {
  transport: number;
  energy: number;
  food: number;
  lifestyle: number;
  total: number;
  tonnes: number;
  inputs?: {
    vehicle: string;
    dailyKm: number;
    wfhDays: number;
    domesticFlights: number;
    intlFlights: number;
    carpool: boolean;
    monthlyKwh: number;
    solarFactor: number;
    lpgCyli: number;
    occupants: number;
    dietFactor: number;
    wasteFactor: string;
    localDisc: boolean;
    compostDisc: boolean;
    shoppingFactor: string;
    onlineOrders: number;
    clothingItems: number;
    digitalMultiplier: string;
  };
}

export interface ChallengeStatus {
  val: number;
  state: 'Not Started' | 'In Progress' | 'Completed';
}

export interface ChallengesMap {
  [challengeId: string]: ChallengeStatus;
}

export interface ActionItem {
  id: number;
  cat: 'transport' | 'energy' | 'food' | 'shopping';
  title: string;
  desc: string;
  impact: number;
  diff: 'Easy' | 'Medium' | 'Hard';
  duration: string;
  icon: string;
}

export interface ChallengeItem {
  id: string;
  title: string;
  desc: string;
  duration: string;
  maxVal: number;
  cost: number;
  pts: number;
  diff: 'Easy' | 'Medium' | 'Hard';
  emoji: string;
}

export interface BadgeItem {
  key: string;
  label: string;
  hint: string;
  icon: string;
  col: string;
}

export const ACTION_DATA: ActionItem[] = [
  { id: 1, cat: 'transport', title: 'Switch to Public Transport', desc: 'Replace single-occupancy driving with public bus/metro/train routines.', impact: 150, diff: 'Easy', duration: 'Immediate', icon: 'Bus' },
  { id: 2, cat: 'transport', title: 'Carpool with Colleagues', desc: 'Commute with members to share direct mileage fuel burdens.', impact: 80, diff: 'Easy', duration: 'This week', icon: 'Users' },
  { id: 3, cat: 'transport', title: 'Optimize Remote Workdays', desc: 'Secure 2 solid telecom WFH allocations to slash weekly commutes.', impact: 60, diff: 'Easy', duration: 'Immediate', icon: 'Laptop' },
  { id: 4, cat: 'transport', title: 'Plan Electric Vehicle Swap', desc: 'Phase out gas burning units for clean fully electric EV architectures.', impact: 120, diff: 'Hard', duration: 'This month', icon: 'Zap' },
  { id: 5, cat: 'transport', title: 'Clean Up Short-Km Trips', desc: 'Exchange driving habits with running, light cycling, or strolling.', impact: 30, diff: 'Easy', duration: 'Immediate', icon: 'Bike' },
  { id: 6, cat: 'energy', title: 'Anchor HVAC Setting to 26°C', desc: 'Configure HVAC loads towards standard 26°C boundaries.', impact: 45, diff: 'Easy', duration: 'Immediate', icon: 'Snowflake' },
  { id: 7, cat: 'energy', title: 'Upgrade House Lighting LED', desc: 'Swap high resistance bulbs and panels for solid state LEDs.', impact: 15, diff: 'Easy', duration: 'This week', icon: 'Lightbulb' },
  { id: 8, cat: 'energy', title: 'Install Solar Rooftop Arrays', desc: 'Erect on-site solar cells to cleanly cut off city power grids.', impact: 200, diff: 'Hard', duration: 'This month', icon: 'Sun' },
  { id: 9, cat: 'energy', title: 'Plug Residual Standby Drains', desc: 'Turn off standby mode on televisions, servers, and console chargers.', impact: 10, diff: 'Easy', duration: 'Immediate', icon: 'Power' },
  { id: 10, cat: 'food', title: 'Launch Veg Diet Routines', desc: 'Shift diet preferences away from meats 3 specific days weekly.', impact: 40, diff: 'Easy', duration: 'Immediate', icon: 'Leaf' },
  { id: 11, cat: 'food', title: 'Mitigate Heavy Beef/Lamb Load', desc: 'Prefer lean poultry or legumes which offset intensive herd emissions.', impact: 55, diff: 'Medium', duration: 'This week', icon: 'Egg' },
  { id: 12, cat: 'food', title: 'Source Local Farmer Crops', desc: 'Shop coordinates that limit cross-state freight emission costs.', impact: 20, diff: 'Easy', duration: 'This week', icon: 'MapPin' },
  { id: 13, cat: 'shopping', title: 'Shop Retro Pre-Owned Apparel', desc: 'Mitigate raw factory processing weights with gorgeous pre-loved threads.', impact: 35, diff: 'Easy', duration: 'This month', icon: 'Shirt' },
  { id: 14, cat: 'shopping', title: 'Select Local Maintenance Fixes', desc: 'Recondition gear locally instead of immediate packaging waste triggers.', impact: 25, diff: 'Medium', duration: 'Ongoing', icon: 'Wrench' },
  { id: 15, cat: 'shopping', title: 'Reject Excess Plastic Packs', desc: 'Focus buying patterns on bulk wraps or clean bare paper sacks.', impact: 15, diff: 'Easy', duration: 'Immediate', icon: 'Package' }
];

export const CHALLENGE_DATA: ChallengeItem[] = [
  { id: 'ch1', title: '🚌 Public Transport Week', desc: 'Utilize trains, buses, and subways exclusively for 7 consecutive days', duration: '7 days', maxVal: 7, cost: 35, pts: 50, diff: 'Medium', emoji: '🚌' },
  { id: 'ch2', title: '💡 Household Energy Detective', desc: 'Implement deep lighting power shutdowns to target a 20% flat energy reduction', duration: '30 days', maxVal: 20, cost: 18, pts: 75, diff: 'Medium', emoji: '💡' },
  { id: 'ch3', title: '🌱 Whole-Food Green Week', desc: 'Abstain completely from animal meat products throughout standard 7 days cycle', duration: '7 days', maxVal: 7, cost: 14, pts: 40, diff: 'Easy', emoji: '🌱' },
  { id: 'ch4', title: '♻️ Landfill Waste Lockout', desc: 'Avoid generating landfill waste plastics or aluminum wraps for 3 full weekend days', duration: '3 days', maxVal: 3, cost: 5, pts: 30, diff: 'Hard', emoji: '♻️' },
  { id: 'ch5', title: '🚶 Kinetic Under-2k Routine', desc: 'Convert all short automotive errands under 2 kilometers into pure walking', duration: '14 days', maxVal: 14, cost: 8, pts: 45, diff: 'Easy', emoji: '🚶' },
  { id: 'ch6', title: '🛍️ Non-Essential Lockout', desc: 'Lock consumer retail carts for all new clothes and accessory trends for 2 solid weeks', duration: '14 days', maxVal: 14, cost: 12, pts: 60, diff: 'Hard', emoji: '🛍️' }
];

export const BADGES: BadgeItem[] = [
  { key: 'eco_starter', label: 'Eco Starter', hint: 'Complete your first Quest challenge', icon: 'Seedling', col: 'from-emerald-600 to-green-400' },
  { key: 'green_commute', label: 'Green Commuter', hint: 'Deliver commuter challenges', icon: 'Bus', col: 'from-blue-600 to-sky-400' },
  { key: 'energy_saver', label: 'Energy Saver', hint: 'Acquire high power milestone savings', icon: 'Bolt', col: 'from-yellow-600 to-amber-400' },
  { key: 'plant_warrior', label: 'Plant Warrior', hint: 'Complete vegetarian tasks', icon: 'Wheat', col: 'from-emerald-500 to-teal-400' },
  { key: 'waste_warrior', label: 'Waste Warrior', hint: 'Unlock the zero waste target', icon: 'Recycle', col: 'from-teal-600 to-cyan-400' },
  { key: 'carbon_hero', label: 'Carbon Hero', hint: 'Accomplish all active quests', icon: 'Globe', col: 'from-rose-600 to-orange-400' }
];
