'use client';

import React from 'react';

interface NeonBadgeProps {
  children: React.ReactNode;
  color?: 'blue' | 'purple' | 'pink' | 'cyan' | 'green' | 'orange' | 'gold';
  size?: 'sm' | 'md';
  className?: string;
}

const colorMap = {
  blue: 'bg-neon-blue/15 text-neon-blue border-neon-blue/30',
  purple: 'bg-neon-purple/15 text-neon-purple border-neon-purple/30',
  pink: 'bg-neon-pink/15 text-neon-pink border-neon-pink/30',
  cyan: 'bg-neon-cyan/15 text-neon-cyan border-neon-cyan/30',
  green: 'bg-neon-green/15 text-neon-green border-neon-green/30',
  orange: 'bg-neon-orange/15 text-neon-orange border-neon-orange/30',
  gold: 'bg-yellow-500/15 text-yellow-400 border-yellow-500/30',
};

const sizeMap = {
  sm: 'px-2 py-0.5 text-xs',
  md: 'px-3 py-1 text-sm',
};

export default function NeonBadge({ children, color = 'blue', size = 'sm', className = '' }: NeonBadgeProps) {
  return (
    <span className={`inline-flex items-center gap-1 rounded-full border font-medium ${colorMap[color]} ${sizeMap[size]} ${className}`}>
      {children}
    </span>
  );
}
