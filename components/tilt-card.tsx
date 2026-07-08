'use client';

import { useRef, type ReactNode } from 'react';

/** 3D perspective tilt on hover with a moving glare highlight. */
export function TiltCard({ children, className = '', max = 8 }: { children: ReactNode; className?: string; max?: number }) {
  const ref = useRef<HTMLDivElement>(null);
  const glare = useRef<HTMLDivElement>(null);

  const onMove = (e: React.MouseEvent) => {
    const el = ref.current;
    if (!el || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;
    const r = el.getBoundingClientRect();
    const px = (e.clientX - r.left) / r.width;
    const py = (e.clientY - r.top) / r.height;
    el.style.transform = `perspective(900px) rotateY(${(px - 0.5) * max * 2}deg) rotateX(${(0.5 - py) * max * 2}deg) translateZ(6px)`;
    if (glare.current) {
      glare.current.style.background = `radial-gradient(circle at ${px * 100}% ${py * 100}%, rgba(244,242,255,0.14), transparent 55%)`;
      glare.current.style.opacity = '1';
    }
  };

  const onLeave = () => {
    const el = ref.current;
    if (el) el.style.transform = 'perspective(900px) rotateY(0deg) rotateX(0deg) translateZ(0)';
    if (glare.current) glare.current.style.opacity = '0';
  };

  return (
    <div ref={ref} onMouseMove={onMove} onMouseLeave={onLeave} className={`tilt3d relative ${className}`}>
      <div ref={glare} aria-hidden className="pointer-events-none absolute inset-0 rounded-2xl opacity-0 transition-opacity duration-300" />
      {children}
    </div>
  );
}
