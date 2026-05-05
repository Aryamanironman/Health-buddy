'use client';

import { motion } from 'framer-motion';
import { useState, useEffect, useRef } from 'react';
import GlowButton from '@/components/ui/GlowButton';
import GlassCard from '@/components/ui/GlassCard';
import { motivationalMessages } from '@/lib/mock-data';

export default function RunPage() {
  const [isRunning, setIsRunning] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [seconds, setSeconds] = useState(0);
  const [distance, setDistance] = useState(0);
  const [messageIndex, setMessageIndex] = useState(0);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    if (isRunning && !isPaused) {
      intervalRef.current = setInterval(() => {
        setSeconds((s) => s + 1);
        setDistance((d) => d + 0.002 + Math.random() * 0.003);
      }, 1000);
    }
    return () => {
      if (intervalRef.current) clearInterval(intervalRef.current);
    };
  }, [isRunning, isPaused]);

  useEffect(() => {
    if (isRunning) {
      const msgInterval = setInterval(() => {
        setMessageIndex((i) => (i + 1) % motivationalMessages.length);
      }, 8000);
      return () => clearInterval(msgInterval);
    }
  }, [isRunning]);

  const formatTime = (s: number) => {
    const m = Math.floor(s / 60);
    const sec = s % 60;
    return `${m.toString().padStart(2, '0')}:${sec.toString().padStart(2, '0')}`;
  };

  const pace = seconds > 0 && distance > 0
    ? `${Math.floor(seconds / distance / 60)}:${(Math.floor(seconds / distance) % 60).toString().padStart(2, '0')}`
    : '0:00';

  const calories = Math.round(distance * 65);
  const speed = isRunning && !isPaused ? (3 + Math.random() * 5).toFixed(1) : '0.0';

  return (
    <div className="max-w-5xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display text-white">
          Run <span className="gradient-text">Tracker</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">Your dino runs with you</p>
      </motion.div>

      {/* HUD Display */}
      <div className="relative">
        {/* Cyberpunk Map Area */}
        <GlassCard className="relative overflow-hidden min-h-[400px] flex items-center justify-center border border-neon-blue/10">
          {/* Grid overlay */}
          <div className="absolute inset-0 opacity-10" style={{
            backgroundImage: 'linear-gradient(rgba(0,212,255,0.3) 1px, transparent 1px), linear-gradient(90deg, rgba(0,212,255,0.3) 1px, transparent 1px)',
            backgroundSize: '40px 40px',
          }} />

          {/* Gradient orbs */}
          <div className="absolute top-1/4 left-1/3 w-64 h-64 rounded-full bg-neon-blue/5 blur-[80px]" />
          <div className="absolute bottom-1/4 right-1/3 w-48 h-48 rounded-full bg-neon-purple/5 blur-[80px]" />

          {/* Running path */}
          {isRunning && (
            <motion.div
              initial={{ pathLength: 0 }}
              animate={{ pathLength: 1 }}
              className="absolute inset-0"
            >
              <svg className="w-full h-full absolute inset-0" viewBox="0 0 800 400">
                <motion.path
                  d="M 100 350 Q 200 100 400 200 Q 600 300 700 50"
                  fill="none"
                  stroke="url(#neonGradient)"
                  strokeWidth="3"
                  strokeLinecap="round"
                  initial={{ pathLength: 0 }}
                  animate={{ pathLength: distance / 10 }}
                  transition={{ duration: 1 }}
                />
                <defs>
                  <linearGradient id="neonGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                    <stop offset="0%" stopColor="#00d4ff" />
                    <stop offset="50%" stopColor="#a855f7" />
                    <stop offset="100%" stopColor="#ff2d9b" />
                  </linearGradient>
                </defs>
              </svg>
            </motion.div>
          )}

          {/* Dino runner */}
          <motion.div
            animate={isRunning && !isPaused ? {
              x: [0, 30, 0, -30, 0],
              y: [0, -15, 0, -10, 0],
            } : { y: [0, -5, 0] }}
            transition={{ duration: isRunning ? 0.8 : 3, repeat: Infinity }}
            className="relative z-10 text-center"
          >
            <div className="text-8xl mb-4 select-none">
              {isRunning && !isPaused ? '🐲' : '🦖'}
            </div>
            {isRunning && !isPaused && (
              <>
                {/* Neon trail */}
                <motion.div
                  animate={{ opacity: [0.5, 0, 0.5], x: [-10, -50] }}
                  transition={{ duration: 0.5, repeat: Infinity }}
                  className="absolute top-1/2 -left-8 w-16 h-1 bg-gradient-to-l from-neon-cyan to-transparent rounded-full blur-sm"
                />
                <motion.div
                  animate={{ opacity: [0.3, 0, 0.3], x: [-20, -60] }}
                  transition={{ duration: 0.7, repeat: Infinity }}
                  className="absolute top-1/2 mt-2 -left-12 w-20 h-0.5 bg-gradient-to-l from-neon-blue to-transparent rounded-full blur-sm"
                />
              </>
            )}
            {!isRunning && (
              <p className="text-sm text-white/30">Tap Start to begin your run</p>
            )}
          </motion.div>

          {/* Corner HUD elements */}
          <div className="absolute top-4 left-4 text-xs font-mono text-neon-blue/60">
            <div>LAT: 37.7749°</div>
            <div>LNG: -122.4194°</div>
          </div>
          <div className="absolute top-4 right-4 text-xs font-mono text-neon-green/60">
            <div>GPS: ACTIVE</div>
            <div>SAT: 12/14</div>
          </div>
        </GlassCard>

        {/* AI Message */}
        {isRunning && (
          <motion.div
            key={messageIndex}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="mt-4 text-center"
          >
            <p className="text-sm text-neon-cyan font-medium italic">
              &ldquo;{motivationalMessages[messageIndex]}&rdquo;
            </p>
          </motion.div>
        )}
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
        {[
          { label: 'Duration', value: formatTime(seconds), icon: '⏱️', color: '#00d4ff' },
          { label: 'Distance', value: `${distance.toFixed(2)} km`, icon: '📍', color: '#a855f7' },
          { label: 'Pace', value: `${pace} /km`, icon: '🏃', color: '#39ff14' },
          { label: 'Calories', value: `${calories}`, icon: '🔥', color: '#ff6b35' },
        ].map((stat) => (
          <GlassCard key={stat.label} className="text-center">
            <span className="text-xl block mb-1">{stat.icon}</span>
            <p className="text-2xl font-bold font-display" style={{ color: stat.color }}>
              {stat.value}
            </p>
            <p className="text-xs text-white/40 mt-1">{stat.label}</p>
          </GlassCard>
        ))}
      </div>

      {/* Speed & HR */}
      <div className="grid grid-cols-2 gap-4">
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 mb-1">Current Speed</p>
          <p className="text-4xl font-bold font-display text-neon-cyan">{speed}</p>
          <p className="text-xs text-white/30">km/h</p>
        </GlassCard>
        <GlassCard className="text-center">
          <p className="text-xs text-white/40 mb-1">Heart Rate</p>
          <motion.p
            animate={isRunning ? { scale: [1, 1.05, 1] } : undefined}
            transition={{ duration: 0.8, repeat: Infinity }}
            className="text-4xl font-bold font-display text-neon-pink"
          >
            {isRunning ? 120 + Math.floor(Math.random() * 30) : 72}
          </motion.p>
          <p className="text-xs text-white/30">bpm</p>
        </GlassCard>
      </div>

      {/* Controls */}
      <div className="flex items-center justify-center gap-4">
        {!isRunning ? (
          <GlowButton size="lg" onClick={() => setIsRunning(true)}>
            ▶️ Start Run
          </GlowButton>
        ) : (
          <>
            <GlowButton
              variant="secondary"
              size="lg"
              onClick={() => setIsPaused(!isPaused)}
            >
              {isPaused ? '▶️ Resume' : '⏸️ Pause'}
            </GlowButton>
            <GlowButton
              variant="danger"
              size="lg"
              onClick={() => {
                setIsRunning(false);
                setIsPaused(false);
                setSeconds(0);
                setDistance(0);
              }}
            >
              ⏹️ Stop
            </GlowButton>
          </>
        )}
      </div>
    </div>
  );
}
