'use client';

import { motion } from 'framer-motion';
import React from 'react';

interface GlassCardProps {
  children: React.ReactNode;
  className?: string;
  hover?: boolean;
  glow?: 'blue' | 'purple' | 'pink' | 'cyan' | 'none';
  onClick?: () => void;
}

export default function GlassCard({
  children,
  className = '',
  hover = true,
  glow = 'none',
  onClick,
}: GlassCardProps) {
  const glowStyles = {
    blue: 'hover:shadow-[0_0_30px_rgba(0,212,255,0.15)]',
    purple: 'hover:shadow-[0_0_30px_rgba(168,85,247,0.15)]',
    pink: 'hover:shadow-[0_0_30px_rgba(255,45,155,0.15)]',
    cyan: 'hover:shadow-[0_0_30px_rgba(6,255,208,0.15)]',
    none: '',
  };

  return (
    <motion.div
      whileHover={hover ? { y: -4, scale: 1.01 } : undefined}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      onClick={onClick}
      className={`
        glass rounded-2xl p-6
        transition-all duration-300
        ${glowStyles[glow]}
        ${onClick ? 'cursor-pointer' : ''}
        ${className}
      `}
    >
      {children}
    </motion.div>
  );
}
