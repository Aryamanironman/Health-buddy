'use client';

import { motion } from 'framer-motion';
import { useState } from 'react';
import GlassCard from '@/components/ui/GlassCard';
import NeonBadge from '@/components/ui/NeonBadge';
import { mockPosts } from '@/lib/mock-data';
import { Heart, MessageCircle, Share2, Bookmark, Sparkles } from 'lucide-react';

const typeColors: Record<string, 'blue' | 'green' | 'pink' | 'gold' | 'purple' | 'cyan' | 'orange'> = {
  achievement: 'gold',
  run: 'green',
  evolution: 'purple',
  milestone: 'pink',
};

export default function SocialPage() {
  const [likedPosts, setLikedPosts] = useState<Set<string>>(new Set());

  const toggleLike = (id: string) => {
    setLikedPosts((prev) => {
      const next = new Set(prev);
      if (next.has(id)) next.delete(id);
      else next.add(id);
      return next;
    });
  };

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      {/* Header */}
      <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }}>
        <h1 className="text-3xl font-bold font-display text-white">
          Social <span className="gradient-text">Feed</span>
        </h1>
        <p className="text-sm text-white/40 mt-1">See what the pack is up to</p>
      </motion.div>

      {/* Create Post */}
      <GlassCard className="border border-white/5">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple to-neon-pink flex items-center justify-center text-lg">
            🦖
          </div>
          <div className="flex-1">
            <div className="px-4 py-3 rounded-xl bg-white/5 border border-white/10 text-white/30 text-sm cursor-text">
              Share your fitness journey...
            </div>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-xl bg-gradient-to-r from-neon-blue to-neon-purple text-white text-sm font-semibold"
          >
            <Sparkles size={16} />
          </motion.button>
        </div>
      </GlassCard>

      {/* Trending */}
      <div className="flex items-center gap-3 overflow-x-auto no-scrollbar pb-2">
        {['🔥 Trending', '🏃 Runs', '🧬 Evolutions', '🏆 Achievements', '📸 Photos'].map((tag) => (
          <motion.button
            key={tag}
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="px-4 py-2 rounded-full glass border border-white/5 text-sm text-white/60 hover:text-white hover:border-neon-blue/30 transition-all whitespace-nowrap"
          >
            {tag}
          </motion.button>
        ))}
      </div>

      {/* Posts */}
      <div className="space-y-4">
        {mockPosts.map((post, i) => {
          const isLiked = likedPosts.has(post.id);

          return (
            <motion.div
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <GlassCard className="border border-white/5 hover:border-white/10 transition-colors">
                {/* Header */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-10 h-10 rounded-full bg-gradient-to-br from-neon-purple/30 to-neon-blue/30 flex items-center justify-center text-lg">
                    {post.user.avatar}
                  </div>
                  <div className="flex-1">
                    <div className="flex items-center gap-2">
                      <span className="font-semibold text-white text-sm">{post.user.name}</span>
                      <NeonBadge color="blue">Lv.{post.user.level}</NeonBadge>
                    </div>
                    <span className="text-xs text-white/30">{post.timestamp}</span>
                  </div>
                  <NeonBadge color={typeColors[post.type] || 'blue'}>
                    {post.type}
                  </NeonBadge>
                </div>

                {/* Content */}
                <p className="text-sm text-white/80 mb-4 leading-relaxed">{post.content}</p>

                {/* Run Stats */}
                {post.stats && (
                  <div className="flex gap-4 mb-4 p-3 rounded-xl bg-white/3 border border-white/5">
                    <div className="text-center">
                      <p className="text-sm font-bold text-neon-cyan font-display">{post.stats.distance}</p>
                      <p className="text-[10px] text-white/30">Distance</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-neon-green font-display">{post.stats.time}</p>
                      <p className="text-[10px] text-white/30">Time</p>
                    </div>
                    <div className="text-center">
                      <p className="text-sm font-bold text-neon-purple font-display">{post.stats.pace}</p>
                      <p className="text-[10px] text-white/30">Pace</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex items-center gap-6 pt-3 border-t border-white/5">
                  <motion.button
                    whileTap={{ scale: 0.8 }}
                    onClick={() => toggleLike(post.id)}
                    className={`flex items-center gap-1.5 text-sm transition-colors ${
                      isLiked ? 'text-neon-pink' : 'text-white/40 hover:text-neon-pink'
                    }`}
                  >
                    <Heart size={16} fill={isLiked ? 'currentColor' : 'none'} />
                    {post.likes + (isLiked ? 1 : 0)}
                  </motion.button>
                  <button className="flex items-center gap-1.5 text-sm text-white/40 hover:text-neon-blue transition-colors">
                    <MessageCircle size={16} />
                    {post.comments}
                  </button>
                  <button className="flex items-center gap-1.5 text-sm text-white/40 hover:text-neon-cyan transition-colors">
                    <Share2 size={16} />
                    Share
                  </button>
                  <button className="ml-auto text-white/40 hover:text-neon-purple transition-colors">
                    <Bookmark size={16} />
                  </button>
                </div>
              </GlassCard>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}
