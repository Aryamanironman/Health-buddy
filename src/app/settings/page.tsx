'use client';

import { motion } from 'framer-motion';
import GlassCard from '@/components/ui/GlassCard';
import GlowButton from '@/components/ui/GlowButton';
import NeonBadge from '@/components/ui/NeonBadge';
import { User, Bell, Shield, Smartphone, Palette, Globe, LogOut } from 'lucide-react';

export default function SettingsPage() {
  return (
    <div className="max-w-4xl mx-auto space-y-8">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display text-white">
          System <span className="gradient-text">Settings</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">Configure your trainer profile and experience</p>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        {/* Side Nav */}
        <div className="md:col-span-1 space-y-1">
          {[
            { label: 'Account', icon: User, active: true },
            { label: 'Notifications', icon: Bell },
            { label: 'Security', icon: Shield },
            { label: 'Devices', icon: Smartphone },
            { label: 'Appearance', icon: Palette },
            { label: 'Privacy', icon: Globe },
          ].map((item) => (
            <button
              key={item.label}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium transition-all ${
                item.active 
                  ? 'bg-neon-blue/10 text-neon-blue border border-neon-blue/20' 
                  : 'text-white/40 hover:text-white/70 hover:bg-white/5'
              }`}
            >
              <item.icon size={18} />
              {item.label}
            </button>
          ))}
          <div className="pt-4 mt-4 border-t border-white/5">
            <button className="w-full flex items-center gap-3 px-4 py-3 rounded-xl text-sm font-medium text-neon-pink hover:bg-neon-pink/5 transition-all">
              <LogOut size={18} />
              Log Out
            </button>
          </div>
        </div>

        {/* Content Area */}
        <div className="md:col-span-3 space-y-6">
          <GlassCard>
            <h3 className="text-lg font-bold font-display text-white mb-6">Profile Settings</h3>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div className="space-y-4">
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Display Name</label>
                  <input
                    type="text"
                    defaultValue="Alex Storm"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neon-blue/50 transition-all text-sm"
                  />
                </div>
                <div>
                  <label className="text-xs text-white/40 uppercase tracking-widest mb-2 block">Email Address</label>
                  <input
                    type="email"
                    defaultValue="alex@neon-sector.com"
                    className="w-full px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white focus:outline-none focus:border-neon-blue/50 transition-all text-sm"
                  />
                </div>
              </div>
              <div className="flex flex-col items-center justify-center p-6 border-2 border-dashed border-white/5 rounded-2xl">
                <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-3xl mb-4">
                  🦖
                </div>
                <button className="text-xs text-neon-blue hover:underline font-semibold">Change Avatar</button>
              </div>
            </div>
            <div className="mt-8 flex justify-end">
              <GlowButton>Save Changes</GlowButton>
            </div>
          </GlassCard>

          <GlassCard>
            <h3 className="text-lg font-bold font-display text-white mb-6">Device Sync</h3>
            <div className="space-y-4">
              {[
                { name: 'Apple Health', connected: true, icon: '🍎' },
                { name: 'Google Fit', connected: false, icon: '🤖' },
                { name: 'Strava', connected: true, icon: '🏃' },
              ].map((device) => (
                <div key={device.name} className="flex items-center justify-between p-4 rounded-xl bg-white/3 border border-white/5">
                  <div className="flex items-center gap-4">
                    <span className="text-2xl">{device.icon}</span>
                    <div>
                      <p className="text-sm font-semibold text-white">{device.name}</p>
                      <p className="text-xs text-white/40">{device.connected ? 'Synchronized' : 'Not Connected'}</p>
                    </div>
                  </div>
                  {device.connected ? (
                    <NeonBadge color="green">Connected</NeonBadge>
                  ) : (
                    <button className="text-xs text-neon-blue font-bold hover:underline">Connect</button>
                  )}
                </div>
              ))}
            </div>
          </GlassCard>

          <GlassCard className="border-neon-pink/20">
            <h3 className="text-lg font-bold font-display text-white mb-4">Danger Zone</h3>
            <p className="text-sm text-white/40 mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            <button className="px-6 py-3 rounded-xl border border-neon-pink/30 text-neon-pink text-xs font-bold hover:bg-neon-pink/10 transition-all">
              Delete Account
            </button>
          </GlassCard>
        </div>
      </div>
    </div>
  );
}
