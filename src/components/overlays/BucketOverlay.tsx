'use client';

import { useEffect } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onClose: () => void;
}

export default function BucketOverlay({ onClose }: Props) {
  useEffect(() => {
    const link = document.createElement('link');
    link.rel = 'stylesheet';
    link.href = 'https://cdn.cursors-4u.net/cursors/animated/slapping-cat-1348ecde-128.css';
    link.id = 'bucket-cursor';
    document.head.appendChild(link);
    return () => {
      document.getElementById('bucket-cursor')?.remove();
    };
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center"
      style={{
        background: 'linear-gradient(180deg, #0a1628 0%, #060e1a 50%, #030812 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
    >
      <button onClick={onClose} className="absolute top-6 right-6 mc-button text-sm z-10">
        ✕ Close
      </button>

      {/* Title */}
      <motion.h1
        className="text-xl md:text-3xl mc-text-shadow text-center px-4 mt-8 mb-4"
        style={{ fontFamily: "'Minecraft', monospace", color: '#55FFFF' }}
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 1.5, repeat: Infinity }}
      >
        Tell me your bucket list fassttttt...... 🪣
      </motion.h1>

      <motion.p
        className="text-xs mc-text-shadow-sm text-gray-500 mb-4 text-center"
        style={{ fontFamily: "'Minecraft', monospace" }}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.3 }}
      >
        Quick! Before the cat gets you! 🐱
      </motion.p>

      {/* Google Form Embed */}
      <div className="w-full max-w-2xl flex-1 px-4 pb-6">
        <div
          className="w-full h-full overflow-hidden"
          style={{
            border: '3px solid',
            borderColor: '#4a4a4a #111 #111 #4a4a4a',
            background: '#111',
          }}
        >
          <iframe
            src="https://docs.google.com/forms/d/e/1FAIpQLSemgYAE4Xh2HgtIbMIqjehRtBaUUM62JbyNIUblriNZReDoNw/viewform?embedded=true"
            className="w-full h-full border-0"
            style={{ minHeight: '60vh' }}
            title="Bucket List Form"
          >
            Loading…
          </iframe>
        </div>
      </div>

      {/* Water drop particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 25 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: 3,
              height: 6 + (i % 3) * 2,
              background: `rgba(85, 255, 255, ${0.2 + (i % 4) * 0.1})`,
              left: `${(i * 13 + 2) % 100}%`,
              top: `-5%`,
              borderRadius: '0 0 2px 2px',
              imageRendering: 'pixelated',
            }}
            animate={{ y: ['0vh', '110vh'] }}
            transition={{
              duration: 2 + (i % 3),
              repeat: Infinity,
              delay: i * 0.4,
              ease: 'linear',
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
