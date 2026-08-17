'use client';

import { useRef, useEffect, useCallback } from 'react';

interface FloatingParticlesProps {
  nightMode: boolean;
}

interface Mote {
  x: number;
  y: number;
  size: number;
  vx: number;
  vy: number;
  opacity: number;
  opacityDir: number;
  opacitySpeed: number;
  baseOpacity: number;
  phase: number;
}

function createMote(w: number, h: number): Mote {
  return {
    x: Math.random() * w,
    y: Math.random() * h,
    size: 2 + Math.random() * 2,
    vx: (Math.random() - 0.5) * 0.4,
    vy: (Math.random() - 0.5) * 0.4,
    baseOpacity: 0.3 + Math.random() * 0.4,
    opacity: 0.3 + Math.random() * 0.4,
    opacityDir: Math.random() > 0.5 ? 1 : -1,
    opacitySpeed: 0.003 + Math.random() * 0.006,
    phase: Math.random() * Math.PI * 2,
  };
}

export default function FloatingParticles({ nightMode }: FloatingParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const motesRef = useRef<Mote[]>([]);
  const rafRef = useRef<number>(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = window.innerWidth;
    const h = window.innerHeight;

    ctx.clearRect(0, 0, canvas.width, canvas.height);

    for (const m of motesRef.current) {
      m.x += m.vx;
      m.y += m.vy;
      m.phase += 0.01;

      // Gentle drift variation
      m.vx += (Math.random() - 0.5) * 0.02;
      m.vy += (Math.random() - 0.5) * 0.02;
      m.vx = Math.max(-0.5, Math.min(0.5, m.vx));
      m.vy = Math.max(-0.5, Math.min(0.5, m.vy));

      // Opacity pulse
      m.opacity += m.opacityDir * m.opacitySpeed;
      if (m.opacity >= m.baseOpacity + 0.25) m.opacityDir = -1;
      if (m.opacity <= m.baseOpacity - 0.15) m.opacityDir = 1;
      m.opacity = Math.max(0.1, Math.min(0.9, m.opacity));

      // Wrap edges
      if (m.x < -10) m.x = w + 5;
      if (m.x > w + 10) m.x = -5;
      if (m.y < -10) m.y = h + 5;
      if (m.y > h + 10) m.y = -5;

      ctx.save();
      ctx.globalAlpha = m.opacity;

      if (nightMode) {
        // Blue firefly with glow
        const glowSize = m.size * 3;
        const gradient = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowSize);
        gradient.addColorStop(0, 'rgba(100, 180, 255, 0.8)');
        gradient.addColorStop(0.3, 'rgba(80, 150, 255, 0.3)');
        gradient.addColorStop(1, 'rgba(60, 120, 255, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(m.x, m.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#a0d4ff';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * 0.8, 0, Math.PI * 2);
        ctx.fill();
      } else {
        // Golden pollen with soft glow
        const glowSize = m.size * 2;
        const gradient = ctx.createRadialGradient(m.x, m.y, 0, m.x, m.y, glowSize);
        gradient.addColorStop(0, 'rgba(255, 230, 150, 0.6)');
        gradient.addColorStop(0.5, 'rgba(255, 220, 120, 0.15)');
        gradient.addColorStop(1, 'rgba(255, 210, 100, 0)');
        ctx.fillStyle = gradient;
        ctx.beginPath();
        ctx.arc(m.x, m.y, glowSize, 0, Math.PI * 2);
        ctx.fill();

        ctx.fillStyle = '#fff5d4';
        ctx.beginPath();
        ctx.arc(m.x, m.y, m.size * 0.6, 0, Math.PI * 2);
        ctx.fill();
      }

      ctx.restore();
    }

    rafRef.current = requestAnimationFrame(draw);
  }, [nightMode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const resize = () => {
      const dpr = window.devicePixelRatio || 1;
      canvas.width = window.innerWidth * dpr;
      canvas.height = window.innerHeight * dpr;
      canvas.style.width = `${window.innerWidth}px`;
      canvas.style.height = `${window.innerHeight}px`;
      const ctx = canvas.getContext('2d');
      if (ctx) ctx.scale(dpr, dpr);
    };

    resize();
    window.addEventListener('resize', resize);

    motesRef.current = Array.from({ length: 30 }, () =>
      createMote(window.innerWidth, window.innerHeight)
    );

    rafRef.current = requestAnimationFrame(draw);

    return () => {
      window.removeEventListener('resize', resize);
      cancelAnimationFrame(rafRef.current);
    };
  }, [draw]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 15 }}
    />
  );
}
