'use client';

import { useState, useCallback, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

interface HealthBarProps {
  hp: number;
  onHit: () => void;
  onDeath: () => void;
}

interface Particle {
  id: number;
  x: number;
  y: number;
}

let particleId = 0;

export default function HealthBar({ hp, onHit, onDeath }: HealthBarProps) {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [bursting, setBursting] = useState(false);

  useEffect(() => {
    if (hp <= 0) onDeath();
  }, [hp, onDeath]);

  const handleClick = useCallback(() => {
    if (hp <= 0) return;

    setBursting(true);
    setTimeout(() => setBursting(false), 200);

    const newParticles: Particle[] = Array.from({ length: 8 }, () => ({
      id: ++particleId,
      x: (Math.random() - 0.5) * 120,
      y: (Math.random() - 0.5) * 120,
    }));
    setParticles((prev) => [...prev, ...newParticles]);
    setTimeout(() => {
      setParticles((prev) =>
        prev.filter((p) => !newParticles.some((np) => np.id === p.id))
      );
    }, 600);

    onHit();
  }, [hp, onHit]);

  return (
    <div className="relative inline-block cursor-pointer select-none" onClick={handleClick}>
      <span
        className={`text-2xl mc-heart transition-transform ${
          bursting ? 'scale-150' : ''
        } ${hp > 0 ? 'hover:animate-pulse-heart' : ''}`}
        style={{
          fontFamily: 'Minecraft, monospace',
          display: 'inline-block',
          transition: 'transform 0.15s ease-out',
        }}
      >
        ❤
      </span>

      <AnimatePresence>
        {particles.map((p) => (
          <motion.div
            key={p.id}
            initial={{ opacity: 1, x: 0, y: 0, scale: 1 }}
            animate={{ opacity: 0, x: p.x, y: p.y, scale: 0.4 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.5, ease: 'easeOut' }}
            className="absolute top-1/2 left-1/2 pointer-events-none"
            style={{ fontSize: '10px', color: '#FF5555' }}
          >
            ❤
          </motion.div>
        ))}
      </AnimatePresence>
    </div>
  );
}
