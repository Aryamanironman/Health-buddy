'use client';

import { motion } from 'framer-motion';

interface EnergyMeterProps {
  value: number;
  size?: number;
}

export default function EnergyMeter({ value, size = 120 }: EnergyMeterProps) {
  const radius = (size - 12) / 2;
  const circumference = 2 * Math.PI * radius;
  const strokeDashoffset = circumference - (value / 100) * circumference;

  const getColor = () => {
    if (value >= 70) return '#39ff14';
    if (value >= 40) return '#ffd700';
    if (value >= 20) return '#ff6b35';
    return '#ff2d9b';
  };

  return (
    <div className="flex flex-col items-center gap-2">
      <div className="relative" style={{ width: size, height: size }}>
        <svg width={size} height={size} className="transform -rotate-90">
          <circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke="rgba(255,255,255,0.05)"
            strokeWidth={8}
          />
          <motion.circle
            cx={size / 2}
            cy={size / 2}
            r={radius}
            fill="none"
            stroke={getColor()}
            strokeWidth={8}
            strokeLinecap="round"
            strokeDasharray={circumference}
            initial={{ strokeDashoffset: circumference }}
            animate={{ strokeDashoffset }}
            transition={{ duration: 1.5, ease: 'easeOut' }}
            style={{
              filter: `drop-shadow(0 0 8px ${getColor()})`,
            }}
          />
        </svg>
        <div className="absolute inset-0 flex flex-col items-center justify-center">
          <span className="text-xl">⚡</span>
          <span className="text-lg font-bold font-display" style={{ color: getColor() }}>
            {value}%
          </span>
        </div>
      </div>
      <span className="text-xs text-white/40">Energy</span>
    </div>
  );
}
