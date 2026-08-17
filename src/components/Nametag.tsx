'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface NametagProps {
  hp: number;
}

const ENCHANTMENTS = [
  { icon: '⚡', label: 'Coding II' },
  { icon: '💨', label: 'Speed X' },
  { icon: '🎯', label: 'Skill Boost I' },
  { icon: '⌨️', label: 'Typing Speed III' },
];

const LINKEDIN = 'https://www.linkedin.com/in/sahil-vishwakarma-185b052b2';

export default function Nametag({ hp }: NametagProps) {
  const [showCard, setShowCard] = useState(false);

  return (
    <div className="relative inline-flex flex-col items-center">
      <div
        className="animate-float-slow cursor-pointer"
        onMouseEnter={() => setShowCard(true)}
        onClick={() => window.open(LINKEDIN, '_blank')}
      >
        <div className="bg-black/60 px-3 py-1.5 rounded-sm">
          <span
            className="mc-text-shadow text-white text-sm tracking-wide"
            style={{ fontFamily: 'Minecraft, monospace' }}
          >
            Max&apos;s Wifey
          </span>
          <div
            className="text-center text-xs mt-0.5"
            style={{ fontFamily: 'Minecraft, monospace' }}
          >
            <span className="mc-heart">❤</span>{' '}
            <span className="text-white mc-text-shadow-sm">{hp}</span>
          </div>
        </div>
      </div>

      <AnimatePresence>
        {showCard && (
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 10 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 10 }}
            transition={{ type: 'spring', stiffness: 400, damping: 22 }}
            className="absolute top-full mt-3 z-40 animate-float-slow"
            onMouseLeave={() => setShowCard(false)}
          >
            <div className="mc-panel-dark min-w-[220px]">
              <div className="glass-light rounded-sm p-3">
                {ENCHANTMENTS.map((e) => (
                  <div
                    key={e.label}
                    className="text-xs mb-1"
                    style={{
                      fontFamily: 'Minecraft, monospace',
                      color: '#55FFFF',
                    }}
                  >
                    {e.icon} {e.label}
                  </div>
                ))}

                <div className="h-3" />

                <div
                  className="text-xs italic"
                  style={{
                    fontFamily: 'Minecraft, monospace',
                    color: '#FFAA00',
                  }}
                >
                  Would you like to know more?
                </div>

                <div className="flex gap-2 mt-3">
                  <button
                    className="mc-button text-xs flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      window.open(LINKEDIN, '_blank');
                    }}
                  >
                    Visit LinkedIn
                  </button>
                  <button
                    className="mc-button text-xs flex-1"
                    onClick={(e) => {
                      e.stopPropagation();
                      setShowCard(false);
                    }}
                  >
                    Close
                  </button>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
