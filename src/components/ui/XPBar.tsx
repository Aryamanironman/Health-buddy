'use client';

import { motion } from 'framer-motion';

interface XPBarProps {
  current: number;
  max: number;
  level: number;
}

export default function XPBar({ current, max, level }: XPBarProps) {
  const percentage = (current / max) * 100;

  return (
    <div className="w-full">
      <div className="flex items-center justify-between mb-2">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-sm font-bold font-display">
            {level}
          </div>
          <span className="text-sm font-semibold text-white/80">Level {level}</span>
        </div>
        <span className="text-xs text-white/40">
          {current.toLocaleString()} / {max.toLocaleString()} XP
        </span>
      </div>
      <div className="w-full h-3 rounded-full bg-white/5 overflow-hidden relative">
        <motion.div
          initial={{ width: 0 }}
          animate={{ width: `${percentage}%` }}
          transition={{ duration: 1.5, ease: 'easeOut' }}
          className="h-full rounded-full bg-gradient-to-r from-neon-purple via-neon-pink to-neon-orange relative"
        >
          <div className="absolute inset-0 rounded-full shimmer-line" />
          <div className="absolute right-0 top-1/2 -translate-y-1/2 w-3 h-3 rounded-full bg-white shadow-[0_0_10px_rgba(255,255,255,0.8)]" />
        </motion.div>
      </div>
    </div>
  );
}
