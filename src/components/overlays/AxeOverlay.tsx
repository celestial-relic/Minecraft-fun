'use client';

import { useEffect, useState, useCallback, useRef } from 'react';
import { motion } from 'framer-motion';

interface Props {
  onClose: () => void;
}

// Pixel cat sprite — 13 columns × 12 rows
// 0=transparent, 1=outline, 2=orange fur, 3=green eyes, 4=pink nose, 5=whisker
const CAT_SPRITE = [
  [0,0,1,0,0,0,0,0,0,0,1,0,0],
  [0,1,2,1,0,0,0,0,0,1,2,1,0],
  [0,1,2,2,1,1,1,1,1,2,2,1,0],
  [1,2,2,2,2,2,2,2,2,2,2,2,1],
  [1,2,3,2,2,2,2,2,2,3,2,2,1],
  [1,2,2,2,2,2,4,2,2,2,2,2,1],
  [1,2,2,5,2,2,2,2,2,5,2,2,1],
  [0,1,2,2,2,2,2,2,2,2,2,1,0],
  [0,1,2,2,2,2,2,2,2,2,2,2,1],
  [0,1,2,2,2,2,2,2,2,2,2,2,1],
  [0,0,1,1,0,0,1,1,0,0,1,1,1],
  [0,0,0,0,0,0,0,0,0,0,0,1,0],
];

const PIXEL_COLORS: Record<number, string> = {
  0: 'transparent',
  1: '#333',
  2: '#F5A623',
  3: '#4ADE80',
  4: '#FF69B4',
  5: '#666',
};

function PixelCat() {
  const px = 6;
  const cols = CAT_SPRITE[0].length;
  return (
    <div
      style={{
        display: 'grid',
        gridTemplateColumns: `repeat(${cols}, ${px}px)`,
        gap: 0,
        imageRendering: 'pixelated',
      }}
    >
      {CAT_SPRITE.flat().map((c, i) => (
        <div
          key={i}
          style={{
            width: px,
            height: px,
            background: PIXEL_COLORS[c],
          }}
        />
      ))}
    </div>
  );
}

export default function AxeOverlay({ onClose }: Props) {
  const [catPos, setCatPos] = useState({ x: 0, y: 0 });
  const catRef = useRef({ x: 0, y: 0 });
  const initialized = useRef(false);
  const [laughText, setLaughText] = useState('Haha catch me!');

  const laughTexts = [
    'Haha catch me! 😹',
    'Too slow hooman! 🐱',
    'Nyaa~ miss me! 😸',
    'Can\'t touch this! 💨',
    'Meow meow! 😺',
    'Nope nope nope! 🙀',
  ];

  useEffect(() => {
    if (!initialized.current) {
      const x = window.innerWidth / 2;
      const y = window.innerHeight / 2;
      catRef.current = { x, y };
      setCatPos({ x, y });
      initialized.current = true;
    }

    // Add axe cursor
    const style = document.createElement('style');
    style.id = 'axe-cursor';
    style.textContent = `* { cursor: url('https://cdn.cursors-4u.net/previews/minecraft-diamond-axe-7787b88b-32.webp') 32 32, auto !important; }`;
    document.head.appendChild(style);
    return () => {
      document.getElementById('axe-cursor')?.remove();
    };
  }, []);

  const handleMouseMove = useCallback((e: React.MouseEvent) => {
    const cat = catRef.current;
    const dx = cat.x - e.clientX;
    const dy = cat.y - e.clientY;
    const dist = Math.sqrt(dx * dx + dy * dy);

    if (dist < 220) {
      const angle = Math.atan2(dy, dx);
      const flee = 120 + Math.random() * 150;
      const newX = Math.min(Math.max(cat.x + Math.cos(angle) * flee, 80), window.innerWidth - 80);
      const newY = Math.min(Math.max(cat.y + Math.sin(angle) * flee, 80), window.innerHeight - 80);
      catRef.current = { x: newX, y: newY };
      setCatPos({ x: newX, y: newY });
      setLaughText(laughTexts[Math.floor(Math.random() * laughTexts.length)]);
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <motion.div
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{
        background: 'linear-gradient(180deg, #2d1a0a 0%, #1a0f05 50%, #0d0805 100%)',
      }}
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onMouseMove={handleMouseMove}
    >
      <button onClick={onClose} className="absolute top-6 right-6 mc-button text-sm z-10">
        ✕ Close
      </button>

      {/* Main text */}
      <motion.h1
        className="text-2xl md:text-4xl mc-text-shadow text-center px-4 z-10"
        style={{ fontFamily: "'Minecraft', monospace", color: '#FF5555' }}
        animate={{ scale: [1, 1.03, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
      >
        Ahh!! I am scared 😱
      </motion.h1>
      <motion.p
        className="text-lg md:text-xl mc-text-shadow-sm mt-3 text-center z-10"
        style={{ fontFamily: "'Minecraft', monospace", color: '#FFAA00' }}
        animate={{ rotate: [-1, 1, -1] }}
        transition={{ duration: 0.4, repeat: Infinity }}
      >
        Don&apos;t cut me you bad hooman! 🪓
      </motion.p>

      {/* Dodging pixel cat */}
      <motion.div
        className="absolute flex flex-col items-center"
        animate={{ x: catPos.x - 40, y: catPos.y - 50 }}
        transition={{ type: 'spring', stiffness: 180, damping: 12 }}
        style={{ left: 0, top: 0, zIndex: 20 }}
      >
        {/* Laugh bubble */}
        <motion.div
          className="mb-2 px-3 py-1.5 rounded-sm"
          style={{
            background: 'rgba(0,0,0,0.7)',
            border: '2px solid #4a4a4a',
            fontFamily: "'Minecraft', monospace",
            fontSize: '10px',
            color: '#55FF55',
            whiteSpace: 'nowrap',
          }}
          animate={{ opacity: [0.6, 1, 0.6] }}
          transition={{ duration: 1.2, repeat: Infinity }}
        >
          <span className="mc-text-shadow-sm">{laughText}</span>
        </motion.div>

        {/* The pixel cat */}
        <motion.div
          animate={{ y: [0, -4, 0] }}
          transition={{ duration: 0.8, repeat: Infinity }}
        >
          <PixelCat />
        </motion.div>
      </motion.div>

      {/* Wood chip particles */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        {Array.from({ length: 15 }).map((_, i) => (
          <motion.div
            key={i}
            className="absolute"
            style={{
              width: 3 + (i % 3) * 2,
              height: 3 + (i % 3) * 2,
              background: i % 2 === 0 ? '#8B6B3D' : '#A0764B',
              left: `${(i * 19 + 3) % 100}%`,
              top: `${(i * 27 + 5) % 100}%`,
              imageRendering: 'pixelated',
            }}
            animate={{
              y: [0, 100, 0],
              x: [0, (i % 2 === 0 ? 20 : -20), 0],
              rotate: [0, 360],
              opacity: [0.3, 0.6, 0.3],
            }}
            transition={{
              duration: 4 + (i % 3) * 2,
              repeat: Infinity,
              delay: i * 0.5,
            }}
          />
        ))}
      </div>
    </motion.div>
  );
}
