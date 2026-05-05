// ===== MOCK USER DATA =====
export const mockUser = {
  id: 'user-001',
  name: 'Alex Storm',
  username: '@alexstorm',
  avatar: '/avatars/default.png',
  level: 24,
  xp: 4250,
  xpToNext: 5000,
  joinDate: '2025-09-15',
  totalSteps: 1_247_830,
  totalDistance: 892.4,
  totalCalories: 68_420,
  currentStreak: 12,
  longestStreak: 31,
  faction: 'Neon Predators',
};

// ===== MOCK DINO DATA =====
export const mockDino = {
  name: 'Zephyr',
  species: 'Cyber Raptor',
  stage: 4,
  stageName: 'Adult',
  mood: 'happy' as const,
  energy: 78,
  xp: 4250,
  stageXp: 3500,
  nextStageXp: 7000,
  personality: 'Energetic and playful. Loves sprinting.',
  powerLevel: 2840,
};

// ===== MOCK DAILY STATS =====
export const mockDailyStats = {
  steps: 8_423,
  stepsGoal: 10_000,
  calories: 487,
  caloriesGoal: 600,
  distance: 6.2,
  distanceGoal: 8,
  activeMinutes: 45,
  activeGoal: 60,
  xpEarned: 320,
};

// ===== MOCK WEEKLY DATA =====
export const mockWeeklyData = [
  { day: 'Mon', steps: 9200, calories: 520 },
  { day: 'Tue', steps: 7800, calories: 440 },
  { day: 'Wed', steps: 11200, calories: 680 },
  { day: 'Thu', steps: 6500, calories: 380 },
  { day: 'Fri', steps: 8900, calories: 510 },
  { day: 'Sat', steps: 12400, calories: 720 },
  { day: 'Sun', steps: 8423, calories: 487 },
];

// ===== MOCK LEADERBOARD =====
export const mockLeaderboard = [
  { rank: 1, name: 'DragonSlayer99', steps: 18_420, avatar: '🐉', level: 42, streak: 67 },
  { rank: 2, name: 'NeonRunner', steps: 16_890, avatar: '⚡', level: 38, streak: 45 },
  { rank: 3, name: 'CyberFit_X', steps: 15_340, avatar: '🦾', level: 35, streak: 52 },
  { rank: 4, name: 'PixelHunter', steps: 14_200, avatar: '🎮', level: 31, streak: 28 },
  { rank: 5, name: 'VoidWalker', steps: 13_780, avatar: '🌀', level: 29, streak: 34 },
  { rank: 6, name: 'FluxCapacity', steps: 12_100, avatar: '🔋', level: 27, streak: 21 },
  { rank: 7, name: 'NightByte', steps: 11_500, avatar: '🌙', level: 26, streak: 19 },
  { rank: 8, name: 'AlexStorm', steps: 10_890, avatar: '🦖', level: 24, streak: 12, isUser: true },
  { rank: 9, name: 'CircuitBreak', steps: 10_200, avatar: '💥', level: 23, streak: 15 },
  { rank: 10, name: 'DataDash', steps: 9_800, avatar: '📊', level: 22, streak: 11 },
];

