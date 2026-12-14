'use client';
import { createContext, useContext, useEffect, useState, type ReactNode } from 'react';
import { MotionConfig } from 'motion/react';
import { Pause, Play } from 'lucide-react';

export const motionSettings = {
  reveal: { duration: 0.6, ease: [0.22, 1, 0.36, 1] as [number, number, number, number] },
  spring: { type: 'spring' as const, stiffness: 260, damping: 27 },
  processing: 480,
};
const MotionContext = createContext({ reduced: true, systemReduced: false, toggle: () => {} });
export const useMotionPreference = () => useContext(MotionContext);

export function MotionPreferences({ children }: { children: ReactNode }) {
  const [preference, setPreference] = useState('full');
  const [systemReduced, setSystemReduced] = useState(true);
  const [initialized, setInitialized] = useState(false);
  useEffect(() => {
    const query = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () => setSystemReduced(query.matches);
    update();
    const visibility = () => {
      document.documentElement.dataset.pageVisible = String(!document.hidden);
    };
    visibility();
    document.addEventListener('visibilitychange', visibility);
    try {
      setPreference(localStorage.getItem('portfolio-motion') || 'full');
    } catch {}
    setInitialized(true);
    query.addEventListener('change', update);
    return () => {
      query.removeEventListener('change', update);
      document.removeEventListener('visibilitychange', visibility);
    };
  }, []);
  const reduced = systemReduced || preference === 'reduced';
  useEffect(() => {
    // Leave the pre-paint preference intact until the actual settings are available.
    if (initialized) document.documentElement.dataset.motion = reduced ? 'reduced' : 'full';
  }, [reduced, initialized]);
  function toggle() {
    const next = preference === 'full' ? 'reduced' : 'full';
    setPreference(next);
    try {
      localStorage.setItem('portfolio-motion', next);
    } catch {}
  }
  return (
    <MotionContext.Provider value={{ reduced, systemReduced, toggle }}>
      <MotionConfig reducedMotion={reduced ? 'always' : 'never'} transition={motionSettings.spring}>
        {children}
      </MotionConfig>
    </MotionContext.Provider>
  );
}
export function MotionToggle() {
  const { reduced, systemReduced, toggle } = useMotionPreference();
  return (
    <button
      className="motion-toggle"
      onClick={toggle}
      disabled={systemReduced}
      aria-label={
        systemReduced
          ? 'Reduced motion follows your system setting'
          : `Switch to ${reduced ? 'full' : 'reduced'} motion`
      }
      title={systemReduced ? 'Your system prefers reduced motion' : 'Choose your motion preference'}
    >
      {reduced ? <Pause size={13} /> : <Play size={13} />} {reduced ? 'Reduced' : 'Full'} motion
    </button>
  );
}
