'use client';

import { motion, AnimatePresence } from 'framer-motion';
import { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import NeonBadge from '@/components/ui/NeonBadge';
import GlowButton from '@/components/ui/GlowButton';
import { mockShopItems } from '@/lib/mock-data';
import { SHOP_CATEGORIES, RARITY_COLORS } from '@/lib/constants';
import { Coins, ShoppingCart, Sparkles, Filter } from 'lucide-react';

export default function ShopPage() {
  const [activeCategory, setActiveCategory] = useState('All');
  const [selectedItem, setSelectedItem] = useState(mockShopItems[2]); // Default selection

  const filteredItems = activeCategory === 'All' 
    ? mockShopItems 
    : mockShopItems.filter(item => item.category === activeCategory);

  return (
    <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Left & Middle: Shop Catalog */}
      <div className="lg:col-span-2 space-y-6">
        {/* Header */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
          <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
            <h1 className="text-3xl font-bold font-display text-white">
              Cyber <span className="gradient-text">Shop</span>
            </h1>
            <p className="text-sm text-white/40 mt-1">Upgrade your companion with premium gear</p>
          </motion.div>

          <GlassCard className="flex items-center gap-3 py-2 px-4 border-neon-blue/20">
            <div className="text-neon-blue"><Coins size={20} /></div>
            <div>
              <p className="text-xs text-white/40">Your Balance</p>
              <p className="text-lg font-bold font-display text-white">4,850 <span className="text-xs text-neon-blue">DF</span></p>
            </div>
          </GlassCard>
        </div>

        {/* Categories */}
        <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
          {['All', ...SHOP_CATEGORIES].map((cat) => (
            <motion.button
              key={cat}
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.95 }}
              onClick={() => setActiveCategory(cat)}
              className={`px-5 py-2.5 rounded-xl border transition-all whitespace-nowrap text-sm font-semibold ${
                activeCategory === cat
                  ? 'bg-gradient-to-r from-neon-blue/20 to-neon-purple/20 border-neon-blue/40 text-white'
                  : 'glass border-white/5 text-white/40 hover:text-white/70'
              }`}
            >
              {cat}
            </motion.button>
          ))}
        </div>

        {/* Item Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          <AnimatePresence mode="popLayout">
            {filteredItems.map((item, i) => (
              <motion.div
                key={item.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3, delay: i * 0.05 }}
              >
                <GlassCard 
                  onClick={() => setSelectedItem(item)}
                  className={`h-full relative group transition-all duration-300 border ${
                    selectedItem.id === item.id 
                      ? 'border-neon-blue shadow-[0_0_20px_rgba(0,212,255,0.2)]' 
                      : 'border-white/5 hover:border-white/20'
                  }`}
                >
                  <div className="absolute top-2 right-2">
                    <div 
                      className="w-2 h-2 rounded-full shadow-[0_0_8px_currentColor]"
                      style={{ color: RARITY_COLORS[item.rarity] }}
                    />
                  </div>

                  <div className="text-center py-4">
                    <motion.div 
                      whileHover={{ scale: 1.2, rotate: 10 }}
                      className="text-5xl mb-4 h-16 flex items-center justify-center"
                    >
                      {item.image}
                    </motion.div>
                    <h3 className="text-sm font-bold text-white truncate px-2">{item.name}</h3>
                    <p className="text-[10px] text-white/40 mb-3">{item.category}</p>
                    <div className="flex items-center justify-center gap-1.5 font-display text-sm text-neon-cyan">
                      <Coins size={12} /> {item.price.toLocaleString()}
                    </div>
                  </div>

                  {selectedItem.id === item.id && (
                    <motion.div 
                      layoutId="selected-border"
                      className="absolute inset-0 rounded-2xl border-2 border-neon-blue/50 pointer-events-none"
                    />
                  )}
                </GlassCard>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      </div>

      {/* Right Column: Preview Panel */}
      <div className="space-y-6">
        <GlassCard className="sticky top-8 lg:mt-20 overflow-hidden" glow="purple">
          {/* Preview Dino */}
          <div className="text-center py-8 relative">
            <div className="absolute inset-0 bg-gradient-to-b from-transparent via-neon-purple/5 to-transparent pointer-events-none" />
            
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4, repeat: Infinity }}
              className="text-[120px] mb-6 relative z-10"
            >
              🦖
              {/* Accessory Preview Overlay */}
              <motion.div 
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                key={selectedItem.id}
                className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-40 blur-[1px]"
              >
                {selectedItem.image}
              </motion.div>
            </motion.div>
            
            <div className="relative z-10 space-y-2">
              <h2 className="text-2xl font-bold font-display text-white">Zephyr</h2>
              <p className="text-xs text-white/40 italic">&ldquo;Wait, is that for me?&rdquo;</p>
            </div>
          </div>

          {/* Item Details */}
          <div className="p-6 pt-0 space-y-4">
            <div className="border-t border-white/5 pt-4">
              <div className="flex items-center justify-between mb-2">
                <span className="text-xs text-white/40 uppercase tracking-widest">Rarity</span>
                <span className="text-xs font-bold uppercase" style={{ color: RARITY_COLORS[selectedItem.rarity] }}>
                  {selectedItem.rarity}
                </span>
              </div>
              <h3 className="text-xl font-bold text-white mb-2">{selectedItem.name}</h3>
              <p className="text-sm text-white/60 leading-relaxed">
                {selectedItem.description}
              </p>
            </div>

            <div className="space-y-3">
              <GlowButton className="w-full" size="lg">
                <ShoppingCart size={18} /> Buy for {selectedItem.price.toLocaleString()} DF
              </GlowButton>
              <button className="w-full py-3 rounded-xl border border-white/10 text-white/40 hover:text-white/70 text-sm transition-all flex items-center justify-center gap-2">
                <Sparkles size={16} /> Preview on Alpha Form
              </button>
            </div>
          </div>
        </GlassCard>
      </div>
    </div>
  );
}
