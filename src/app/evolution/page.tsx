'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import ProgressBar from '@/components/ui/ProgressBar';
import NeonBadge from '@/components/ui/NeonBadge';
import { EVOLUTION_STAGES } from '@/lib/constants';
import { mockDino } from '@/lib/mock-data';

const stageEmojis: Record<number, string> = {
  1: '🥚', 2: '🦎', 3: '🦖', 4: '🐲', 5: '🐉', 6: '✨🐉✨', 7: '🌟🐉🌟',
};

export default function EvolutionPage() {
  return (
    <div className="max-w-5xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display text-white">
          Evolution <span className="gradient-text">Tree</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">Your evolutionary journey from egg to legend</p>
      </motion.div>

      {/* Current Stage Hero */}
      <GlassCard glow="purple" className="text-center py-10">
        <motion.div
          animate={{ y: [0, -20, 0] }}
          transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
          className="text-[100px] mb-4"
        >
          {stageEmojis[mockDino.stage]}
        </motion.div>
        <h2 className="text-2xl font-bold font-display text-white mb-1">{mockDino.name}</h2>
        <p className="text-sm text-white/40 mb-4">{mockDino.species} • Stage {mockDino.stage} • {mockDino.stageName}</p>
        <div className="max-w-md mx-auto">
          <ProgressBar
            value={mockDino.xp - mockDino.stageXp}
            max={mockDino.nextStageXp - mockDino.stageXp}
            label="XP to next evolution"
            showLabel
            color="from-neon-purple to-neon-pink"
          />
        </div>
      </GlassCard>

      {/* Evolution Timeline */}
      <div className="relative">
        {/* Connecting line */}
        <div className="absolute left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-neon-green via-neon-blue via-neon-purple to-white/10 hidden md:block" />

        <div className="space-y-6">
          {EVOLUTION_STAGES.map((stage, i) => {
            const isCompleted = mockDino.stage > stage.level;
            const isCurrent = mockDino.stage === stage.level;
            const isLocked = mockDino.stage < stage.level;

            return (
              <motion.div
                key={stage.level}
                initial={{ opacity: 0, x: i % 2 === 0 ? -50 : 50 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-center gap-6 ${i % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
              >
                {/* Card */}
                <div className={`flex-1 ${i % 2 === 0 ? 'md:text-right' : ''}`}>
                  <motion.div
                    whileHover={!isLocked ? { scale: 1.02, y: -4 } : undefined}
                    className={`glass rounded-2xl p-6 border transition-all duration-300 ${
                      isCurrent
                        ? 'border-neon-blue/30 shadow-[0_0_30px_rgba(0,212,255,0.15)]'
                        : isCompleted
                        ? 'border-neon-green/20'
                        : 'border-white/5 opacity-50'
                    }`}
                  >
                    <div className={`flex items-center gap-3 mb-2 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                      <span className={`text-3xl ${isLocked ? 'grayscale' : ''}`}>
                        {stageEmojis[stage.level]}
                      </span>
                      <div>
                        <div className={`flex items-center gap-2 ${i % 2 === 0 ? 'md:flex-row-reverse' : ''}`}>
                          <h3 className="text-lg font-bold text-white font-display">{stage.name}</h3>
                          {isCurrent && <NeonBadge color="blue">Current</NeonBadge>}
                          {isCompleted && <NeonBadge color="green">✓</NeonBadge>}
                          {isLocked && <NeonBadge color="purple">🔒</NeonBadge>}
                        </div>
                        <p className="text-xs text-white/40">{stage.description}</p>
                      </div>
                    </div>
                    <p className="text-xs font-mono mt-2" style={{ color: stage.color }}>
                      {stage.xpRequired.toLocaleString()} XP Required
                    </p>
                  </motion.div>
                </div>

                {/* Center node */}
                <div className="hidden md:flex items-center justify-center">
                  <motion.div
                    animate={isCurrent ? { scale: [1, 1.3, 1], boxShadow: ['0 0 10px rgba(0,212,255,0.3)', '0 0 25px rgba(0,212,255,0.6)', '0 0 10px rgba(0,212,255,0.3)'] } : undefined}
                    transition={{ duration: 2, repeat: Infinity }}
                    className={`w-5 h-5 rounded-full z-10 ${
                      isCurrent
                        ? 'bg-neon-blue'
                        : isCompleted
                        ? 'bg-neon-green'
                        : 'bg-white/20'
                    }`}
                  />
                </div>

                {/* Spacer for alternating layout */}
                <div className="flex-1 hidden md:block" />
              </motion.div>
            );
          })}
        </div>
      </div>
    </div>
  );
}
