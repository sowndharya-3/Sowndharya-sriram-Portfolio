'use client';
import { useEffect, useRef } from 'react';
import { useAmbient } from './immersive';
import { createLoop } from './infinity-loop';
import './about-sculpture.css';

export function AboutSculpture() {
  const { ref, visible, active } = useAmbient<HTMLDivElement>();
  const canvas = useRef<HTMLCanvasElement>(null);
  const loop = useRef<ReturnType<typeof createLoop>>(null);

  useEffect(() => {
    if (visible && canvas.current && !loop.current) loop.current = createLoop(canvas.current);
    loop.current?.animate(active);
  }, [active, visible]);
  useEffect(
    () => () => {
      loop.current?.dispose();
      loop.current = null;
    },
    [],
  );

  return (
    <div
      className="about-sculpture"
      ref={ref}
      aria-hidden="true"
      data-visible={visible}
      onPointerMove={(event) => {
        if (!active || event.pointerType !== 'mouse') return;
        const box = event.currentTarget.getBoundingClientRect();
        loop.current?.tilt(
          (event.clientX - box.left) / box.width - 0.5,
          (event.clientY - box.top) / box.height - 0.5,
        );
      }}
      onPointerLeave={() => loop.current?.tilt(0, 0)}
    >
      <div className="sculpture-shadow" />
      <svg className="sculpture-trails" viewBox="0 0 460 224" fill="none">
        <ellipse cx="230" cy="110" rx="212" ry="53" transform="rotate(10 230 110)" />
        <ellipse
          cx="230"
          cy="110"
          rx="196"
          ry="75"
          transform="rotate(-12 230 110)"
          strokeDasharray="2 5"
        />
        <path d="M66 48v16M58 56h16M392 153v12m-6-6h12" />
      </svg>
      <div className="sculpture-float">
        <canvas ref={canvas} width="920" height="448" />
        <svg className="sculpture-fallback" viewBox="0 0 460 224" fill="none">
          <defs>
            <linearGradient id="loop-blue" x1="0" y1="0" x2=".3" y2="1">
              <stop stopColor="#193c8a" />
              <stop offset=".32" stopColor="#6ea9ff" />
              <stop offset=".56" stopColor="#295ed6" />
              <stop offset="1" stopColor="#092963" />
            </linearGradient>
          </defs>
          <g transform="translate(230 108) rotate(-10)" stroke="url(#loop-blue)" strokeWidth="37">
            <path d="M0 0C-54-68-116-68-116 0S-54 68 0 0S116-68 116 0S54 68 0 0Z" />
            <path d="M-49 43Q-23 28 0 0T49-43" />
          </g>
        </svg>
      </div>
      <div className="sculpture-pearl pearl-left" />
      <div className="sculpture-pearl pearl-right" />
      <div className="sculpture-pearl pearl-top" />
    </div>
  );
}
