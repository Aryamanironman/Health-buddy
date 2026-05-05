'use client';

import { motion } from 'framer-motion';

interface StreakCounterProps {
  count: number;
  best: number;
}

export default function StreakCounter({ count, best }: StreakCounterProps) {
  return (
    <motion.div
      initial={{ scale: 0.8, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      className="glass rounded-2xl p-5 relative overflow-hidden"
    >
      <div className="absolute -top-4 -right-4 text-7xl opacity-20 select-none">🔥</div>
      <div className="relative z-10">
        <p className="text-sm text-white/50 mb-1">Current Streak</p>
        <div className="flex items-baseline gap-2">
          <motion.span
            initial={{ scale: 0 }}
            animate={{ scale: 1 }}
            transition={{ type: 'spring', stiffness: 200, delay: 0.3 }}
            className="text-4xl font-bold font-display text-neon-orange"
          >
            {count}
          </motion.span>
          <span className="text-lg text-white/50">days</span>
          <span className="text-2xl ml-1">🔥</span>
        </div>
        <div className="flex items-center gap-2 mt-3">
          <div className="flex gap-0.5">
            {Array.from({ length: 7 }).map((_, i) => (
              <div
                key={i}
                className={`w-3 h-3 rounded-sm ${
                  i < Math.min(count, 7)
                    ? 'bg-gradient-to-t from-neon-orange to-neon-pink'
                    : 'bg-white/10'
                }`}
              />
            ))}
          </div>
          <span className="text-xs text-white/30 ml-auto">Best: {best}</span>
        </div>
      </div>
    </motion.div>
  );
}
