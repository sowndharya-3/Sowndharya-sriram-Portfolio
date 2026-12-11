'use client';
import { motion, useInView } from 'motion/react';
import { useMotionPreference, motionSettings } from './motion-preferences';
import { useEffect, useRef, useState, type ReactNode } from 'react';
export function Reveal({
  children,
  className = '',
  delay = 0,
}: {
  children: ReactNode;
  className?: string;
  delay?: number;
}) {
  const { reduced } = useMotionPreference();
  return (
    <motion.div
      className={className}
      initial={false}
      whileInView={
        reduced
          ? undefined
          : className.includes('about-visual')
            ? { scale: [0.96, 1], rotateX: [4, 0], opacity: [0.65, 1] }
            : className.includes('education-item')
              ? { x: [12, 0], opacity: [0.7, 1] }
              : { y: [20, 0], opacity: [0.65, 1] }
      }
      viewport={{ once: true, amount: 0.12 }}
      transition={{ ...motionSettings.reveal, delay }}
    >
      {children}
    </motion.div>
  );
}

export function Count({
  value,
  decimals = 0,
  suffix = '',
  pad = false,
}: {
  value: number;
  decimals?: number;
  suffix?: string;
  pad?: boolean;
}) {
  const ref = useRef<HTMLSpanElement>(null);
  const inView = useInView(ref, { once: true, amount: 0.5 });
  const { reduced } = useMotionPreference();
  const [display, setDisplay] = useState(value);
  const format = (n: number) =>
    (pad ? n.toFixed(decimals).padStart(2, '0') : n.toFixed(decimals)) + suffix;
  useEffect(() => {
    if (!inView || reduced) return;
    let frame = 0;
    const start = performance.now();
    const tick = (now: number) => {
      const progress = Math.min((now - start) / 800, 1);
      setDisplay(value * (1 - Math.pow(1 - progress, 3)));
      if (progress < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [inView, reduced, value]);
  return (
    <span ref={ref} className="count-value">
      <span aria-hidden="true">{format(display)}</span>
      <span className="sr-only">{format(value)}</span>
    </span>
  );
}
