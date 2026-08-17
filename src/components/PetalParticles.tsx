'use client';

import { useRef, useEffect, useCallback } from 'react';

interface PetalParticlesProps {
  active: boolean;
}

interface Petal {
  x: number;
  y: number;
  size: number;
  speedY: number;
  speedRot: number;
  rotation: number;
  driftAmp: number;
  driftSpeed: number;
  driftPhase: number;
  opacity: number;
  color: string;
}

const PETAL_COLORS = [
  '#ffb7c5',
  '#ffc0cb',
  '#ff9fb5',
  '#ffa6c1',
  '#ffd1dc',
  '#ffaec0',
  '#ff8da8',
];

function createPetal(canvasW: number, canvasH: number, startAtTop: boolean): Petal {
  return {
    x: Math.random() * canvasW,
    y: startAtTop ? -Math.random() * canvasH * 0.3 : Math.random() * canvasH,
    size: 8 + Math.random() * 7,
    speedY: 1 + Math.random() * 2,
    speedRot: (Math.random() - 0.5) * 0.06,
    rotation: Math.random() * Math.PI * 2,
    driftAmp: 30 + Math.random() * 50,
    driftSpeed: 0.005 + Math.random() * 0.015,
    driftPhase: Math.random() * Math.PI * 2,
    opacity: 0.4 + Math.random() * 0.5,
    color: PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)],
  };
}

export default function PetalParticles({ active }: PetalParticlesProps) {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const petalsRef = useRef<Petal[]>([]);
  const rafRef = useRef<number>(0);
  const timeRef = useRef(0);

  const draw = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const w = canvas.width;
    const h = canvas.height;

    ctx.clearRect(0, 0, w, h);
    timeRef.current += 1;

    for (const p of petalsRef.current) {
      p.y += p.speedY;
      p.rotation += p.speedRot;
      p.driftPhase += p.driftSpeed;

      const driftX = Math.sin(p.driftPhase) * p.driftAmp * 0.02;
      p.x += driftX;

      if (p.y > h + 20) {
        Object.assign(p, createPetal(w, h, true));
        p.y = -10 - Math.random() * 30;
      }
      if (p.x < -20) p.x = w + 10;
      if (p.x > w + 20) p.x = -10;

      ctx.save();
      ctx.translate(p.x, p.y);
      ctx.rotate(p.rotation);
      ctx.globalAlpha = p.opacity;

      // Draw petal as an elongated ellipse
      ctx.beginPath();
      ctx.ellipse(0, 0, p.size * 0.35, p.size * 0.7, 0, 0, Math.PI * 2);
      ctx.fillStyle = p.color;
      ctx.fill();

      // Slight highlight
      ctx.beginPath();
      ctx.ellipse(-p.size * 0.08, -p.size * 0.15, p.size * 0.12, p.size * 0.3, 0, 0, Math.PI * 2);
      ctx.fillStyle = 'rgba(255,255,255,0.25)';
      ctx.fill();

      ctx.restore();
    }

    rafRef.current = requestAnimationFrame(draw);
  }, []);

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

    // Initialize petals
    petalsRef.current = Array.from({ length: 60 }, () =>
      createPetal(window.innerWidth, window.innerHeight, false)
    );

    return () => window.removeEventListener('resize', resize);
  }, []);

  useEffect(() => {
    if (active) {
      rafRef.current = requestAnimationFrame(draw);
    } else {
      cancelAnimationFrame(rafRef.current);
    }
    return () => cancelAnimationFrame(rafRef.current);
  }, [active, draw]);

  return (
    <canvas
      ref={canvasRef}
      className="fixed inset-0 pointer-events-none"
      style={{ zIndex: 20 }}
    />
  );
}
