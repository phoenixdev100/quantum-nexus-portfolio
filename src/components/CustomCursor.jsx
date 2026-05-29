// CustomCursor.jsx - Zero-render direct DOM cursor trail for optimal 60fps performance
import React, { useEffect, useRef } from 'react';

export default function CustomCursor() {
  const dotRef = useRef(null);
  const ringRef = useRef(null);

  useEffect(() => {
    // Check if device supports hover/pointing
    const hasMouse = window.matchMedia('(pointer: fine)').matches;
    if (!hasMouse) return;

    // Enable cursor class on body
    document.body.classList.add('custom-cursor-active');

    const mouse = { x: -100, y: -100 };
    const ring = { x: -100, y: -100 };
    let isHovering = false;
    let isClicking = false;

    const onMouseMove = (e) => {
      mouse.x = e.clientX;
      mouse.y = e.clientY;
    };

    const onMouseDown = () => {
      isClicking = true;
      if (ringRef.current) ringRef.current.style.transform = 'scale(0.8)';
    };

    const onMouseUp = () => {
      isClicking = false;
      if (ringRef.current) ringRef.current.style.transform = isHovering ? 'scale(1.8)' : 'scale(1)';
    };

    const onMouseOver = (e) => {
      const target = e.target;
      const isInteractive = 
        target.tagName === 'A' || 
        target.tagName === 'BUTTON' || 
        target.closest('button') || 
        target.closest('a') || 
        target.closest('.cursor-pointer') ||
        target.classList.contains('interactive-hover');

      if (isInteractive) {
        isHovering = true;
        if (ringRef.current && dotRef.current) {
          ringRef.current.style.borderColor = '#00f3ff';
          ringRef.current.style.background = 'rgba(0, 243, 255, 0.05)';
          ringRef.current.style.transform = 'scale(1.8)';
          dotRef.current.style.background = '#bd00ff';
        }
      } else {
        isHovering = false;
        if (ringRef.current && dotRef.current) {
          ringRef.current.style.borderColor = 'rgba(0, 243, 255, 0.4)';
          ringRef.current.style.background = 'transparent';
          ringRef.current.style.transform = 'scale(1)';
          dotRef.current.style.background = '#00f3ff';
        }
      }
    };

    window.addEventListener('mousemove', onMouseMove, { passive: true });
    window.addEventListener('mousedown', onMouseDown);
    window.addEventListener('mouseup', onMouseUp);
    window.addEventListener('mouseover', onMouseOver, { passive: true });

    // Tick function for smooth interpolation
    let animationFrameId;
    const tick = () => {
      // Ring follows mouse with delay (lerp)
      const lerpFactor = 0.15;
      ring.x += (mouse.x - ring.x) * lerpFactor;
      ring.y += (mouse.y - ring.y) * lerpFactor;

      if (dotRef.current) {
        dotRef.current.style.left = `${mouse.x}px`;
        dotRef.current.style.top = `${mouse.y}px`;
      }

      if (ringRef.current) {
        ringRef.current.style.left = `${ring.x}px`;
        ringRef.current.style.top = `${ring.y}px`;
      }

      animationFrameId = requestAnimationFrame(tick);
    };

    tick();

    return () => {
      document.body.classList.remove('custom-cursor-active');
      window.removeEventListener('mousemove', onMouseMove);
      window.removeEventListener('mousedown', onMouseDown);
      window.removeEventListener('mouseup', onMouseUp);
      window.removeEventListener('mouseover', onMouseOver);
      cancelAnimationFrame(animationFrameId);
    };
  }, []);

  return (
    <>
      {/* Central target dot */}
      <div
        ref={dotRef}
        className="fixed w-1.5 h-1.5 bg-cyber-cyan rounded-full pointer-events-none z-[99999] -translate-x-1/2 -translate-y-1/2 transition-transform duration-100 hidden md:block"
        style={{ left: '-100px', top: '-100px' }}
      />
      {/* Outer spring-follow ring */}
      <div
        ref={ringRef}
        className="fixed w-9 h-9 border border-cyber-cyan/40 rounded-full pointer-events-none z-[99998] -translate-x-1/2 -translate-y-1/2 transition-transform duration-300 ease-out hidden md:block"
        style={{ left: '-100px', top: '-100px' }}
      />
    </>
  );
}
