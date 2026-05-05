'use client';

import { motion } from 'framer-motion';
import DinoDisplay from '@/components/dino/DinoDisplay';
import StatCard from '@/components/ui/StatCard';
import XPBar from '@/components/ui/XPBar';
import ProgressBar from '@/components/ui/ProgressBar';
import StreakCounter from '@/components/ui/StreakCounter';
import EnergyMeter from '@/components/ui/EnergyMeter';
import GlassCard from '@/components/ui/GlassCard';
import NeonBadge from '@/components/ui/NeonBadge';
import { mockUser, mockDino, mockDailyStats, mockWeeklyData } from '@/lib/mock-data';
import { QUESTS, MOOD_STATES } from '@/lib/constants';

export default function DashboardPage() {
  const mood = MOOD_STATES[mockDino.mood as keyof typeof MOOD_STATES];

  return (
    <div className="max-w-7xl mx-auto space-y-6">
      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: -20 }}
        animate={{ opacity: 1, y: 0 }}
        className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4"
      >
        <div>
          <h1 className="text-3xl font-bold font-display text-white">
            Welcome back, <span className="gradient-text">{mockUser.name}</span>
          </h1>
          <p className="text-sm text-white/40 mt-1">Your dino is feeling {mockDino.mood} today</p>
        </div>
        <XPBar current={mockUser.xp} max={mockUser.xpToNext} level={mockUser.level} />
      </motion.div>

      {/* Main Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column: Stats */}
        <div className="lg:col-span-2 space-y-6">
          {/* Stat Cards */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <StatCard title="Steps" value={mockDailyStats.steps} icon="👟" color="#00d4ff" delay={0} />
            <StatCard title="Calories" value={mockDailyStats.calories} suffix="kcal" icon="🔥" color="#ff6b35" delay={0.1} />
            <StatCard title="Distance" value={mockDailyStats.distance} suffix="km" icon="📍" color="#a855f7" delay={0.2} />
            <StatCard title="Active Time" value={mockDailyStats.activeMinutes} suffix="min" icon="⏱️" color="#39ff14" delay={0.3} />
          </div>

          {/* Progress Bars */}
          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-4 font-display">Daily Goals</h3>
            <div className="space-y-5">
              <ProgressBar
                value={mockDailyStats.steps}
                max={mockDailyStats.stepsGoal}
                label="Steps"
                showLabel
                color="from-neon-blue to-neon-cyan"
              />
              <ProgressBar
                value={mockDailyStats.calories}
                max={mockDailyStats.caloriesGoal}
                label="Calories"
                showLabel
                color="from-neon-orange to-neon-pink"
              />
              <ProgressBar
                value={mockDailyStats.distance}
                max={mockDailyStats.distanceGoal}
                label="Distance (km)"
                showLabel
                color="from-neon-purple to-neon-blue"
              />
              <ProgressBar
                value={mockDailyStats.activeMinutes}
                max={mockDailyStats.activeGoal}
                label="Active Minutes"
                showLabel
                color="from-neon-green to-neon-cyan"
              />
            </div>
          </GlassCard>

          {/* Weekly Chart */}
          <GlassCard>
            <h3 className="text-lg font-semibold text-white mb-4 font-display">Weekly Activity</h3>
            <div className="flex items-end justify-between gap-2 h-40">
              {mockWeeklyData.map((day, i) => {
                const maxSteps = Math.max(...mockWeeklyData.map((d) => d.steps));
                const height = (day.steps / maxSteps) * 100;
                const isToday = i === mockWeeklyData.length - 1;

                return (
                  <div key={day.day} className="flex flex-col items-center gap-2 flex-1">
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: `${height}%` }}
                      transition={{ duration: 0.8, delay: i * 0.1 }}
                      className={`w-full rounded-t-lg relative overflow-hidden ${
                        isToday
                          ? 'bg-gradient-to-t from-neon-blue to-neon-purple shadow-[0_0_15px_rgba(0,212,255,0.3)]'
                          : 'bg-white/10'
                      }`}
                    >
                      {isToday && <div className="absolute inset-0 shimmer-line" />}
                    </motion.div>
                    <span className={`text-xs ${isToday ? 'text-neon-blue font-bold' : 'text-white/40'}`}>
                      {day.day}
                    </span>
                  </div>
                );
              })}
            </div>
          </GlassCard>

          {/* Quests */}
          <GlassCard>
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-white font-display">Active Quests</h3>
              <NeonBadge color="purple">{QUESTS.length} Active</NeonBadge>
            </div>
            <div className="space-y-3">
              {QUESTS.map((quest, i) => (
                <motion.div
                  key={quest.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.1 }}
                  className="flex items-center gap-4 p-4 rounded-xl bg-white/3 border border-white/5 hover:bg-white/5 transition-colors"
                >
                  <span className="text-2xl">{quest.icon}</span>
                  <div className="flex-1 min-w-0">
                    <p className="text-sm font-semibold text-white">{quest.title}</p>
                    <p className="text-xs text-white/40 truncate">{quest.description}</p>
                    <div className="mt-2 w-full h-1.5 rounded-full bg-white/5 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${quest.progress}%` }}
                        transition={{ duration: 1, delay: 0.5 + i * 0.1 }}
                        className="h-full rounded-full bg-gradient-to-r from-neon-cyan to-neon-blue"
                      />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-neon-cyan font-mono">+{quest.xpReward} XP</p>
                    <p className="text-xs text-white/30">{quest.progress}%</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </GlassCard>
        </div>

        {/* Right Column: Dino & Mood */}
        <div className="space-y-6">
          {/* Dino Display */}
          <GlassCard className="flex flex-col items-center py-8" glow="blue">
            <DinoDisplay
              name={mockDino.name}
              species={mockDino.species}
              mood={mockDino.mood}
              energy={mockDino.energy}
              stage={mockDino.stage}
              size="lg"
            />
            <div className="mt-4 flex items-center gap-3">
              <NeonBadge color="cyan">Stage {mockDino.stage}</NeonBadge>
              <NeonBadge color="green">{mockDino.stageName}</NeonBadge>
            </div>
          </GlassCard>

          {/* Mood & Energy */}
          <div className="grid grid-cols-2 gap-4">
            <GlassCard className="text-center">
              <p className="text-xs text-white/40 mb-2">Mood</p>
              <span className="text-3xl block mb-1">{mood.emoji}</span>
              <span className="text-sm font-semibold" style={{ color: mood.color }}>{mood.label}</span>
            </GlassCard>
            <div className="glass rounded-2xl p-4 flex items-center justify-center">
              <EnergyMeter value={mockDino.energy} size={100} />
            </div>
          </div>

          {/* Streak */}
          <StreakCounter count={mockUser.currentStreak} best={mockUser.longestStreak} />

          {/* Evolution Progress */}
          <GlassCard glow="purple">
            <h3 className="text-sm font-semibold text-white mb-3 font-display">Evolution Progress</h3>
            <ProgressBar
              value={mockDino.xp - mockDino.stageXp}
              max={mockDino.nextStageXp - mockDino.stageXp}
              label="To next stage"
              showLabel
              color="from-neon-purple to-neon-pink"
            />
            <div className="flex items-center justify-between mt-3">
              <span className="text-xs text-white/40">{mockDino.stageName}</span>
              <span className="text-xs text-neon-purple">→ Alpha</span>
            </div>
          </GlassCard>

          {/* Power Level */}
          <GlassCard>
            <p className="text-xs text-white/40 mb-1">Power Level</p>
            <p className="text-3xl font-bold font-display text-neon-cyan text-glow-blue">
              {mockDino.powerLevel.toLocaleString()}
            </p>
            <p className="text-xs text-white/30 mt-1">Top 15% globally</p>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
