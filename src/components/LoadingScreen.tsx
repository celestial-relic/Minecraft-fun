'use client';

import { useState, useEffect, useCallback } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface LoadingScreenProps {
  onLoadingComplete: () => void;
}

const LOADING_TIPS = [
  'Generating Cherry Forest...',
  'Loading Sakura Trees...',
  "Spawning Max's Wifey...",
  'Preparing Portfolio...',
  'Enchanting Items...',
  'Growing Cherry Blossoms...',
];

const DIRT_COLORS = ['#866043', '#6b4c33', '#7a5538', '#5e412a', '#94704e'];

function DirtRow({ offset }: { offset: number }) {
  const blocks = Array.from({ length: 24 }, (_, i) => (
    <div
      key={i}
      className="relative overflow-hidden"
      style={{
        width: 64,
        height: 64,
        backgroundColor: DIRT_COLORS[(i + offset) % DIRT_COLORS.length],
        borderRight: '2px solid #5a3a22',
        borderBottom: '2px solid #4a2e1a',
        borderTop: '1px solid #a07050',
        boxShadow: 'inset 2px 2px 0 rgba(255,255,255,0.08), inset -2px -2px 0 rgba(0,0,0,0.2)',
      }}
    >
      {/* Pixel noise dots */}
      <div
        className="absolute"
        style={{
          width: 4,
          height: 4,
          backgroundColor: 'rgba(0,0,0,0.15)',
          top: ((i * 7 + offset * 13) % 48) + 4,
          left: ((i * 11 + offset * 5) % 48) + 4,
        }}
      />
      <div
        className="absolute"
        style={{
          width: 4,
          height: 4,
          backgroundColor: 'rgba(255,255,255,0.06)',
          top: ((i * 3 + offset * 9) % 40) + 10,
          left: ((i * 17 + offset * 3) % 40) + 10,
        }}
      />
      <div
        className="absolute"
        style={{
          width: 4,
          height: 4,
          backgroundColor: 'rgba(0,0,0,0.12)',
          top: ((i * 19 + offset * 7) % 44) + 6,
          left: ((i * 5 + offset * 11) % 44) + 6,
        }}
      />
    </div>
  ));
  return <div className="flex">{blocks}</div>;
}

export default function LoadingScreen({ onLoadingComplete }: LoadingScreenProps) {
  const [progress, setProgress] = useState(0);
  const [tipIndex, setTipIndex] = useState(0);
  const [visible, setVisible] = useState(true);

  const handleComplete = useCallback(() => {
    setVisible(false);
    setTimeout(onLoadingComplete, 600);
  }, [onLoadingComplete]);

  useEffect(() => {
    const duration = 3200 + Math.random() * 800; // 3.2–4s
    const interval = 30;
    const step = 100 / (duration / interval);
    let current = 0;

    const timer = setInterval(() => {
      current += step * (0.5 + Math.random());
      if (current >= 100) {
        current = 100;
        clearInterval(timer);
        setTimeout(handleComplete, 300);
      }
      setProgress(Math.min(current, 100));
    }, interval);

    return () => clearInterval(timer);
  }, [handleComplete]);

  useEffect(() => {
    const timer = setInterval(() => {
      setTipIndex((prev) => (prev + 1) % LOADING_TIPS.length);
    }, 2000);
    return () => clearInterval(timer);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[100] flex flex-col items-center justify-center"
          style={{ backgroundColor: '#1a1a1a' }}
          initial={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.5 }}
        >
          {/* Loading tip */}
          <AnimatePresence mode="wait">
            <motion.p
              key={tipIndex}
              className="text-white text-lg md:text-xl mb-12 text-center px-4"
              style={{ fontFamily: 'Minecraft', textShadow: '2px 2px 0 #3f3f3f' }}
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.3 }}
            >
              {LOADING_TIPS[tipIndex]}
            </motion.p>
          </AnimatePresence>

          {/* Progress bar */}
          <div className="flex flex-col items-center gap-3">
            <p
              className="text-white text-sm"
              style={{ fontFamily: 'Minecraft', textShadow: '2px 2px 0 #3f3f3f' }}
            >
              {Math.floor(progress)}%
            </p>

            {/* Outer bar frame */}
            <div
              className="relative"
              style={{
                width: 320,
                height: 28,
                backgroundColor: '#222',
                border: '3px solid #555',
                borderTopColor: '#333',
                borderLeftColor: '#333',
                borderRightColor: '#6a6a6a',
                borderBottomColor: '#6a6a6a',
                padding: 2,
                imageRendering: 'pixelated',
              }}
            >
              {/* Inner fill */}
              <div
                className="h-full transition-none"
                style={{
                  width: `${progress}%`,
                  background: 'linear-gradient(180deg, #80e050 0%, #44aa22 40%, #339918 60%, #2d8814 100%)',
                  boxShadow: progress > 2 ? 'inset 1px 1px 0 rgba(255,255,255,0.25), inset -1px -1px 0 rgba(0,0,0,0.2)' : 'none',
                  imageRendering: 'pixelated',
                }}
              />
            </div>
          </div>

          {/* Dirt blocks at bottom */}
          <div className="absolute bottom-0 left-0 right-0 overflow-hidden">
            <DirtRow offset={0} />
            <DirtRow offset={2} />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
