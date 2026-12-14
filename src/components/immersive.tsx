'use client';
import { useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { useMotionPreference } from './motion-preferences';

export function useAmbient<T extends HTMLElement>(refresh?: unknown) {
  const ref = useRef<T>(null);
  const [visible, setVisible] = useState(false);
  const [fine, setFine] = useState(false);
  const { reduced } = useMotionPreference();
  useEffect(() => {
    let inView = false;
    const update = () => setVisible(inView && !document.hidden);
    const observer = new IntersectionObserver(([entry]) => {
      inView = entry.isIntersecting;
      update();
    });
    if (ref.current) observer.observe(ref.current);
    const query = matchMedia('(hover: hover) and (pointer: fine)');
    const pointer = () => setFine(query.matches);
    pointer();
    query.addEventListener('change', pointer);
    document.addEventListener('visibilitychange', update);
    return () => {
      observer.disconnect();
      query.removeEventListener('change', pointer);
      document.removeEventListener('visibilitychange', update);
    };
  }, [refresh]);
  return { ref, visible, active: visible && !reduced && fine, fine };
}

export function ImmersivePointer() {
  const cursor = useRef<HTMLDivElement>(null);
  const { reduced } = useMotionPreference();
  const pathname = usePathname();
  useEffect(() => {
    if (reduced) return;
    const media = matchMedia('(hover: hover) and (pointer: fine)');
    let frame = 0,
      x = 0,
      y = 0,
      tx = 0,
      ty = 0,
      initialized = false;
    let current: HTMLElement | null = null,
      spot: HTMLElement | null = null;
    const resetTarget = () => {
      current?.style.removeProperty('--mag-x');
      current?.style.removeProperty('--mag-y');
      current?.style.removeProperty('--tilt-x');
      current?.style.removeProperty('--tilt-y');
      current = null;
    };
    const stop = () => {
      cancelAnimationFrame(frame);
      frame = 0;
      if (cursor.current) cursor.current.style.opacity = '0';
      resetTarget();
    };
    const tick = () => {
      x += (tx - x) * 0.18;
      y += (ty - y) * 0.18;
      if (cursor.current) cursor.current.style.transform = `translate3d(${x}px,${y}px,0)`;
      if (Math.abs(tx - x) + Math.abs(ty - y) > 0.15) frame = requestAnimationFrame(tick);
      else frame = 0;
    };
    const move = (e: PointerEvent) => {
      if (!media.matches || e.pointerType !== 'mouse' || document.hidden) {
        stop();
        return;
      }
      const el = e.target as Element;
      const field = el.closest('input,textarea,select,[contenteditable],dialog');
      if (cursor.current) {
        cursor.current.style.opacity = field ? '0' : '1';
        cursor.current.dataset.kind = el.closest('.project-image-link')
          ? 'explore'
          : el.closest('.skill-bubble')
            ? 'drag'
            : el.closest('.assistant-launcher')
              ? 'nova'
              : el.closest('a[target="_blank"]')
                ? 'external'
                : el.closest('a,button,summary')
                  ? 'link'
                  : 'default';
      }
      tx = e.clientX;
      ty = e.clientY;
      if (!initialized) {
        x = tx;
        y = ty;
        initialized = true;
      }
      if (!frame) frame = requestAnimationFrame(tick);
      const target = el.closest<HTMLElement>(
        '.button-primary, .project-image-link, .navigation a, .depth-card',
      );
      if (target !== current) resetTarget();
      if (target && !field) {
        current = target;
        const r = target.getBoundingClientRect(),
          dx = (e.clientX - r.left) / r.width - 0.5,
          dy = (e.clientY - r.top) / r.height - 0.5;
        const tilt = target.matches('.project-image-link, .depth-card');
        target.style.setProperty(
          tilt ? '--tilt-y' : '--mag-x',
          `${dx * (tilt ? 5 : 5)}${tilt ? 'deg' : 'px'}`,
        );
        target.style.setProperty(
          tilt ? '--tilt-x' : '--mag-y',
          `${dy * (tilt ? -5 : 5)}${tilt ? 'deg' : 'px'}`,
        );
        target.style.setProperty('--light-x', `${(dx + 0.5) * 100}%`);
        target.style.setProperty('--light-y', `${(dy + 0.5) * 100}%`);
      }
      spot = el.closest<HTMLElement>('#projects, #academic');
      if (spot) {
        const r = spot.getBoundingClientRect();
        spot.style.setProperty('--spot-x', `${e.clientX - r.left}px`);
        spot.style.setProperty('--spot-y', `${e.clientY - r.top}px`);
      }
    };
    document.addEventListener('pointermove', move, { passive: true });
    document.documentElement.addEventListener('pointerleave', stop);
    document.addEventListener('visibilitychange', stop);
    media.addEventListener('change', stop);
    return () => {
      stop();
      document.removeEventListener('pointermove', move);
      document.documentElement.removeEventListener('pointerleave', stop);
      document.removeEventListener('visibilitychange', stop);
      media.removeEventListener('change', stop);
    };
  }, [reduced, pathname]);
  return (
    <div className="cursor-follower" ref={cursor} aria-hidden="true">
      <span className="cursor-explore">Explore</span>
      <span className="cursor-drag">Drag</span>
      <span className="cursor-nova">Ask</span>
      <span className="cursor-external">↗</span>
    </div>
  );
}
