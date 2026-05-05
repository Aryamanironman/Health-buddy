'use client';

import Link from 'next/link';

export default function Footer() {
  return (
    <footer className="border-t border-white/5 bg-surface-900/80 backdrop-blur-xl">
      <div className="max-w-7xl mx-auto px-6 py-16">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mb-12">
          {/* Brand */}
          <div className="col-span-2 md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <span className="text-2xl">🦖</span>
              <span className="text-lg font-bold font-display gradient-text">DinoFit</span>
            </div>
            <p className="text-sm text-white/40 max-w-xs">
              Your fitness powers a living AI companion. Train hard, evolve your dino, dominate the leaderboard.
            </p>
          </div>

          {/* Product */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Product</h4>
            <ul className="space-y-2">
              {['Dashboard', 'Evolution', 'Run Tracking', 'Shop'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/40 hover:text-neon-blue transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Community */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Community</h4>
            <ul className="space-y-2">
              {['Social Feed', 'Leaderboard', 'Factions', 'Events'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/40 hover:text-neon-purple transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Company */}
          <div>
            <h4 className="text-sm font-semibold text-white mb-4">Company</h4>
            <ul className="space-y-2">
              {['About', 'Blog', 'Careers', 'Privacy'].map((item) => (
                <li key={item}>
                  <Link href="#" className="text-sm text-white/40 hover:text-neon-cyan transition-colors">
                    {item}
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="pt-8 border-t border-white/5 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-xs text-white/30">© 2025 DinoFit. All rights reserved.</p>
          <div className="flex items-center gap-4 text-white/30 text-xs">
            <a href="#" className="hover:text-white/60 transition-colors">Terms</a>
            <a href="#" className="hover:text-white/60 transition-colors">Privacy</a>
            <a href="#" className="hover:text-white/60 transition-colors">Cookies</a>
          </div>
        </div>
      </div>
    </footer>
  );
}
