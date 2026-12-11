'use client';
import { useEffect, useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { MessageCircleMore } from 'lucide-react';
import { useMotionPreference } from './motion-preferences';
const NovaPanel = dynamic(() => import('./nova-panel'), {
  ssr: false,
  loading: () => (
    <div className="nova-loading" role="status">
      Opening NOVA…
    </div>
  ),
});

export function NovaRobot({ state = 'idle' }: { state?: string }) {
  return (
    <div className="nova-robot" data-state={state} aria-hidden="true">
      <div className="nova-antenna">
        <i />
      </div>
      <div className="nova-head">
        <div className="nova-visor">
          <i className="nova-eye" />
          <i className="nova-eye" />
          <span className="nova-mouth" />
        </div>
        <span className="nova-ear ear-left" />
        <span className="nova-ear ear-right" />
      </div>
      <div className="nova-neck" />
      <div className="nova-body">
        <span>N</span>
        <i />
      </div>
      <span className="nova-arm arm-left" />
      <span className="nova-arm arm-right" />
      <div className="nova-shadow" />
    </div>
  );
}
export function NovaLauncher() {
  const [open, setOpen] = useState(false);
  const [activity, setActivity] = useState('idle');
  const { reduced } = useMotionPreference();
  const launcher = useRef<HTMLButtonElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const focusFrame = useRef(0);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
      cancelAnimationFrame(focusFrame.current);
    },
    [],
  );
  function close(navigating = false) {
    setOpen(false);
    if (timer.current) clearTimeout(timer.current);
    setActivity(reduced ? 'idle' : navigating ? 'navigate' : 'complete');
    if (!reduced) timer.current = setTimeout(() => setActivity('idle'), 1000);
    focusFrame.current = requestAnimationFrame(() =>
      launcher.current?.focus({ preventScroll: true }),
    );
  }
  return (
    <>
      <button
        ref={launcher}
        className="assistant-launcher nova-launcher"
        aria-label="Open NOVA portfolio guide"
        aria-haspopup="dialog"
        title="Chat with NOVA"
        data-state={activity}
        onClick={() => setOpen(true)}
      >
        <MessageCircleMore
          className="nova-launcher-icon"
          size={23}
          strokeWidth={1.8}
          aria-hidden="true"
        />
      </button>
      {open && <NovaPanel onClose={() => close()} onNavigate={() => close(true)} />}
    </>
  );
}
