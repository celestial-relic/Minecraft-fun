'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onClose: () => void;
}

export default function PickaxeOverlay({ onClose }: Props) {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.cursors-4u.net/cursors/animated/hand-4cfa79c4-60.css';
    link.id = 'pickaxe-cursor';
    document.head.appendChild(link);
    return () => {
      document.getElementById('pickaxe-cursor')?.remove();
    };
  }, []);

  const handleYes = () => {
    window.open('https://www.linkedin.com/in/sahil-vishwakarma-185b052b2', '_blank');
    onClose();
  };

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #1a1a2e 0%, #0d0d1a 50%, #0a0a12 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button onClick={onClose} className="absolute top-6 right-6 mc-button text-sm z-10">
        ✕ Close
      </button>

      {/* Floating pickaxe */}
      <motion.div
        className="text-8xl mb-6 select-none"
        animate={{ y: [0, -15, 0], rotate: [0, -5, 5, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      >
        ⛏️
      </motion.div>

      {/* Title */}
      <motion.h1
        className="text-3xl md:text-4xl mc-text-shadow mb-4 text-center"
        style={{ fontFamily: "'Minecraft', monospace", color: '#FFAA00' }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2 }}
      >
        Wanna go mining?
      </motion.h1>

      {/* Subtitle */}
      <motion.p
        className="text-sm mc-text-shadow-sm text-gray-400 mb-2 text-center"
        style={{ fontFamily: "'Minecraft', monospace" }}
        initial={{ y: 20, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.4 }}
      >
        Here&apos;s your pickaxe
      </motion.p>

      <motion.p
        className="text-xs mc-text-shadow-sm text-gray-500 mb-10 text-center"
        style={{ fontFamily: "'Minecraft', monospace" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6 }}
      >
        Let&apos;s mine some data about me ⛏️
      </motion.p>

      {/* Buttons */}
      <motion.div
        className="flex gap-6"
        initial={{ y: 30, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.5 }}
      >
        <motion.button
          className="mc-button text-base px-10 py-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={handleYes}
          style={{ color: '#55FF55' }}
        >
          ✅ Yes, let&apos;s mine!
        </motion.button>
        <motion.button
          className="mc-button text-base px-10 py-4"
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onClose}
          style={{ color: '#FF5555' }}
        >
          ❌ Nah
        </motion.button>
      </motion.div>

      {/* Decorative ore particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 20 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: 4 + (i % 3) * 2,
              height: 4 + (i % 3) * 2,
              background: i % 3 === 0 ? '#55FFFF' : i % 3 === 1 ? '#FFAA00' : '#AAAAAA',
              left: `${(i * 17 + 5) % 100}%`,
              top: `${(i * 23 + 10) % 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              y: [0, -30, 0],
              opacity: [0.2, 0.7, 0.2],
            }}
            transition={{
              duration: 2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.3,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
