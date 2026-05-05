'use client';

import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { useState } from 'react';
import GlowButton from '@/components/ui/GlowButton';
import ParticleBackground from '@/components/ui/ParticleBackground';
import { DINO_SPECIES } from '@/lib/constants';

export default function SignupPage() {
  const [step, setStep] = useState(1);
  const [selectedDino, setSelectedDino] = useState('');
  const [dinoName, setDinoName] = useState('');

  return (
    <div className="min-h-screen bg-surface-900 flex items-center justify-center p-6 relative">
      <ParticleBackground count={30} />
      <div className="absolute top-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neon-purple/10 blur-[120px] pointer-events-none" />
      <div className="absolute bottom-1/3 left-1/3 w-[300px] h-[300px] rounded-full bg-neon-cyan/10 blur-[120px] pointer-events-none" />

      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative z-10 w-full max-w-lg"
      >
        {/* Progress */}
        <div className="flex items-center justify-center gap-2 mb-8">
          {[1, 2, 3].map((s) => (
            <div key={s} className="flex items-center gap-2">
              <div className={`w-8 h-8 rounded-full flex items-center justify-center text-sm font-bold transition-all duration-300 ${
                step >= s
                  ? 'bg-gradient-to-r from-neon-blue to-neon-purple text-white shadow-[0_0_15px_rgba(0,212,255,0.4)]'
                  : 'bg-white/5 text-white/30'
              }`}>
                {s}
              </div>
              {s < 3 && <div className={`w-12 h-0.5 transition-all duration-300 ${step > s ? 'bg-neon-blue' : 'bg-white/10'}`} />}
            </div>
          ))}
        </div>

        <AnimatePresence mode="wait">
          {/* Step 1: Account Info */}
          {step === 1 && (
            <motion.div
              key="step1"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="glass rounded-2xl p-8 border border-white/5"
            >
              <h2 className="text-2xl font-bold font-display text-white mb-2">Create Your Account</h2>
              <p className="text-sm text-white/40 mb-6">Begin your evolution journey</p>

              <div className="space-y-4">
                <div>
                  <label className="text-sm text-white/60 mb-2 block">Username</label>
                  <input
                    type="text"
                    placeholder="CyberTrainer_X"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60 mb-2 block">Email</label>
                  <input
                    type="email"
                    placeholder="trainer@dinofit.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-all"
                  />
                </div>
                <div>
                  <label className="text-sm text-white/60 mb-2 block">Password</label>
                  <input
                    type="password"
                    placeholder="••••••••"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white placeholder:text-white/20 focus:outline-none focus:border-neon-blue/50 transition-all"
                  />
                </div>

                <GlowButton className="w-full" size="lg" onClick={() => setStep(2)}>
                  Continue →
                </GlowButton>
              </div>
            </motion.div>
          )}

          {/* Step 2: Choose Dino */}
          {step === 2 && (
            <motion.div
              key="step2"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="glass rounded-2xl p-8 border border-white/5"
            >
              <h2 className="text-2xl font-bold font-display text-white mb-2">Choose Your Companion</h2>
              <p className="text-sm text-white/40 mb-6">Select your dinosaur species</p>

              <div className="grid grid-cols-1 gap-3">
                {DINO_SPECIES.map((dino) => (
                  <motion.button
                    key={dino.id}
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                    onClick={() => setSelectedDino(dino.id)}
                    className={`flex items-center gap-4 p-4 rounded-xl text-left transition-all duration-300 ${
                      selectedDino === dino.id
                        ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border border-neon-blue/30 shadow-[0_0_20px_rgba(0,212,255,0.15)]'
                        : 'bg-white/5 border border-white/5 hover:bg-white/10'
                    }`}
                  >
                    <span className="text-3xl">{dino.emoji}</span>
                    <div>
                      <p className="font-semibold text-white">{dino.name}</p>
                      <p className="text-xs text-white/40">{dino.description}</p>
                    </div>
                    {selectedDino === dino.id && (
                      <motion.span
                        initial={{ scale: 0 }}
                        animate={{ scale: 1 }}
                        className="ml-auto text-neon-blue"
                      >
                        ✓
                      </motion.span>
                    )}
                  </motion.button>
                ))}
              </div>

              <div className="flex gap-3 mt-6">
                <GlowButton variant="ghost" onClick={() => setStep(1)}>← Back</GlowButton>
                <GlowButton className="flex-1" onClick={() => setStep(3)} disabled={!selectedDino}>
                  Continue →
                </GlowButton>
              </div>
            </motion.div>
          )}

          {/* Step 3: Name Dino */}
          {step === 3 && (
            <motion.div
              key="step3"
              initial={{ opacity: 0, x: 50 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -50 }}
              className="glass rounded-2xl p-8 border border-white/5 text-center"
            >
              <motion.div
                animate={{ y: [0, -15, 0] }}
                transition={{ duration: 3, repeat: Infinity }}
                className="text-8xl mb-6"
              >
                {DINO_SPECIES.find((d) => d.id === selectedDino)?.emoji || '🦖'}
              </motion.div>

              <h2 className="text-2xl font-bold font-display text-white mb-2">Name Your Companion</h2>
              <p className="text-sm text-white/40 mb-6">Give your dino a name it will carry forever</p>

              <input
                type="text"
                value={dinoName}
                onChange={(e) => setDinoName(e.target.value)}
                placeholder="Enter a name..."
                className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white text-center text-lg placeholder:text-white/20 focus:outline-none focus:border-neon-purple/50 transition-all mb-6"
              />

              {dinoName && (
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="text-sm text-neon-cyan mb-6"
                >
                  &ldquo;{dinoName} is excited to meet you!&rdquo; 💖
                </motion.p>
              )}

              <div className="flex gap-3">
                <GlowButton variant="ghost" onClick={() => setStep(2)}>← Back</GlowButton>
                <Link href="/dashboard" className="flex-1">
                  <GlowButton className="w-full" size="lg">
                    🚀 Begin Your Journey
                  </GlowButton>
                </Link>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Login link */}
        <p className="text-center text-sm text-white/40 mt-6">
          Already a trainer?{' '}
          <Link href="/login" className="text-neon-blue hover:text-neon-cyan transition-colors">
            Log in
          </Link>
        </p>
      </motion.div>
    </div>
  );
}
