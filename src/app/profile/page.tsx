'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import NeonBadge from '@/components/ui/NeonBadge';
import XPBar from '@/components/ui/XPBar';
import { mockUser } from '@/lib/mock-data';
import { ACHIEVEMENTS } from '@/lib/constants';
import { Calendar, MapPin, Footprints, Activity, Flame, Shield, Edit2, Share2, Zap } from 'lucide-react';

export default function ProfilePage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Profile Header */}
      <div className="relative">
        {/* Cover Image/Pattern */}
        <div className="h-48 w-full rounded-3xl bg-gradient-to-r from-neon-blue/20 via-neon-purple/20 to-neon-pink/20 border border-white/5 overflow-hidden">
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'radial-gradient(circle at 2px 2px, rgba(255,255,255,0.5) 1px, transparent 0)',
            backgroundSize: '24px 24px'
          }} />
        </div>

        {/* Profile Info Overlay */}
        <div className="px-8 -mt-16 flex flex-col md:flex-row items-end gap-6">
          <div className="relative group">
            <div className="w-32 h-32 rounded-3xl bg-gradient-to-br from-neon-purple to-neon-pink p-1 shadow-[0_0_30px_rgba(168,85,247,0.3)]">
              <div className="w-full h-full rounded-[20px] bg-surface-900 flex items-center justify-center text-5xl">
                🦖
              </div>
            </div>
            <motion.button 
              whileHover={{ scale: 1.1 }}
              className="absolute bottom-2 right-2 p-2 bg-neon-blue rounded-xl text-white shadow-lg"
            >
              <Edit2 size={16} />
            </motion.button>
          </div>

          <div className="flex-1 pb-2">
            <div className="flex items-center gap-3 flex-wrap">
              <h1 className="text-3xl font-bold font-display text-white">{mockUser.name}</h1>
              <NeonBadge color="blue">{mockUser.username}</NeonBadge>
              <NeonBadge color="purple">Lv. {mockUser.level}</NeonBadge>
            </div>
            <div className="flex items-center gap-4 mt-2 text-white/40 text-sm">
              <div className="flex items-center gap-1">
                <MapPin size={14} /> Neo-Tokyo Sector
              </div>
              <div className="flex items-center gap-1">
                <Calendar size={14} /> Joined Sept 2025
              </div>
            </div>
          </div>

          <div className="flex items-center gap-3 pb-2">
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl glass border border-white/10 text-white/60 hover:text-white transition-all text-sm flex items-center gap-2"
            >
              <Share2 size={16} /> Share Profile
            </motion.button>
            <motion.button 
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              className="px-4 py-2 rounded-xl bg-neon-blue text-white shadow-[0_0_20px_rgba(0,212,255,0.3)] text-sm font-semibold"
            >
              Edit Profile
            </motion.button>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {[
          { label: 'Total Steps', value: mockUser.totalSteps.toLocaleString(), icon: Footprints, color: 'text-neon-blue' },
          { label: 'Total Distance', value: `${mockUser.totalDistance} km`, icon: Activity, color: 'text-neon-purple' },
          { label: 'Total Calories', value: mockUser.totalCalories.toLocaleString(), icon: Zap, color: 'text-neon-orange' },
          { label: 'Faction', value: mockUser.faction, icon: Shield, color: 'text-neon-cyan' },
        ].map((stat) => (
          <GlassCard key={stat.label} className="text-center p-4">
            <stat.icon className={`w-6 h-6 mx-auto mb-2 ${stat.color}`} />
            <p className="text-xl font-bold font-display text-white">{stat.value}</p>
            <p className="text-xs text-white/40 mt-1">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Progress & Bio */}
        <div className="lg:col-span-2 space-y-6">
          <GlassCard>
            <h3 className="text-lg font-bold font-display text-white mb-4">Level Progress</h3>
            <XPBar current={mockUser.xp} max={mockUser.xpToNext} level={mockUser.level} />
            <p className="text-sm text-white/40 mt-4 leading-relaxed">
              &ldquo;On a mission to evolve my Raptor to the Mythic stage. Running every morning through the neon streets. Join my pack if you can keep up!&rdquo;
            </p>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold font-display text-white mb-6">Achievement Wall</h3>
            <div className="grid grid-cols-2 sm:grid-cols-4 gap-4">
              {ACHIEVEMENTS.map((achievement) => (
                <motion.div 
                  key={achievement.id}
                  whileHover={achievement.unlocked ? { scale: 1.05 } : {}}
                  className={`flex flex-col items-center text-center p-4 rounded-2xl border transition-all ${
                    achievement.unlocked 
                      ? 'glass border-neon-blue/20 shadow-[0_0_15px_rgba(0,212,255,0.1)]' 
                      : 'bg-white/2 border-white/5 opacity-30 grayscale'
                  }`}
                >
                  <span className="text-3xl mb-2">{achievement.icon}</span>
                  <p className="text-xs font-bold text-white mb-1">{achievement.title}</p>
                  <p className="text-[10px] text-white/40">{achievement.description}</p>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Mini Stats */}
        <div className="space-y-6">
          <GlassCard>
            <h3 className="text-sm font-bold font-display text-white mb-4">Current Streak</h3>
            <div className="flex items-center gap-4">
              <div className="text-4xl">🔥</div>
              <div>
                <p className="text-3xl font-bold font-display text-neon-orange">{mockUser.currentStreak} Days</p>
                <p className="text-xs text-white/40">Keep it going!</p>
              </div>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-sm font-bold font-display text-white mb-4">Activity History</h3>
            <div className="space-y-4">
              {[
                { label: 'Avg. Daily Steps', value: '12,450' },
                { label: 'Longest Streak', value: `${mockUser.longestStreak} days` },
                { label: 'Active Days (Last 30)', value: '28' },
                { label: 'Missions Completed', value: '142' },
              ].map((item) => (
                <div key={item.label} className="flex justify-between items-center pb-2 border-b border-white/5">
                  <span className="text-xs text-white/40">{item.label}</span>
                  <span className="text-sm font-semibold text-white">{item.value}</span>
                </div>
              ))}
            </div>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
