'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import NeonBadge from '@/components/ui/NeonBadge';
import { mockLeaderboard } from '@/lib/mock-data';
import { Trophy, Flame, Footprints, Zap } from 'lucide-react';

const categories = [
  { id: 'steps', label: 'Daily Steps', icon: Footprints, color: 'blue' },
  { id: 'distance', label: 'Weekly Distance', icon: Zap, color: 'purple' },
  { id: 'streak', label: 'Streaks', icon: Flame, color: 'orange' },
  { id: 'power', label: 'Pet Power', icon: Trophy, color: 'cyan' },
];

export default function LeaderboardPage() {
  const [activeCategory, setActiveCategory] = useState('steps');

  return (
    <div className="max-w-4xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display text-white">
          Global <span className="gradient-text">Leaderboards</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">Compete with trainers worldwide</p>
      </motion.div>

      {/* Category Tabs */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
        {categories.map((cat) => {
          const Icon = cat.icon;
          const isActive = activeCategory === cat.id;
          return (
            <motion.button
              key={cat.id}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat.id)}
              className={`flex items-center gap-2 px-6 py-3 rounded-xl border transition-all whitespace-nowrap ${
                isActive
                  ? `bg-gradient-to-r from-neon-${cat.color}/20 to-neon-purple/20 border-neon-${cat.color}/40 text-white shadow-[0_0_20px_rgba(0,0,0,0.3)]`
                  : 'glass border-white/5 text-white/40 hover:text-white/70'
              }`}
            >
              <Icon size={18} className={isActive ? `text-neon-${cat.color}` : ''} />
              <span className="text-sm font-semibold">{cat.label}</span>
            </motion.button>
          );
        })}
      </div>

      {/* Leaderboard List */}
      <GlassCard className="border border-white/5 p-0 overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b border-white/5 bg-white/2">
                <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Rank</th>
                <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider">Trainer</th>
                <th className="px-6 py-4 text-xs font-semibold text-white/40 uppercase tracking-wider text-right">
                  {activeCategory === 'steps' ? 'Steps' : activeCategory === 'streak' ? 'Streak' : 'Score'}
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-white/5">
              {mockLeaderboard.map((entry, i) => (
                <motion.tr
                  key={entry.name}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.05 }}
                  className={`group transition-colors ${
                    entry.isUser ? 'bg-neon-blue/5' : 'hover:bg-white/2'
                  }`}
                >
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <span className={`text-lg font-bold font-display w-8 ${
                        i === 0 ? 'text-yellow-400' : 
                        i === 1 ? 'text-gray-300' : 
                        i === 2 ? 'text-amber-600' : 'text-white/20'
                      }`}>
                        {i === 0 ? '🥇' : i === 1 ? '🥈' : i === 2 ? '🥉' : `#${entry.rank}`}
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-3">
                      <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple/30 to-neon-blue/30 flex items-center justify-center text-xl">
                        {entry.avatar}
                      </div>
                      <div>
                        <div className="flex items-center gap-2">
                          <span className={`font-semibold text-sm ${entry.isUser ? 'text-neon-blue' : 'text-white'}`}>
                            {entry.name}
                          </span>
                          {entry.isUser && <NeonBadge color="blue">You</NeonBadge>}
                        </div>
                        <p className="text-xs text-white/30">Level {entry.level}</p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-right">
                    <div className="flex flex-col items-end">
                      <span className={`font-bold font-display ${
                        activeCategory === 'steps' ? 'text-neon-cyan' : 
                        activeCategory === 'streak' ? 'text-neon-orange' : 'text-white'
                      }`}>
                        {activeCategory === 'steps' 
                          ? entry.steps.toLocaleString() 
                          : activeCategory === 'streak' 
                          ? `${entry.streak} days`
                          : entry.steps.toLocaleString()}
                      </span>
                      {activeCategory === 'steps' && (
                        <div className="w-24 h-1 rounded-full bg-white/5 mt-1 overflow-hidden">
                          <motion.div 
                            initial={{ width: 0 }}
                            animate={{ width: `${(entry.steps / mockLeaderboard[0].steps) * 100}%` }}
                            className="h-full bg-neon-cyan/50"
                          />
                        </div>
                      )}
                    </div>
                  </td>
                </motion.tr>
              ))}
            </tbody>
          </table>
        </div>
      </GlassCard>

      {/* Seasonal Event Banner */}
      <GlassCard className="bg-gradient-to-r from-neon-purple/20 to-neon-pink/20 border-neon-purple/30 relative overflow-hidden group">
        <div className="absolute top-0 right-0 p-8 opacity-10 group-hover:scale-110 transition-transform">
          <Trophy size={120} />
        </div>
        <div className="relative z-10">
          <NeonBadge color="pink" className="mb-2">Seasonal Event</NeonBadge>
          <h3 className="text-xl font-bold text-white font-display mb-1">Cyber Sprint 2024</h3>
          <p className="text-sm text-white/60 mb-4 max-w-md">
            Top 100 trainers in the weekly distance leaderboard unlock the exclusive <span className="text-neon-pink font-bold">Neon Pulse</span> skin!
          </p>
          <p className="text-xs text-white/40 font-mono">Ends in: 02d 14h 45m</p>
        </div>
      </GlassCard>
    </div>
  );
}
