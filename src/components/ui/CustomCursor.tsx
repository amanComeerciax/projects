'use client';

import { useEffect, useRef, useState } from 'react';

export function CustomCursor() {
  const outerRef = useRef<HTMLDivElement>(null);
  const innerRef = useRef<HTMLDivElement>(null);
  const [isPointerDevice, setIsPointerDevice] = useState(true);
  const rafId = useRef<number>(0);
  const mousePos = useRef({ x: -100, y: -100 });
  const currentPos = useRef({ x: -100, y: -100 });
  const isHoveredRef = useRef(false);

  useEffect(() => {
    // Check if device supports fine pointer (mouse/trackpad)
    if (window.matchMedia('(pointer: coarse)').matches) {
      setIsPointerDevice(false);
      return;
    }

    const updateMousePosition = (e: MouseEvent) => {
      mousePos.current = { x: e.clientX, y: e.clientY };

      // Check if target or parent is interactive
      const target = e.target as HTMLElement | null;
      isHoveredRef.current = !!(
        target &&
        (target.tagName === 'A' ||
          target.tagName === 'BUTTON' ||
          target.closest('button') ||
          target.closest('a') ||
          target.getAttribute('role') === 'button' ||
          target.dataset.cursor === 'pointer')
      );
    };

    // Use rAF loop instead of setState on every mousemove
    const animate = () => {
      const lerp = 0.15;
      currentPos.current.x += (mousePos.current.x - currentPos.current.x) * lerp;
      currentPos.current.y += (mousePos.current.y - currentPos.current.y) * lerp;

      if (outerRef.current) {
        const scale = isHoveredRef.current ? 2.2 : 1;
        outerRef.current.style.transform = `translate(${currentPos.current.x - 16}px, ${currentPos.current.y - 16}px) scale(${scale})`;
        outerRef.current.style.borderColor = isHoveredRef.current
          ? 'rgba(251, 191, 36, 0.8)'
          : 'rgba(16, 185, 129, 0.5)';
        outerRef.current.style.backgroundColor = isHoveredRef.current
          ? 'rgba(16, 185, 129, 0.18)'
          : 'transparent';
      }

      if (innerRef.current) {
        const dotScale = isHoveredRef.current ? 0.5 : 1;
        innerRef.current.style.transform = `translate(${mousePos.current.x - 4}px, ${mousePos.current.y - 4}px) scale(${dotScale})`;
      }

      rafId.current = requestAnimationFrame(animate);
    };

    window.addEventListener('mousemove', updateMousePosition, { passive: true });
    rafId.current = requestAnimationFrame(animate);

    return () => {
      window.removeEventListener('mousemove', updateMousePosition);
      cancelAnimationFrame(rafId.current);
    };
  }, []);

  if (!isPointerDevice) return null;

  return (
    <>
      {/* Outer Fluid Glow Ring */}
      <div
        ref={outerRef}
        className="fixed top-0 left-0 w-8 h-8 pointer-events-none z-50 rounded-full border border-emerald-400/40 mix-blend-screen"
        style={{
          transition: 'border-color 0.2s, background-color 0.2s, transform 0.08s linear',
          willChange: 'transform',
        }}
      />

      {/* Inner Precision Dot */}
      <div
        ref={innerRef}
        className="fixed top-0 left-0 w-2 h-2 pointer-events-none z-50 rounded-full bg-emerald-400"
        style={{
          transition: 'transform 0.05s linear',
          willChange: 'transform',
        }}
      />
    </>
  );
}
