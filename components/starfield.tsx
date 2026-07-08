'use client';

import { useEffect, useRef } from 'react';

/**
 * Depth starfield: three parallax layers drifting at different speeds,
 * twinkling stars, occasional shooting stars, and subtle mouse-follow
 * camera drift for a 3D feel. Pure canvas (~3KB), respects reduced motion.
 */
export function Starfield() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let w = 0, h = 0, raf = 0;
    const mouse = { x: 0, y: 0, tx: 0, ty: 0 };

    type Star = { x: number; y: number; z: number; r: number; tw: number; hue: number };
    let stars: Star[] = [];
    type Shooter = { x: number; y: number; vx: number; vy: number; life: number };
    let shooters: Shooter[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.offsetWidth; h = canvas.offsetHeight;
      canvas.width = w * dpr; canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(220, Math.floor((w * h) / 6500));
      stars = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        z: 0.25 + Math.random() * 0.75, // depth: far → near
        r: 0.4 + Math.random() * 1.4,
        tw: Math.random() * Math.PI * 2,
        hue: Math.random() < 0.12 ? 45 : Math.random() < 0.5 ? 250 : 0 // gold, violet, white
      }));
    };

    const onMove = (e: MouseEvent) => {
      mouse.tx = (e.clientX / window.innerWidth - 0.5) * 2;
      mouse.ty = (e.clientY / window.innerHeight - 0.5) * 2;
    };

    let t = 0;
    const frame = () => {
      t += 0.016;
      mouse.x += (mouse.tx - mouse.x) * 0.04; // eased camera drift
      mouse.y += (mouse.ty - mouse.y) * 0.04;
      ctx.clearRect(0, 0, w, h);

      for (const s of stars) {
        // parallax: nearer stars (higher z) move more with mouse + drift faster
        const px = s.x + mouse.x * s.z * 22;
        const py = s.y + mouse.y * s.z * 14 + (reduced ? 0 : Math.sin(t * 0.3 + s.tw) * s.z * 1.5);
        const twinkle = reduced ? 0.75 : 0.55 + 0.45 * Math.sin(t * (0.8 + s.z) + s.tw);
        const alpha = twinkle * (0.35 + s.z * 0.6);
        ctx.beginPath();
        ctx.arc(((px % w) + w) % w, ((py % h) + h) % h, s.r * s.z, 0, Math.PI * 2);
        ctx.fillStyle = s.hue === 0
          ? `rgba(244,242,255,${alpha})`
          : s.hue === 45
          ? `rgba(229,184,92,${alpha})`
          : `rgba(139,124,245,${alpha})`;
        ctx.fill();
      }

      if (!reduced) {
        if (Math.random() < 0.004 && shooters.length < 2) {
          shooters.push({ x: Math.random() * w, y: Math.random() * h * 0.4, vx: 5 + Math.random() * 4, vy: 2 + Math.random() * 2, life: 1 });
        }
        shooters = shooters.filter((sh) => sh.life > 0);
        for (const sh of shooters) {
          const grad = ctx.createLinearGradient(sh.x, sh.y, sh.x - sh.vx * 12, sh.y - sh.vy * 12);
          grad.addColorStop(0, `rgba(244,242,255,${sh.life})`);
          grad.addColorStop(1, 'rgba(244,242,255,0)');
          ctx.strokeStyle = grad;
          ctx.lineWidth = 1.6;
          ctx.beginPath();
          ctx.moveTo(sh.x, sh.y);
          ctx.lineTo(sh.x - sh.vx * 12, sh.y - sh.vy * 12);
          ctx.stroke();
          sh.x += sh.vx; sh.y += sh.vy; sh.life -= 0.02;
        }
      }
      raf = requestAnimationFrame(frame);
    };

    resize();
    window.addEventListener('resize', resize);
    if (!reduced) window.addEventListener('mousemove', onMove);
    raf = requestAnimationFrame(frame);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener('resize', resize);
      window.removeEventListener('mousemove', onMove);
    };
  }, []);

  return <canvas ref={ref} aria-hidden className="pointer-events-none absolute inset-0 h-full w-full" />;
}
