// ===== DINOSAUR SPECIES =====
export const DINO_SPECIES = [
  { id: 'raptor', name: 'Cyber Raptor', emoji: '🦖', description: 'Fast and agile. Perfect for runners.' },
  { id: 'trex', name: 'Neon Rex', emoji: '🦕', description: 'Powerful and strong. For strength trainers.' },
  { id: 'ptero', name: 'Storm Ptero', emoji: '🐉', description: 'Graceful flyer. For flexibility fans.' },
  { id: 'stego', name: 'Tank Stego', emoji: '🛡️', description: 'Enduring and steady. For marathon lovers.' },
  { id: 'trice', name: 'Volt Trice', emoji: '⚡', description: 'Charged with energy. For HIIT enthusiasts.' },
];

// ===== EVOLUTION STAGES =====
export const EVOLUTION_STAGES = [
  { level: 1, name: 'Hatchling', xpRequired: 0, description: 'Just born! Full of potential.', color: '#39ff14' },
  { level: 2, name: 'Juvenile', xpRequired: 500, description: 'Growing stronger every day.', color: '#00d4ff' },
  { level: 3, name: 'Adolescent', xpRequired: 1500, description: 'Starting to show unique traits.', color: '#a855f7' },
  { level: 4, name: 'Adult', xpRequired: 3500, description: 'A formidable companion.', color: '#ff2d9b' },
  { level: 5, name: 'Alpha', xpRequired: 7000, description: 'Peak physical form achieved.', color: '#ff6b35' },
  { level: 6, name: 'Legendary', xpRequired: 15000, description: 'Transcended beyond normal limits.', color: '#ffd700' },
  { level: 7, name: 'Mythic', xpRequired: 30000, description: 'A being of pure energy.', color: '#ffffff' },
];

// ===== MOOD STATES =====
export const MOOD_STATES = {
  ecstatic: { emoji: '🤩', label: 'Ecstatic', color: '#ffd700' },
  happy: { emoji: '😄', label: 'Happy', color: '#39ff14' },
  content: { emoji: '😊', label: 'Content', color: '#00d4ff' },
  neutral: { emoji: '😐', label: 'Neutral', color: '#a855f7' },
  tired: { emoji: '😴', label: 'Tired', color: '#ff6b35' },
  sad: { emoji: '😢', label: 'Sad', color: '#ff2d9b' },
  lazy: { emoji: '🥱', label: 'Lazy', color: '#6b7280' },
};

// ===== QUEST TYPES =====
export const QUESTS = [
  { id: 'q1', title: 'Morning Hustle', description: 'Complete 5,000 steps before noon', xpReward: 200, icon: '🌅', progress: 72 },
  { id: 'q2', title: 'Speed Demon', description: 'Run 1km under 5 minutes', xpReward: 350, icon: '⚡', progress: 0 },
  { id: 'q3', title: 'Streak Master', description: 'Maintain a 7-day streak', xpReward: 500, icon: '🔥', progress: 85 },
  { id: 'q4', title: 'Social Butterfly', description: 'Share 3 achievements this week', xpReward: 150, icon: '🦋', progress: 33 },
  { id: 'q5', title: 'Calorie Crusher', description: 'Burn 500 calories in a single session', xpReward: 400, icon: '💪', progress: 0 },
];

// ===== ACHIEVEMENTS =====
export const ACHIEVEMENTS = [
  { id: 'a1', title: 'First Steps', icon: '👣', description: 'Complete your first 1,000 steps', unlocked: true },
  { id: 'a2', title: 'Week Warrior', icon: '⚔️', description: '7-day activity streak', unlocked: true },
  { id: 'a3', title: 'Marathon Mind', icon: '🏃', description: 'Run a total of 42.2km', unlocked: true },
  { id: 'a4', title: 'Evolution Master', icon: '🧬', description: 'Reach evolution stage 3', unlocked: false },
  { id: 'a5', title: 'Social Star', icon: '⭐', description: 'Get 100 likes on a post', unlocked: false },
  { id: 'a6', title: 'Night Owl', icon: '🦉', description: 'Complete a workout after 10 PM', unlocked: true },
  { id: 'a7', title: 'Top 10', icon: '🏆', description: 'Reach top 10 on any leaderboard', unlocked: false },
  { id: 'a8', title: 'Mythic Rise', icon: '✨', description: 'Evolve to Mythic stage', unlocked: false },
];

// ===== SHOP CATEGORIES =====
export const SHOP_CATEGORIES = ['Species', 'Colors', 'Accessories', 'Cybernetics', 'Auras'];

export const RARITY_COLORS: Record<string, string> = {
  common: '#9ca3af',
  uncommon: '#39ff14',
  rare: '#00d4ff',
  epic: '#a855f7',
  legendary: '#ffd700',
};

// ===== NAV LINKS =====
export const NAV_LINKS = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/evolution', label: 'Evolution', icon: 'Dna' },
  { href: '/run', label: 'Run', icon: 'Activity' },
  { href: '/social', label: 'Social', icon: 'Users' },
  { href: '/leaderboard', label: 'Leaderboard', icon: 'Trophy' },
  { href: '/shop', label: 'Shop', icon: 'ShoppingBag' },
  { href: '/profile', label: 'Profile', icon: 'User' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
];
