'use client';

import { motion, type HTMLMotionProps } from 'framer-motion';
import React from 'react';

interface GlowButtonProps extends Omit<HTMLMotionProps<'button'>, 'children'> {
  children: React.ReactNode;
  variant?: 'primary' | 'secondary' | 'danger' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  glow?: boolean;
}

const variants = {
  primary: 'bg-gradient-to-r from-neon-blue to-neon-purple text-white',
  secondary: 'glass border border-neon-blue/30 text-neon-blue',
  danger: 'bg-gradient-to-r from-neon-pink to-neon-orange text-white',
  ghost: 'bg-transparent border border-white/10 text-white/70 hover:text-white hover:border-white/30',
};

const sizes = {
  sm: 'px-4 py-2 text-sm',
  md: 'px-6 py-3 text-base',
  lg: 'px-8 py-4 text-lg',
};

export default function GlowButton({
  children,
  variant = 'primary',
  size = 'md',
  glow = true,
  className = '',
  ...props
}: GlowButtonProps) {
  return (
    <motion.button
      whileHover={{ scale: 1.05, boxShadow: glow ? '0 0 30px rgba(0,212,255,0.4)' : undefined }}
      whileTap={{ scale: 0.95 }}
      className={`
        relative rounded-xl font-semibold cursor-pointer
        transition-all duration-300
        ${variants[variant]}
        ${sizes[size]}
        ${className}
      `}
      {...props}
    >
      {glow && variant === 'primary' && (
        <span className="absolute inset-0 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple opacity-0 blur-xl transition-opacity duration-300 group-hover:opacity-50" />
      )}
      <span className="relative z-10 flex items-center justify-center gap-2">{children}</span>
    </motion.button>
  );
}
