'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  message: string;
  emoji: string;
  link: string;
  color: string;
  onClose: () => void;
}

export default function TransitOverlay({ message, emoji, link, color, onClose }: Props) {
  useEffect(() => {
    const timer = setTimeout(() => {
      window.open(link, '_blank');
      onClose();
    }, 2800);
    return () => clearTimeout(timer);
  }, [link, onClose]);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #1a1a2e 0%, #0d0d1a 50%, #0a0a12 100%)',
      }}
      initial={{ opacity: 0, scale: 0.9 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.9 }}
    >
      <button onClick={onClose} className="absolute top-6 right-6 mc-button text-sm">
        ✕ Close
      </button>

      {/* Bouncing emoji */}
      <motion.div
        className="text-7xl md:text-8xl mb-8 select-none"
        animate={{ y: [0, -20, 0] }}
        transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
      >
        {emoji}
      </motion.div>

      {/* Message */}
      <motion.h1
        className="text-xl md:text-2xl mc-text-shadow text-center px-6 max-w-lg"
        style={{ fontFamily: "'Minecraft', monospace", color }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        {message}
      </motion.h1>

      {/* Loading bar */}
      <motion.div
        className="mt-10 w-48 h-3 relative"
        style={{
          background: '#1a1a1a',
          border: '2px solid',
          borderColor: '#555 #1a1a1a #1a1a1a #555',
        }}
      >
        <motion.div
          className="h-full"
          initial={{ width: '0%' }}
          animate={{ width: '100%' }}
          transition={{ duration: 2.8, ease: 'linear' }}
          style={{
            background: `linear-gradient(180deg, ${color}aa 0%, ${color} 100%)`,
            boxShadow: `0 0 8px ${color}44`,
          }}
        />
      </motion.div>

      <motion.p
        className="text-xs text-gray-500 mt-4 mc-text-shadow-sm"
        style={{ fontFamily: "'Minecraft', monospace" }}
        animate={{ opacity: [0.3, 0.8, 0.3] }}
        transition={{ duration: 1.2, repeat: Infinity }}
      >
        Teleporting...
      </motion.p>
    </motion.div>
  );
}
