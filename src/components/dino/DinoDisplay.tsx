'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';

interface DinoDisplayProps {
  name: string;
  species: string;
  mood: string;
  energy: number;
  stage: number;
  size?: 'sm' | 'md' | 'lg' | 'xl';
}

const stageEmojis: Record<number, string> = {
  1: '🥚',
  2: '🦎',
  3: '🦖',
  4: '🐲',
  5: '🐉',
  6: '✨🐉✨',
  7: '🌟🐉🌟',
};

const moodAnimations: Record<string, { y: number[]; rotate: number[]; scale: number[] }> = {
  ecstatic: { y: [0, -15, 0, -10, 0], rotate: [-3, 3, -3, 3, 0], scale: [1, 1.05, 1, 1.03, 1] },
  happy: { y: [0, -10, 0], rotate: [-2, 2, 0], scale: [1, 1.02, 1] },
  content: { y: [0, -5, 0], rotate: [0, 1, 0], scale: [1, 1.01, 1] },
  neutral: { y: [0, -3, 0], rotate: [0, 0, 0], scale: [1, 1, 1] },
  tired: { y: [0, -2, 0], rotate: [-1, 0, -1], scale: [1, 0.98, 1] },
  sad: { y: [0, -1, 0], rotate: [-2, -2, -2], scale: [1, 0.97, 1] },
  lazy: { y: [0, 0, 0], rotate: [0, 0, 0], scale: [1, 0.99, 1] },
};

const sizeMap = {
  sm: 'text-4xl w-20 h-20',
  md: 'text-6xl w-32 h-32',
  lg: 'text-8xl w-48 h-48',
  xl: 'text-[120px] w-64 h-64',
};

export default function DinoDisplay({ name, species, mood, energy, stage, size = 'lg' }: DinoDisplayProps) {
  const [isHovered, setIsHovered] = useState(false);
  const [clickReaction, setClickReaction] = useState(false);

  const moodAnim = moodAnimations[mood] || moodAnimations.content;
  const emoji = stageEmojis[stage] || '🦖';

  const handleClick = () => {
    setClickReaction(true);
    setTimeout(() => setClickReaction(false), 600);
  };

  return (
    <div className="flex flex-col items-center gap-4">
      {/* Dino Container */}
      <div className="relative">
        {/* Glow ring */}
        <motion.div
          animate={{
            boxShadow: isHovered
              ? '0 0 60px rgba(0,212,255,0.4), 0 0 120px rgba(168,85,247,0.2)'
              : '0 0 30px rgba(0,212,255,0.2), 0 0 60px rgba(168,85,247,0.1)',
          }}
          className="absolute inset-0 rounded-full"
        />

        {/* Platform */}
        <div className="absolute -bottom-4 left-1/2 -translate-x-1/2 w-3/4 h-4 rounded-full bg-gradient-to-r from-neon-blue/20 via-neon-purple/30 to-neon-pink/20 blur-xl" />

        {/* Dino */}
        <motion.div
          animate={{
            y: moodAnim.y,
            rotate: moodAnim.rotate,
            scale: clickReaction ? [1, 1.2, 0.9, 1.1, 1] : moodAnim.scale,
          }}
          transition={{
            duration: clickReaction ? 0.6 : mood === 'ecstatic' ? 1.5 : 3,
            repeat: clickReaction ? 0 : Infinity,
            ease: 'easeInOut',
          }}
          onHoverStart={() => setIsHovered(true)}
          onHoverEnd={() => setIsHovered(false)}
          onClick={handleClick}
          className={`${sizeMap[size]} flex items-center justify-center cursor-pointer select-none relative`}
        >
          <span className="drop-shadow-lg">{emoji}</span>

          {/* Hover hearts */}
          {isHovered && (
            <>
              {[...Array(3)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 0, y: 0, x: (i - 1) * 20 }}
                  animate={{ opacity: [0, 1, 0], y: -40 - i * 15 }}
                  transition={{ duration: 1, delay: i * 0.2, repeat: Infinity }}
                  className="absolute -top-2 text-lg"
                >
                  💖
                </motion.span>
              ))}
            </>
          )}

          {/* Click sparkles */}
          {clickReaction && (
            <>
              {[...Array(6)].map((_, i) => (
                <motion.span
                  key={i}
                  initial={{ opacity: 1, scale: 0 }}
                  animate={{
                    opacity: 0,
                    scale: 1.5,
                    x: Math.cos((i * Math.PI * 2) / 6) * 60,
                    y: Math.sin((i * Math.PI * 2) / 6) * 60,
                  }}
                  transition={{ duration: 0.6 }}
                  className="absolute text-sm"
                >
                  ✨
                </motion.span>
              ))}
            </>
          )}
        </motion.div>
      </div>

      {/* Name & Info */}
      <div className="text-center">
        <h3 className="text-xl font-bold font-display gradient-text">{name}</h3>
        <p className="text-sm text-white/50">{species}</p>
      </div>
    </div>
  );
}
