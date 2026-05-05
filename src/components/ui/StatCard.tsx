'use client';

import { motion, useMotionValue, useTransform, animate } from 'framer-motion';
import { useEffect } from 'react';

interface StatCardProps {
  title: string;
  value: number;
  suffix?: string;
  icon: string;
  color: string;
  delay?: number;
}

export default function StatCard({ title, value, suffix = '', icon, color, delay = 0 }: StatCardProps) {
  const count = useMotionValue(0);
  const rounded = useTransform(count, (v) => Math.round(v).toLocaleString());

  useEffect(() => {
    const controls = animate(count, value, {
      duration: 2,
      ease: 'easeOut',
      delay,
    });
    return controls.stop;
  }, [count, value, delay]);

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay, duration: 0.5 }}
      whileHover={{ y: -4, scale: 1.02 }}
      className="glass rounded-2xl p-5 relative overflow-hidden group"
    >
      {/* Background glow */}
      <div
        className="absolute top-0 right-0 w-24 h-24 rounded-full blur-3xl opacity-20 transition-opacity group-hover:opacity-40"
        style={{ background: color }}
      />

      <div className="relative z-10">
        <div className="flex items-center justify-between mb-3">
          <span className="text-2xl">{icon}</span>
          <span
            className="text-xs font-semibold px-2 py-1 rounded-full"
            style={{ background: `${color}20`, color }}
          >
            Today
          </span>
        </div>
        <div className="flex items-baseline gap-1">
          <motion.span className="text-3xl font-bold text-white font-display">
            {rounded}
          </motion.span>
          {suffix && <span className="text-sm text-white/50">{suffix}</span>}
        </div>
        <p className="text-sm text-white/40 mt-1">{title}</p>
      </div>
    </motion.div>
  );
}