// ===== MOCK SOCIAL POSTS =====
export const mockPosts = [
  {
    id: 'p1',
    user: { name: 'DragonSlayer99', avatar: '🐉', level: 42 },
    type: 'achievement',
    content: 'Just hit a 67-day streak! My Rex evolved into its Legendary form! 🔥✨',
    likes: 342,
    comments: 28,
    timestamp: '2h ago',
    image: null,
  },
  {
    id: 'p2',
    user: { name: 'NeonRunner', avatar: '⚡', level: 38 },
    type: 'run',
    content: 'Morning 10K through the city. New personal best! My Ptero was flying alongside me the whole way 🏃‍♂️💨',
    likes: 156,
    comments: 12,
    timestamp: '4h ago',
    stats: { distance: '10.2km', time: '48:32', pace: '4:45/km' },
  },
  {
    id: 'p3',
    user: { name: 'CyberFit_X', avatar: '🦾', level: 35 },
    type: 'evolution',
    content: 'EVOLUTION UNLOCKED! Stage 5 Alpha form! Look at those cybernetic upgrades! 🧬🦖',
    likes: 521,
    comments: 45,
    timestamp: '6h ago',
  },
  {
    id: 'p4',
    user: { name: 'PixelHunter', avatar: '🎮', level: 31 },
    type: 'milestone',
    content: 'One million steps total! Started this journey 3 months ago and never looked back. DinoFit changed my life. 💪',
    likes: 890,
    comments: 67,
    timestamp: '8h ago',
  },
  {
    id: 'p5',
    user: { name: 'VoidWalker', avatar: '🌀', level: 29 },
    type: 'run',
    content: 'Night run vibes 🌙 The neon trails my Stego leaves are absolutely beautiful at night!',
    likes: 234,
    comments: 19,
    timestamp: '12h ago',
    stats: { distance: '5.8km', time: '32:10', pace: '5:33/km' },
  },
  {
    id: 'p6',
    user: { name: 'FluxCapacity', avatar: '🔋', level: 27 },
    type: 'achievement',
    content: 'Top 10 on the weekly leaderboard for the first time! All those early morning runs paid off 🏆',
    likes: 178,
    comments: 14,
    timestamp: '1d ago',
  },
];

// ===== MOCK SHOP ITEMS =====
export const mockShopItems = [
  { id: 's1', name: 'Plasma Visor', category: 'Accessories', price: 500, rarity: 'rare', image: '🕶️', description: 'Holographic heads-up display visor.' },
  { id: 's2', name: 'Neon Spikes', category: 'Cybernetics', price: 1200, rarity: 'epic', image: '⚡', description: 'Glowing cybernetic spine upgrades.' },
  { id: 's3', name: 'Void Aura', category: 'Auras', price: 2500, rarity: 'legendary', image: '🌀', description: 'A swirling void of dark energy surrounds your dino.' },
  { id: 's4', name: 'Chrome Skin', category: 'Colors', price: 800, rarity: 'rare', image: '🪞', description: 'Reflective chrome finish for your dino.' },
  { id: 's5', name: 'Flame Wings', category: 'Accessories', price: 3000, rarity: 'legendary', image: '🔥', description: 'Ethereal wings made of pure flame.' },
  { id: 's6', name: 'Frost Breath', category: 'Cybernetics', price: 900, rarity: 'rare', image: '❄️', description: 'Exhale frost particles with every roar.' },
  { id: 's7', name: 'Galaxy Pattern', category: 'Colors', price: 1800, rarity: 'epic', image: '🌌', description: 'Deep space nebula skin pattern.' },
  { id: 's8', name: 'Lightning Aura', category: 'Auras', price: 1500, rarity: 'epic', image: '⚡', description: 'Crackling electricity surrounds your dino.' },
  { id: 's9', name: 'Stealth Cloak', category: 'Accessories', price: 600, rarity: 'uncommon', image: '👻', description: 'Semi-transparent stealth camouflage.' },
  { id: 's10', name: 'Bio Armor', category: 'Cybernetics', price: 2000, rarity: 'epic', image: '🛡️', description: 'Organic-tech fusion armor plating.' },
  { id: 's11', name: 'Sunset Gradient', category: 'Colors', price: 400, rarity: 'uncommon', image: '🌅', description: 'Warm sunset color blend.' },
  { id: 's12', name: 'Hologram Aura', category: 'Auras', price: 700, rarity: 'rare', image: '💠', description: 'Digital holographic particle field.' },
];

// ===== MOCK RUN DATA =====
export const mockRunData = {
  isRunning: false,
  duration: 0,
  distance: 0,
  pace: '0:00',
  calories: 0,
  currentSpeed: 0,
  avgSpeed: 0,
  heartRate: 72,
  elevation: 0,
};

// ===== MOTIVATIONAL MESSAGES =====
export const motivationalMessages = [
  "Your Dino feels your energy! Keep pushing! 🔥",
  "Every step powers up Zephyr. You're unstoppable! ⚡",
  "The neon city awaits — pick up the pace! 🌃",
  "Zephyr is sprinting alongside you. Feel the power! 🦖",
  "New evolution is close. Don't stop now! 🧬",
  "You're in the top 10% of runners today! 🏆",
  "Zephyr just leveled up mid-run! Amazing! ✨",
  "Your streak is getting legendary. Keep going! 🔥",
];
