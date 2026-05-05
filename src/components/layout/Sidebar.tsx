'use client';

import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { motion } from 'framer-motion';
import {
  LayoutDashboard, Dna, Activity, Users, Trophy,
  ShoppingBag, User, Settings, X, Menu
} from 'lucide-react';
import { useState } from 'react';

const iconMap: Record<string, React.ElementType> = {
  LayoutDashboard, Dna, Activity, Users, Trophy,
  ShoppingBag, User, Settings,
};

const links = [
  { href: '/dashboard', label: 'Dashboard', icon: 'LayoutDashboard' },
  { href: '/evolution', label: 'Evolution', icon: 'Dna' },
  { href: '/run', label: 'Run', icon: 'Activity' },
  { href: '/social', label: 'Social', icon: 'Users' },
  { href: '/leaderboard', label: 'Ranks', icon: 'Trophy' },
  { href: '/shop', label: 'Shop', icon: 'ShoppingBag' },
  { href: '/profile', label: 'Profile', icon: 'User' },
  { href: '/settings', label: 'Settings', icon: 'Settings' },
];

export default function Sidebar() {
  const pathname = usePathname();
  const [mobileOpen, setMobileOpen] = useState(false);

  const SidebarContent = () => (
    <div className="flex flex-col h-full">
      {/* Logo */}
      <Link href="/" className="flex items-center gap-3 px-5 py-6 group">
        <motion.span
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-3xl"
        >
          🦖
        </motion.span>
        <span className="text-xl font-bold font-display gradient-text">DinoFit</span>
      </Link>

      {/* Nav Links */}
      <nav className="flex-1 px-3 space-y-1">
        {links.map((link) => {
          const Icon = iconMap[link.icon];
          const isActive = pathname === link.href;

          return (
            <Link key={link.href} href={link.href} onClick={() => setMobileOpen(false)}>
              <motion.div
                whileHover={{ x: 4 }}
                className={`
                  flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium
                  transition-all duration-200
                  ${isActive
                    ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 text-white border border-neon-blue/20'
                    : 'text-white/50 hover:text-white hover:bg-white/5'
                  }
                `}
              >
                {Icon && <Icon size={18} className={isActive ? 'text-neon-blue' : ''} />}
                <span>{link.label}</span>
                {isActive && (
                  <motion.div
                    layoutId="sidebar-active"
                    className="ml-auto w-1.5 h-1.5 rounded-full bg-neon-blue shadow-[0_0_8px_rgba(0,212,255,0.8)]"
                  />
                )}
              </motion.div>
            </Link>
          );
        })}
      </nav>

      {/* User quick info */}
      <div className="p-4 mx-3 mb-4 glass rounded-xl">
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-sm">
            🦖
          </div>
          <div className="flex-1 min-w-0">
            <p className="text-sm font-semibold text-white truncate">Alex Storm</p>
            <p className="text-xs text-white/40">Level 24</p>
          </div>
        </div>
      </div>
    </div>
  );

  return (
    <>
      {/* Mobile toggle */}
      <button
        onClick={() => setMobileOpen(true)}
        className="lg:hidden fixed top-4 left-4 z-50 p-2 glass rounded-xl text-white"
      >
        <Menu size={20} />
      </button>

      {/* Mobile overlay */}
      {mobileOpen && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setMobileOpen(false)}
          className="lg:hidden fixed inset-0 bg-black/60 backdrop-blur-sm z-40"
        />
      )}

      {/* Mobile sidebar */}
      <motion.aside
        initial={{ x: -280 }}
        animate={{ x: mobileOpen ? 0 : -280 }}
        transition={{ type: 'spring', stiffness: 300, damping: 30 }}
        className="lg:hidden fixed top-0 left-0 bottom-0 w-[260px] bg-surface-800 border-r border-white/5 z-50 overflow-y-auto"
      >
        <button
          onClick={() => setMobileOpen(false)}
          className="absolute top-4 right-4 p-1 text-white/50 hover:text-white"
        >
          <X size={18} />
        </button>
        <SidebarContent />
      </motion.aside>

      {/* Desktop sidebar */}
      <aside className="hidden lg:block fixed top-0 left-0 bottom-0 w-[240px] bg-surface-800/50 border-r border-white/5 overflow-y-auto no-scrollbar">
        <SidebarContent />
      </aside>
    </>
  );
}
