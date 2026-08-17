'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HotbarItem {
  icon: string;
  name: string;
}

const ITEMS: HotbarItem[] = [
  { icon: '⛏️', name: 'Pickaxe' },
  { icon: '🪓', name: 'Axe' },
  { icon: '⚔️', name: 'Sword' },
  { icon: '🌿', name: 'Sugar Cane' },
  { icon: '🔥', name: 'Flint & Steel' },
  { icon: '🪨', name: 'Iron Ingot' },
  { icon: '📖', name: 'Book' },
  { icon: '🪣', name: 'Water Bucket' },
  { icon: '🗺️', name: 'Map' },
];

interface HotbarProps {
  onItemClick?: (itemName: string) => void;
}

export default function Hotbar({ onItemClick }: HotbarProps) {
  const [selected, setSelected] = useState(0);
  const [hovered, setHovered] = useState<number | null>(null);

  return (
    <div
      className="fixed bottom-5 left-1/2 -translate-x-1/2 z-30 flex gap-[2px] p-[3px]"
      style={{
        background: 'linear-gradient(180deg, #2d2d2d 0%, #1a1a1a 100%)',
        border: '3px solid',
        borderColor: '#4a4a4a #111 #111 #4a4a4a',
        imageRendering: 'pixelated',
      }}
    >
      {ITEMS.map((item, i) => {
        const isSelected = selected === i;
        const isHovered = hovered === i;

        return (
          <div key={i} className="relative">
            <AnimatePresence>
              {isHovered && (
                <motion.div
                  initial={{ opacity: 0, y: 4 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: 4 }}
                  transition={{ duration: 0.12 }}
                  className="mc-tooltip absolute -top-10 left-1/2 -translate-x-1/2 z-40"
                >
                  {item.name}
                </motion.div>
              )}
            </AnimatePresence>

            <motion.button
              onClick={() => { setSelected(i); onItemClick?.(item.name); }}
              onMouseEnter={() => setHovered(i)}
              onMouseLeave={() => setHovered(null)}
              animate={{ y: isHovered ? -4 : 0 }}
              transition={{ type: 'spring', stiffness: 400, damping: 20 }}
              className="relative flex items-center justify-center cursor-pointer"
              style={{
                width: 50,
                height: 50,
                background: isHovered
                  ? 'linear-gradient(180deg, #5a5a5a 0%, #3a3a3a 100%)'
                  : 'linear-gradient(180deg, #3d3d3d 0%, #222 100%)',
                border: '2px solid',
                borderColor: isSelected
                  ? '#FFAA00 #8B6914 #8B6914 #FFAA00'
                  : '#555 #1a1a1a #1a1a1a #555',
                boxShadow: isSelected
                  ? '0 0 8px rgba(255,170,0,0.5), inset 0 0 6px rgba(255,170,0,0.15)'
                  : 'none',
                imageRendering: 'pixelated',
              }}
            >
              <span className="text-2xl select-none" style={{ imageRendering: 'auto' }}>
                {item.icon}
              </span>
            </motion.button>
          </div>
        );
      })}
    </div>
  );
}
