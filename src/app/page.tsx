'use client';

import { motion, useScroll, useTransform } from 'framer-motion';
import Link from 'next/link';
import NavBar from '@/components/layout/NavBar';
import Footer from '@/components/layout/Footer';
import ParticleBackground from '@/components/ui/ParticleBackground';
import GlowButton from '@/components/ui/GlowButton';

const fadeInUp = {
  initial: { opacity: 0, y: 40 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, margin: '-100px' },
  transition: { duration: 0.7 },
};

const stagger = {
  initial: { opacity: 0, y: 30 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true },
};

export default function LandingPage() {
  const { scrollYProgress } = useScroll();
  const bgY = useTransform(scrollYProgress, [0, 1], [0, -200]);

  return (
    <div className="min-h-screen bg-surface-900 overflow-hidden">
      <ParticleBackground count={60} />
      <NavBar />

      {/* ===== HERO SECTION ===== */}
      <section className="relative min-h-screen flex items-center justify-center pt-16">
        {/* Gradient orbs */}
        <motion.div style={{ y: bgY }} className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/4 left-1/4 w-[500px] h-[500px] rounded-full bg-neon-blue/10 blur-[120px]" />
          <div className="absolute bottom-1/4 right-1/4 w-[400px] h-[400px] rounded-full bg-neon-purple/10 blur-[120px]" />
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] rounded-full bg-neon-pink/5 blur-[150px]" />
        </motion.div>

        <div className="relative z-10 max-w-6xl mx-auto px-6 text-center">
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.2 }}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-full glass border border-neon-blue/20 mb-8"
          >
            <span className="w-2 h-2 rounded-full bg-neon-green animate-pulse" />
            <span className="text-sm text-white/70">AI-Powered Fitness Revolution</span>
          </motion.div>

          {/* Hero Headline */}
          <motion.h1
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.4, duration: 0.8 }}
            className="text-5xl md:text-7xl lg:text-8xl font-bold font-display leading-tight mb-6"
          >
            <span className="text-white">Your fitness powers</span>
            <br />
            <span className="gradient-text">a living AI companion</span>
          </motion.h1>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.6 }}
            className="text-lg md:text-xl text-white/50 max-w-2xl mx-auto mb-10"
          >
            Raise a virtual dinosaur that evolves based on your real-world activity.
            Run, train, streak — and watch your companion transform.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link href="/signup">
              <GlowButton size="lg">
                🚀 Start Your Journey
              </GlowButton>
            </Link>
            <Link href="/dashboard">
              <GlowButton variant="secondary" size="lg">
                🦖 Meet Your Dino
              </GlowButton>
            </Link>
            <Link href="/social">
              <GlowButton variant="ghost" size="lg">
                🐺 Join the Pack
              </GlowButton>
            </Link>
          </motion.div>

          {/* Dino Hero */}
          <motion.div
            initial={{ opacity: 0, scale: 0.5 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 1, type: 'spring', stiffness: 100 }}
            className="mt-16 relative"
          >
            <motion.div
              animate={{ y: [0, -20, 0] }}
              transition={{ duration: 4, repeat: Infinity, ease: 'easeInOut' }}
              className="text-[150px] md:text-[200px] select-none"
            >
              🐲
            </motion.div>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-64 h-8 bg-neon-blue/20 rounded-full blur-2xl" />
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 2, repeat: Infinity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
        >
          <span className="text-xs text-white/30">Scroll to explore</span>
          <div className="w-6 h-10 rounded-full border border-white/20 flex items-start justify-center p-2">
            <motion.div
              animate={{ y: [0, 12, 0] }}
              transition={{ duration: 1.5, repeat: Infinity }}
              className="w-1.5 h-1.5 rounded-full bg-neon-blue"
            />
          </div>
        </motion.div>
      </section>

      {/* ===== FEATURES SECTION ===== */}
      <section id="features" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
              More than a <span className="gradient-text">fitness app</span>
            </h2>
            <p className="text-lg text-white/40 max-w-xl mx-auto">
              DinoFit combines AI companionship, gamification, and social fitness into one addictive experience.
            </p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                icon: '🧬',
                title: 'Evolution System',
                desc: '7 evolution stages from Hatchling to Mythic. Your activity drives real transformation.',
                color: 'from-neon-blue/20 to-neon-purple/20',
                border: 'border-neon-blue/20',
              },
              {
                icon: '🏃',
                title: 'Smart Tracking',
                desc: 'Steps, runs, workouts — everything counts. Your dino reacts to every move you make.',
                color: 'from-neon-green/20 to-neon-cyan/20',
                border: 'border-neon-green/20',
              },
              {
                icon: '🏆',
                title: 'Compete & Connect',
                desc: 'Leaderboards, factions, and a social feed. Show off your evolved dino to the world.',
                color: 'from-neon-pink/20 to-neon-orange/20',
                border: 'border-neon-pink/20',
              },
              {
                icon: '🎨',
                title: 'Deep Customization',
                desc: 'Cybernetic upgrades, rare skins, aura effects. Make your dino truly unique.',
                color: 'from-neon-purple/20 to-neon-pink/20',
                border: 'border-neon-purple/20',
              },
              {
                icon: '🔥',
                title: 'Streak Rewards',
                desc: 'Daily streaks multiply XP and unlock exclusive content. Never break the chain.',
                color: 'from-neon-orange/20 to-yellow-500/20',
                border: 'border-neon-orange/20',
              },
              {
                icon: '🤖',
                title: 'AI Companion',
                desc: 'Your dino has a personality powered by AI. It motivates, reacts, and grows with you.',
                color: 'from-neon-cyan/20 to-neon-blue/20',
                border: 'border-neon-cyan/20',
              },
            ].map((feature, i) => (
              <motion.div
                key={feature.title}
                {...stagger}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                whileHover={{ y: -8, scale: 1.02 }}
                className={`glass rounded-2xl p-8 border ${feature.border} relative overflow-hidden group cursor-default`}
              >
                <div className={`absolute inset-0 bg-gradient-to-br ${feature.color} opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
                <div className="relative z-10">
                  <span className="text-4xl mb-4 block">{feature.icon}</span>
                  <h3 className="text-xl font-bold text-white mb-2">{feature.title}</h3>
                  <p className="text-sm text-white/50 leading-relaxed">{feature.desc}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== EVOLUTION PREVIEW ===== */}
      <section id="evolution" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
              Watch your dino <span className="text-neon-cyan text-glow-blue">evolve</span>
            </h2>
            <p className="text-lg text-white/40">From a tiny hatchling to a mythic beast.</p>
          </motion.div>

          {/* Evolution Timeline */}
          <div className="flex flex-wrap justify-center gap-4 md:gap-8">
            {[
              { stage: 'Hatchling', emoji: '🥚', color: '#39ff14', xp: '0' },
              { stage: 'Juvenile', emoji: '🦎', color: '#00d4ff', xp: '500' },
              { stage: 'Adolescent', emoji: '🦖', color: '#a855f7', xp: '1.5K' },
              { stage: 'Adult', emoji: '🐲', color: '#ff2d9b', xp: '3.5K' },
              { stage: 'Alpha', emoji: '🐉', color: '#ff6b35', xp: '7K' },
              { stage: 'Legendary', emoji: '✨🐉✨', color: '#ffd700', xp: '15K' },
              { stage: 'Mythic', emoji: '🌟🐉🌟', color: '#ffffff', xp: '30K' },
            ].map((s, i) => (
              <motion.div
                key={s.stage}
                {...stagger}
                transition={{ delay: i * 0.1 }}
                whileHover={{ scale: 1.1, y: -10 }}
                className="flex flex-col items-center gap-3 group cursor-default"
              >
                <motion.div
                  animate={{ y: [0, -8, 0] }}
                  transition={{ duration: 3, delay: i * 0.3, repeat: Infinity }}
                  className="w-20 h-20 md:w-24 md:h-24 rounded-2xl glass flex items-center justify-center text-3xl md:text-4xl border transition-all duration-300"
                  style={{ borderColor: `${s.color}30` }}
                >
                  {s.emoji}
                </motion.div>
                <span className="text-xs font-semibold" style={{ color: s.color }}>{s.stage}</span>
                <span className="text-[10px] text-white/30">{s.xp} XP</span>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== SOCIAL PREVIEW ===== */}
      <section id="social" className="relative py-32 px-6">
        <div className="max-w-6xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
              Join the <span className="text-neon-pink text-glow-pink">pack</span>
            </h2>
            <p className="text-lg text-white/40">Share runs, flex evolutions, compete with friends.</p>
          </motion.div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            {[
              { user: 'DragonSlayer99', text: 'Just hit a 67-day streak! 🔥', likes: 342, emoji: '🐉' },
              { user: 'NeonRunner', text: 'Morning 10K — new PB! 🏃‍♂️', likes: 156, emoji: '⚡' },
              { user: 'CyberFit_X', text: 'EVOLUTION UNLOCKED! Alpha form! 🧬', likes: 521, emoji: '🦾' },
            ].map((post, i) => (
              <motion.div
                key={post.user}
                {...stagger}
                transition={{ delay: i * 0.15 }}
                whileHover={{ y: -6 }}
                className="glass rounded-2xl p-6 border border-white/5"
              >
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-lg">
                    {post.emoji}
                  </div>
                  <div>
                    <p className="text-sm font-semibold text-white">{post.user}</p>
                    <p className="text-xs text-white/30">2h ago</p>
                  </div>
                </div>
                <p className="text-sm text-white/70 mb-4">{post.text}</p>
                <div className="flex items-center gap-4 text-xs text-white/40">
                  <span>❤️ {post.likes}</span>
                  <span>💬 12</span>
                  <span>🔄 Share</span>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* ===== LEADERBOARD PREVIEW ===== */}
      <section id="leaderboard" className="relative py-32 px-6">
        <div className="max-w-4xl mx-auto">
          <motion.div {...fadeInUp} className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold font-display text-white mb-4">
              Climb the <span className="text-neon-orange" style={{ textShadow: '0 0 20px rgba(255,107,53,0.5)' }}>ranks</span>
            </h2>
            <p className="text-lg text-white/40">Compete globally. Earn legendary rewards.</p>
          </motion.div>

          <motion.div {...fadeInUp} className="glass rounded-2xl p-6 border border-white/5">
            {[
              { rank: 1, name: 'DragonSlayer99', steps: '18,420', medal: '🥇' },
              { rank: 2, name: 'NeonRunner', steps: '16,890', medal: '🥈' },
              { rank: 3, name: 'CyberFit_X', steps: '15,340', medal: '🥉' },
              { rank: 4, name: 'PixelHunter', steps: '14,200', medal: '' },
              { rank: 5, name: 'VoidWalker', steps: '13,780', medal: '' },
            ].map((entry, i) => (
              <motion.div
                key={entry.rank}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`flex items-center gap-4 py-4 ${i < 4 ? 'border-b border-white/5' : ''}`}
              >
                <span className={`text-lg font-bold font-display w-8 text-center ${i < 3 ? 'text-neon-blue' : 'text-white/40'}`}>
                  {entry.medal || `#${entry.rank}`}
                </span>
                <div className="w-8 h-8 rounded-full bg-gradient-to-br from-neon-purple/30 to-neon-blue/30 flex items-center justify-center text-sm">
                  🦖
                </div>
                <span className="flex-1 font-medium text-white">{entry.name}</span>
                <span className="text-sm text-neon-cyan font-mono">{entry.steps} steps</span>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* ===== FINAL CTA ===== */}
      <section className="relative py-32 px-6">
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[800px] rounded-full bg-neon-purple/5 blur-[200px]" />
        </div>
        <motion.div
          {...fadeInUp}
          className="max-w-3xl mx-auto text-center relative z-10"
        >
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 3, repeat: Infinity }}
            className="text-7xl mb-8"
          >
            🦖
          </motion.div>
          <h2 className="text-4xl md:text-6xl font-bold font-display text-white mb-6">
            Ready to raise your
            <br />
            <span className="gradient-text">AI companion?</span>
          </h2>
          <p className="text-lg text-white/40 mb-10 max-w-lg mx-auto">
            Join thousands of trainers building healthier habits through the power of emotional AI companionship.
          </p>
          <Link href="/signup">
            <GlowButton size="lg">
              🚀 Start Your Journey — It&apos;s Free
            </GlowButton>
          </Link>
        </motion.div>
      </section>

      <Footer />
    </div>
  );
}
