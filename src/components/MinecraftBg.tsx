'use client';

import { useEffect, useRef, useState, useCallback } from 'react';

interface MousePos {
  x: number;
  y: number;
}

const BLOCK_COLORS: Record<string, { top: string; side: string; front: string }> = {
  grass: { top: '#5D8C3E', side: '#8B6B3D', front: '#7A5C32' },
  dirt: { top: '#8B6B3D', side: '#7A5C32', front: '#6B4D28' },
  stone: { top: '#8C8C8C', side: '#7A7A7A', front: '#6B6B6B' },
  diamond: { top: '#62E2D9', side: '#3DC2C8', front: '#2DA8AE' },
  gold: { top: '#FFD700', side: '#DAA520', front: '#B8860B' },
  cherry: { top: '#F9A8D4', side: '#EC4899', front: '#DB2777' },
  oak: { top: '#A0764B', side: '#8B6340', front: '#765438' },
  leaf: { top: '#4A7A2E', side: '#3D6B24', front: '#2E5C1A' },
};

interface FloatingBlock {
  id: number;
  type: string;
  x: number;
  y: number;
  z: number;
  size: number;
  rotateX: number;
  rotateY: number;
  rotateZ: number;
  speed: number;
  floatOffset: number;
  layer: number; // 0=far, 1=mid, 2=near for parallax
}

function generateBlocks(count: number): FloatingBlock[] {
  const types = Object.keys(BLOCK_COLORS);
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    type: types[Math.floor(Math.random() * types.length)],
    x: Math.random() * 100,
    y: Math.random() * 100,
    z: Math.random() * 200 - 100,
    size: 16 + Math.random() * 28,
    rotateX: Math.random() * 360,
    rotateY: Math.random() * 360,
    rotateZ: Math.random() * 30 - 15,
    speed: 0.3 + Math.random() * 0.7,
    floatOffset: Math.random() * Math.PI * 2,
    layer: Math.floor(Math.random() * 3),
  }));
}

interface Particle {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
  speed: number;
  drift: number;
  hue: number;
  delay: number;
}

function generateParticles(count: number): Particle[] {
  return Array.from({ length: count }, (_, i) => ({
    id: i,
    x: Math.random() * 100,
    y: Math.random() * 100,
    size: 2 + Math.random() * 4,
    opacity: 0.3 + Math.random() * 0.5,
    speed: 8 + Math.random() * 15,
    drift: -30 + Math.random() * 60,
    hue: 320 + Math.random() * 40, // pink/cherry range
    delay: Math.random() * 10,
  }));
}

