'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import GlowButton from '@/components/ui/GlowButton';
import ParticleBackground from '@/components/ui/ParticleBackground';

export default function LoginPage() {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');

  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center p-6 relative">
      <ParticleBackground count={30} />

      {/* Background orbs */}
      <div className="absolute top-1/3 left-1/4 w-[400px] h-[400px] rounded-full bg-neon-blue/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 right-1/4 w-[300px] h-[300px] rounded-full bg-neon-purple/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30, scale: 0.95 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.6 }}
        className="relative z-10 w-full max-w-md"
      >
        {/* Logo */}
        <div className="text-center mb-8">
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-6xl mb-4"
          >
            🦖
          </motion.div>
          <h1 className="text-3xl font-bold font-display gradient-text mb-2">Welcome Back</h1>
          <p className="text-sm text-white/40">Your dino misses you!</p>
        </div>

        {/* Form */}
        <div className="glass rounded-2xl p-8 border border-white/5">
          <div className="space-y-5">
            <div>
              <label className="text-sm text-white/60 mb-2 block">Email</label>
              <input
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="trainer@dinofit.com"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 focus:shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-all"
              />
            </div>
            <div>
              <label className="text-sm text-white/60 mb-2 block">Password</label>
              <input
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 focus:shadow-[0_0_20px_rgba(0,212,255,0.1)] transition-all"
              />
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-white/40 cursor-pointer">
                <input type="checkbox" className="rounded accent-neon-blue" />
                Remember me
              </label>
              <a href="#" className="text-neon-blue/70 hover:text-neon-blue transition-colors">
                Forgot password?
              </a>
            </div>

            <Link href="/dashboard">
              <GlowButton className="w-full" size="lg">
                Log In
              </GlowButton>
            </Link>
          </div>

          {/* Divider */}
          <div className="flex items-center gap-4 my-6">
            <div className="flex-1 h-px bg-white/10" />
            <span className="text-xs text-white/30">or continue with</span>
            <div className="flex-1 h-px bg-white/10" />
          </div>

          {/* Social Login */}
          <div className="grid grid-cols-2 gap-3">
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <span>🔵</span> Google
            </button>
            <button className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-sm text-white/60 hover:bg-white/10 hover:text-white transition-all">
              <span>🍎</span> Apple
            </button>
          </div>
        </div>

        {/* Sign up link */}
        <p className="text-center text-sm text-white/40 mt-6">
          New trainer?{' '}
          <Link href="/signup" className="text-neon-blue hover:text-neon-cyan transition-colors">
            Create an account
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
