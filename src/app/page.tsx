'use client';

import { useState, useCallback, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

import LoadingScreen from '@/components/LoadingScreen';
import PetalParticles from '@/components/PetalParticles';
import FloatingParticles from '@/components/FloatingParticles';
import HealthBar from '@/components/HealthBar';
import DeathScreen from '@/components/DeathScreen';
import Hotbar from '@/components/Hotbar';
import ScrollSections from '@/components/ScrollSections';
import PickaxeOverlay from '@/components/overlays/PickaxeOverlay';
import AxeOverlay from '@/components/overlays/AxeOverlay';
import BucketOverlay from '@/components/overlays/BucketOverlay';
import TransitOverlay from '@/components/overlays/TransitOverlay';

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [hp, setHp] = useState(20);
  const [isDead, setIsDead] = useState(false);
  const [nightMode, setNightMode] = useState(false);
  const [soundEnabled, setSoundEnabled] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0.5, y: 0.5 });
  const [showRevive, setShowRevive] = useState(false);
  const heroRef = useRef<HTMLDivElement>(null);

  // Hotbar interaction state
  const [activeOverlay, setActiveOverlay] = useState<string | null>(null);
  const [flameCursor, setFlameCursor] = useState(false);
  const [swordError, setSwordError] = useState(false);

  // Track mouse for parallax
  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      setMousePos({
        x: e.clientX / window.innerWidth,
        y: e.clientY / window.innerHeight,
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  // Fire cursor toggle — dynamically add/remove stylesheet
  useEffect(() => {
    if (flameCursor) {
      const link = document.createElement('link');
      link.rel = 'stylesheet';
      link.href = 'https://cdn.cursors-4u.net/cursors/animated/flaming-sword-minecraft-404d04d4-128.css';
      link.id = 'flame-cursor-link';
      document.head.appendChild(link);
    } else {
      document.getElementById('flame-cursor-link')?.remove();
    }
    return () => {
      document.getElementById('flame-cursor-link')?.remove();
    };
  }, [flameCursor]);

  const handleHit = useCallback(() => {
    setHp(prev => {
      const next = prev - 1;
      if (next <= 0) return 0;
      return next;
    });
  }, []);

  const handleDeath = useCallback(() => {
    setIsDead(true);
  }, []);

  const handleRespawn = useCallback(() => {
    setShowRevive(true);
    setIsDead(false);
    setTimeout(() => {
      setHp(20);
      setShowRevive(false);
    }, 1500);
  }, []);

  const handleLoadingComplete = useCallback(() => {
    setLoading(false);
  }, []);

  // Hotbar item click handler
  const handleHotbarClick = useCallback((itemName: string) => {
    switch (itemName) {
      case 'Pickaxe':
        setActiveOverlay('pickaxe');
        break;
      case 'Axe':
        setActiveOverlay('axe');
        break;
      case 'Sword':
        setSwordError(true);
        setTimeout(() => setSwordError(false), 3000);
        break;
      case 'Sugar Cane':
        window.open('https://portfoliomadebysahil.netlify.app/', '_blank');
        break;
      case 'Flint & Steel':
        setFlameCursor(prev => !prev);
        break;
      case 'Iron Ingot':
        setActiveOverlay('iron');
        break;
      case 'Book':
        setActiveOverlay('book');
        break;
      case 'Water Bucket':
        setActiveOverlay('bucket');
        break;
      case 'Map':
        setActiveOverlay('map');
        break;
    }
  }, []);

  const closeOverlay = useCallback(() => {
    setActiveOverlay(null);
  }, []);

  // Parallax calculations
  const parallaxBg = {
    x: (mousePos.x - 0.5) * -20,
    y: (mousePos.y - 0.5) * -10,
  };
  const parallaxChar = {
    x: (mousePos.x - 0.5) * 8,
    y: (mousePos.y - 0.5) * 4,
    rotateY: (mousePos.x - 0.5) * 5,
    rotateX: (mousePos.y - 0.5) * -3,
  };

  return (
    <main className={`min-h-screen ${nightMode ? 'night-mode' : ''}`}>
      {/* Loading Screen */}
      <AnimatePresence>
        {loading && (
          <LoadingScreen onLoadingComplete={handleLoadingComplete} />
        )}
      </AnimatePresence>

      {/* Particle Systems */}
      {!loading && (
        <>
          <PetalParticles active={!isDead} />
          <FloatingParticles nightMode={nightMode} />
        </>
      )}

      {/* Sound Toggle */}
      {!loading && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1 }}
          onClick={() => setSoundEnabled(!soundEnabled)}
          className="fixed top-4 right-4 z-40 mc-button text-lg"
          aria-label={soundEnabled ? 'Mute sounds' : 'Enable sounds'}
        >
          {soundEnabled ? '🔊' : '🔇'}
        </motion.button>
      )}

      {/* Day/Night Toggle */}
      {!loading && (
        <motion.button
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1.2 }}
          onClick={() => setNightMode(!nightMode)}
          className="fixed top-4 right-16 z-40 mc-button text-lg"
          aria-label={nightMode ? 'Switch to day' : 'Switch to night'}
        >
          {nightMode ? '🌙' : '☀️'}
        </motion.button>
      )}

      {/* Hero Section */}
      {!loading && (
        <section
          ref={heroRef}
          className="relative w-full h-screen overflow-hidden"
          id="hero"
        >
          {/* Background Layer — parallax */}
          <motion.div
            className="absolute inset-0 hero-bg"
            style={{
              backgroundImage: 'url(/images/scene.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
              scale: 1.1,
            }}
            animate={{
              x: parallaxBg.x,
              y: parallaxBg.y,
            }}
            transition={{ type: 'spring', stiffness: 50, damping: 30 }}
          />

          {/* Bloom overlay */}
          <div className="absolute inset-0 pointer-events-none"
            style={{
              background: nightMode
                ? 'radial-gradient(ellipse at 50% 30%, rgba(100,100,200,0.1) 0%, transparent 70%)'
                : 'radial-gradient(ellipse at 60% 20%, rgba(255,255,200,0.15) 0%, transparent 60%)',
              mixBlendMode: 'screen',
            }}
          />

          {/* Volumetric light rays */}
          {!nightMode && (
            <div className="absolute inset-0 pointer-events-none opacity-20"
              style={{
                background: 'linear-gradient(135deg, rgba(255,255,200,0.3) 0%, transparent 40%, transparent 60%, rgba(255,200,255,0.1) 100%)',
              }}
            />
          )}

          {/* Cloud Layer */}
          <div className="absolute top-0 left-0 w-full h-32 pointer-events-none z-10 overflow-hidden opacity-30">
            <div className="absolute w-[200px] h-[60px] rounded-full bg-white/40 blur-xl"
              style={{ animation: 'cloudMove 60s linear infinite', top: '20px' }} />
            <div className="absolute w-[150px] h-[40px] rounded-full bg-white/30 blur-xl"
              style={{ animation: 'cloudMove 80s linear infinite', top: '50px', animationDelay: '-20s' }} />
            <div className="absolute w-[180px] h-[50px] rounded-full bg-white/35 blur-xl"
              style={{ animation: 'cloudMove 70s linear infinite', top: '10px', animationDelay: '-40s' }} />
          </div>

          {/* Character area with health */}
          <motion.div
            className="absolute z-20"
            style={{
              bottom: '5%',
              left: '50%',
              transform: 'translateX(-50%)',
            }}
            animate={{
              x: parallaxChar.x,
              y: parallaxChar.y,
            }}
            transition={{ type: 'spring', stiffness: 80, damping: 20 }}
          >
            {/* Health above character position */}
            <div className="flex flex-col items-center -mt-16 mb-2">
              <HealthBar hp={hp} onHit={handleHit} onDeath={handleDeath} />
            </div>
          </motion.div>

          {/* Gradient fade at bottom */}
          <div className="absolute bottom-0 left-0 w-full h-40 bg-gradient-to-t from-black/60 to-transparent pointer-events-none z-10" />

          {/* Scroll indicator */}
          <motion.div
            className="absolute bottom-8 left-1/2 -translate-x-1/2 z-20 flex flex-col items-center gap-2"
            animate={{ y: [0, 8, 0] }}
            transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
          >
            <span className="text-white/60 text-xs mc-text-shadow-sm tracking-wider">SCROLL DOWN</span>
            <span className="text-white/60 text-lg">▼</span>
          </motion.div>

          {/* Revive animation overlay */}
          <AnimatePresence>
            {showRevive && (
              <motion.div
                className="absolute inset-0 z-30 flex items-center justify-center"
                initial={{ opacity: 1 }}
                animate={{ opacity: 0 }}
                exit={{ opacity: 0 }}
                transition={{ duration: 1.5 }}
              >
                <div className="absolute inset-0 bg-white/30" />
                <motion.div
                  className="text-4xl"
                  animate={{ scale: [1, 2, 1], opacity: [1, 0.5, 0] }}
                  transition={{ duration: 1.5 }}
                >
                  ❤️
                </motion.div>
              </motion.div>
            )}
          </AnimatePresence>
        </section>
      )}

      {/* Hotbar */}
      {!loading && !isDead && <Hotbar onItemClick={handleHotbarClick} />}

      {/* Death Screen */}
      <AnimatePresence>
        {isDead && <DeathScreen onRespawn={handleRespawn} />}
      </AnimatePresence>

      {/* Scroll Sections */}
      {!loading && !isDead && <ScrollSections />}

      {/* ═══════ SWORD ERROR TOAST ═══════ */}
      <AnimatePresence>
        {swordError && (
          <motion.div
            className="fixed top-20 left-1/2 -translate-x-1/2 z-50 mc-panel-dark px-8 py-4"
            initial={{ opacity: 0, y: -30, scale: 0.9 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: -30, scale: 0.9 }}
            transition={{ type: 'spring', stiffness: 300, damping: 20 }}
          >
            <p
              className="text-sm mc-text-shadow text-center"
              style={{ fontFamily: "'Minecraft', monospace", color: '#FF5555' }}
            >
              ⚠️ Do not use sword you might hurt yourself.
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ FLAME CURSOR INDICATOR ═══════ */}
      <AnimatePresence>
        {flameCursor && (
          <motion.div
            className="fixed top-20 right-4 z-40 mc-panel-dark px-4 py-2"
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
          >
            <p
              className="text-[10px] mc-text-shadow-sm"
              style={{ fontFamily: "'Minecraft', monospace", color: '#FFAA00' }}
            >
              🔥 Flame active — click fire to disable
            </p>
          </motion.div>
        )}
      </AnimatePresence>

      {/* ═══════ OVERLAYS ═══════ */}
      <AnimatePresence>
        {activeOverlay === 'pickaxe' && (
          <PickaxeOverlay onClose={closeOverlay} />
        )}
        {activeOverlay === 'axe' && (
          <AxeOverlay onClose={closeOverlay} />
        )}
        {activeOverlay === 'bucket' && (
          <BucketOverlay onClose={closeOverlay} />
        )}
        {activeOverlay === 'iron' && (
          <TransitOverlay
            message="Protects you like iron 🛡️"
            emoji="🪨"
            link="https://riskyfileanalyzer.netlify.app/"
            color="#C0C0C0"
            onClose={closeOverlay}
          />
        )}
        {activeOverlay === 'book' && (
          <TransitOverlay
            message="Let's read something important 📚"
            emoji="📖"
            link="https://github.com/celestial-relic"
            color="#55FF55"
            onClose={closeOverlay}
          />
        )}
        {activeOverlay === 'map' && (
          <TransitOverlay
            message="Are you lost? Let me take you somewhere safe 🗺️"
            emoji="🗺️"
            link="https://www.instagram.com/vksahil07"
            color="#E1306C"
            onClose={closeOverlay}
          />
        )}
      </AnimatePresence>
    </main>
  );
}