export default function MinecraftBg() {
  const containerRef = useRef<HTMLDivElement>(null);
  const [mouse, setMouse] = useState<MousePos>({ x: 0.5, y: 0.5 });
  const mouseRef = useRef<MousePos>({ x: 0.5, y: 0.5 });
  const smoothMouse = useRef<MousePos>({ x: 0.5, y: 0.5 });
  const rafRef = useRef<number>(0);
  const [blocks] = useState(() => generateBlocks(18));
  const [particles] = useState(() => generateParticles(35));

  const handleMouseMove = useCallback((e: MouseEvent) => {
    mouseRef.current = {
      x: e.clientX / window.innerWidth,
      y: e.clientY / window.innerHeight,
    };
  }, []);

  useEffect(() => {
    window.addEventListener('mousemove', handleMouseMove, { passive: true });

    const animate = () => {
      const target = mouseRef.current;
      const smooth = smoothMouse.current;
      smooth.x += (target.x - smooth.x) * 0.06;
      smooth.y += (target.y - smooth.y) * 0.06;
      setMouse({ x: smooth.x, y: smooth.y });
      rafRef.current = requestAnimationFrame(animate);
    };
    rafRef.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      cancelAnimationFrame(rafRef.current);
    };
  }, [handleMouseMove]);

  // Parallax offsets per layer (far moves less, near moves more)
  const layerOffsets = [
    { x: (mouse.x - 0.5) * -8, y: (mouse.y - 0.5) * -5 },
    { x: (mouse.x - 0.5) * -18, y: (mouse.y - 0.5) * -12 },
    { x: (mouse.x - 0.5) * -30, y: (mouse.y - 0.5) * -20 },
  ];

  const perspectiveRotateX = (mouse.y - 0.5) * -4;
  const perspectiveRotateY = (mouse.x - 0.5) * 6;

  return (
    <div
      ref={containerRef}
      className="absolute inset-0 overflow-hidden pointer-events-none"
      style={{ perspective: '800px', perspectiveOrigin: '50% 50%' }}
    >
      {/* Gradient sky — shifts with cursor */}
      <div
        className="absolute inset-0"
        style={{
          background: `
            radial-gradient(ellipse at ${45 + mouse.x * 10}% ${30 + mouse.y * 10}%, rgba(139,69,0,0.15) 0%, transparent 50%),
            radial-gradient(ellipse at ${60 - mouse.x * 10}% ${70 - mouse.y * 10}%, rgba(236,72,153,0.08) 0%, transparent 40%),
            linear-gradient(180deg, 
              #0a0a1a 0%, 
              #0f1628 15%,
              #1a1a2e 30%, 
              #1e293b 50%,
              #1a2235 70%,
              #0f172a 100%
            )
          `,
        }}
      />

      {/* Stars layer */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${layerOffsets[0].x}px, ${layerOffsets[0].y}px)`,
        }}
      >
        {Array.from({ length: 50 }).map((_, i) => (
          <div
            key={`star-${i}`}
            className="absolute"
            style={{
              left: `${(i * 37 + 13) % 100}%`,
              top: `${(i * 23 + 7) % 100}%`,
              width: `${1 + (i % 3)}px`,
              height: `${1 + (i % 3)}px`,
              background: i % 5 === 0 ? '#FFD700' : '#fff',
              opacity: 0.2 + (i % 4) * 0.15,
              animation: `twinkle ${2 + (i % 3)}s ease-in-out infinite`,
              animationDelay: `${(i * 0.3) % 3}s`,
              imageRendering: 'pixelated',
            }}
          />
        ))}
      </div>

      {/* 3D Floating blocks */}
      {blocks.map((block) => {
        const colors = BLOCK_COLORS[block.type];
        const offset = layerOffsets[block.layer];
        const half = block.size / 2;

        return (
          <div
            key={block.id}
            className="absolute"
            style={{
              left: `${block.x}%`,
              top: `${block.y}%`,
              width: block.size,
              height: block.size,
              transform: `
                translate(${offset.x}px, ${offset.y}px)
                rotateX(${perspectiveRotateX + block.rotateX * 0.05}deg)
                rotateY(${perspectiveRotateY + block.rotateY * 0.05}deg)
              `,
              transformStyle: 'preserve-3d',
              animation: `blockFloat ${4 / block.speed}s ease-in-out infinite`,
              animationDelay: `${block.floatOffset}s`,
              opacity: 0.15 + block.layer * 0.2,
              imageRendering: 'pixelated',
            }}
          >
            {/* Top face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: colors.top,
                transform: `rotateX(90deg) translateZ(${half}px)`,
                border: '1px solid rgba(0,0,0,0.3)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.1)',
              }}
            />
            {/* Front face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: colors.front,
                transform: `translateZ(${half}px)`,
                border: '1px solid rgba(0,0,0,0.3)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)',
              }}
            />
            {/* Right face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: colors.side,
                transform: `rotateY(90deg) translateZ(${half}px)`,
                border: '1px solid rgba(0,0,0,0.3)',
                boxShadow: 'inset 0 0 0 1px rgba(255,255,255,0.05)',
              }}
            />
            {/* Left face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: colors.side,
                transform: `rotateY(-90deg) translateZ(${half}px)`,
                border: '1px solid rgba(0,0,0,0.2)',
              }}
            />
            {/* Bottom face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: '#111',
                transform: `rotateX(-90deg) translateZ(${half}px)`,
              }}
            />
            {/* Back face */}
            <div
              style={{
                position: 'absolute',
                width: block.size,
                height: block.size,
                background: colors.front,
                transform: `rotateY(180deg) translateZ(${half}px)`,
                opacity: 0.5,
              }}
            />
          </div>
        );
      })}

      {/* Cherry petal particles */}
      <div
        className="absolute inset-0"
        style={{
          transform: `translate(${layerOffsets[1].x}px, ${layerOffsets[1].y}px)`,
        }}
      >
        {particles.map((p) => (
          <div
            key={`petal-${p.id}`}
            className="absolute"
            style={{
              left: `${p.x}%`,
              top: `${p.y}%`,
              width: p.size,
              height: p.size,
              background: `hsl(${p.hue}, 80%, 70%)`,
              opacity: p.opacity,
              animation: `petalDrift ${p.speed}s linear infinite`,
              animationDelay: `${p.delay}s`,
              imageRendering: 'pixelated',
            }}
          />
        ))}
      </div>

      {/* Vignette */}
      <div
        className="absolute inset-0"
        style={{
          background: 'radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)',
        }}
      />
    </div>
  );
}
