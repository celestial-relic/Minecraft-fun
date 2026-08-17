'use client';

import { motion } from 'framer-motion';

interface DeathScreenProps {
  onRespawn: () => void;
}

const LINKEDIN = 'https://www.linkedin.com/in/sahil-vishwakarma-185b052b2';

export default function DeathScreen({ onRespawn }: DeathScreenProps) {
  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      className="fixed inset-0 z-50 flex flex-col items-center justify-center"
      style={{ background: 'rgba(120, 0, 0, 0.65)' }}
    >
      <motion.h1
        initial={{ opacity: 0, y: -30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.3, duration: 0.5 }}
        className="text-5xl md:text-7xl mb-4"
        style={{
          fontFamily: 'Minecraft, monospace',
          color: '#FF5555',
          textShadow: '3px 3px 0px rgba(0,0,0,0.8)',
        }}
      >
        You died!
      </motion.h1>

      <motion.p
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.6, duration: 0.4 }}
        className="text-lg mb-10"
        style={{
          fontFamily: 'Minecraft, monospace',
          color: '#AAAAAA',
          textShadow: '1px 1px 0px rgba(0,0,0,0.6)',
        }}
      >
        Score: 0
      </motion.p>

      <div className="flex flex-col gap-3 w-64">
        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.9, duration: 0.3 }}
          whileHover={{ filter: 'brightness(1.2)' }}
          className="mc-button w-full text-base py-3"
          onClick={onRespawn}
        >
          Respawn
        </motion.button>

        <motion.button
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1.1, duration: 0.3 }}
          className="mc-button w-full text-base py-3"
          onClick={() => window.open(LINKEDIN, '_blank')}
        >
          Title screen
        </motion.button>
      </div>
    </motion.div>
  );
}
