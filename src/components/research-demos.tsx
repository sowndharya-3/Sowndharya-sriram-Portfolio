'use client';
import { useEffect, useId, useRef, useState } from 'react';
import {
  Check,
  Monitor,
  Play,
  RotateCcw,
  Smartphone,
  Tablet,
  Sparkles,
  ArrowRight,
} from 'lucide-react';
import { DemoPreview } from './demo-preview';
import { useMotionPreference, motionSettings } from './motion-preferences';
import { projects } from '@/data';

const kinds = [
  'Dashboard',
  'Login Interface',
  'E-commerce Interface',
  'Portfolio Interface',
  'Mobile Application UI',
];
const prompts = [
  'Create a clear team dashboard with an overview, progress cards and a simple activity chart.',
  'Create a welcoming login interface with clear labels and a focused sign-in area.',
  'Create an editorial shop interface for three everyday objects with a spacious product grid.',
  'Create a design studio portfolio with a confident headline and a selected-work preview.',
  'Create a calm mobile home screen with a daily focus card and simple bottom navigation.',
];
const architecture = [
  ['Select', 'Choose an interface or a component to establish an explicit editing target.'],
  ['Describe', 'Use a natural-language instruction to express the intended change.'],
  ['Resolve', 'The proposed architecture resolves the target against a shared component model.'],
  ['Propose', 'Prepare bounded changes while preserving unrelated interface elements.'],
  ['Preview', 'Inspect the pending interface change before it becomes the accepted state.'],
  [
    'Review',
    'Accept, revise or reject the proposal. This portfolio demo illustrates the interaction only.',
  ],
];
const initial = {
  kind: kinds[0],
  accent: '#397bff',
  layout: 'Grid',
  spacing: 'Comfortable',
  type: 'Modern',
  components: true,
};

export function GenEditDemo() {
  const id = useId();
  const { reduced } = useMotionPreference();
  const [kind, setKind] = useState(kinds[0]);
  const [draft, setDraft] = useState(initial),
    [accepted, setAccepted] = useState(initial);
  const [device, setDevice] = useState('Desktop'),
    [before, setBefore] = useState(false);
  const [node, setNode] = useState(0),
    [busy, setBusy] = useState(false);
  const [status, setStatus] = useState('Dashboard concept loaded.');
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  function preview() {
    if (timer.current) clearTimeout(timer.current);
    setBusy(true);
    setBefore(false);
    const finish = () => {
      setDraft((d) => ({ ...d, kind }));
      setBusy(false);
      setStatus(`${kind} concept loaded. Predefined portfolio demonstration.`);
    };
    if (reduced) finish();
    else timer.current = setTimeout(finish, motionSettings.processing);
  }
  function reset() {
    if (timer.current) clearTimeout(timer.current);
    setBusy(false);
    setDraft(initial);
    setAccepted(initial);
    setKind(kinds[0]);
    setDevice('Desktop');
    setBefore(false);
    setNode(0);
    setStatus('Preview reset to Dashboard.');
  }
  const visible = before ? accepted : draft;
  return (
    <div className="research-demo genedit-demo">
      <div className="research-workspace">
        <div className="research-controls">
          <span className="eyebrow">PROMPT → PREVIEW → REFINE</span>
          <h3>An idea, taking shape.</h3>
          <label htmlFor={`${id}-kind`}>Choose an interface</label>
          <select id={`${id}-kind`} value={kind} onChange={(e) => setKind(e.target.value)}>
            {kinds.map((k) => (
              <option key={k}>{k}</option>
            ))}
          </select>
          <div className="prepared-prompt">
            <Sparkles size={15} />
            <p>{prompts[kinds.indexOf(kind)]}</p>
            <small>Prepared prompt · simulated response</small>
          </div>
          <div className="lab-control-actions">
            <button className="button button-primary" disabled={busy} onClick={preview}>
              <Play size={15} />
              {busy ? 'Assembling…' : 'Preview concept'}
            </button>
            <button className="icon-button" aria-label="Reset concept preview" onClick={reset}>
              <RotateCcw size={17} />
            </button>
          </div>
          <details className="customize-controls" open>
            <summary>Customize the interface</summary>
            <fieldset className="accent-picker">
              <legend>Color accent</legend>
              {[
                ['Blue', '#397bff'],
                ['Green', '#38745e'],
                ['Terracotta', '#ab533c'],
              ].map(([label, color]) => (
                <button
                  key={color}
                  aria-label={`${label} accent`}
                  aria-pressed={draft.accent === color}
                  style={{ background: color }}
                  onClick={() => setDraft((d) => ({ ...d, accent: color }))}
                >
                  {draft.accent === color && <Check size={15} />}
                </button>
              ))}
            </fieldset>
            <div className="customize-grid">
              {(['layout', 'spacing', 'type'] as const).map((key) => (
                <div key={key}>
                  <label htmlFor={`${id}-${key}`}>
                    {key === 'type' ? 'Typography' : key === 'layout' ? 'Layout' : 'Spacing'}
                  </label>
                  <select
                    id={`${id}-${key}`}
                    value={draft[key]}
                    onChange={(e) => setDraft((d) => ({ ...d, [key]: e.target.value }))}
                  >
                    {(key === 'layout'
                      ? ['Grid', 'Stack']
                      : key === 'spacing'
                        ? ['Comfortable', 'Compact']
                        : ['Modern', 'Editorial']
                    ).map((v) => (
                      <option key={v}>{v}</option>
                    ))}
                  </select>
                </div>
              ))}
            </div>
            <label className="component-option">
              <input
                type="checkbox"
                checked={draft.components}
                onChange={(e) => setDraft((d) => ({ ...d, components: e.target.checked }))}
              />
              Show supporting components
            </label>
          </details>
        </div>
        <div className="research-preview">
          <div className="device-toolbar" role="group" aria-label="Preview device">
            {[
              ['Desktop', Monitor],
              ['Tablet', Tablet],
              ['Mobile', Smartphone],
            ].map(([label, Icon]) => {
              const DeviceIcon = Icon as typeof Monitor;
              return (
                <button
                  key={String(label)}
                  aria-label={`${label} preview`}
                  aria-pressed={device === label}
                  onClick={() => setDevice(String(label))}
                >
                  <DeviceIcon size={16} />
                  <span>{String(label)}</span>
                </button>
              );
            })}
          </div>
          <div className="lab-preview-caption">
            <span>{before ? 'ACCEPTED / BEFORE' : 'PENDING / AFTER'}</span>
            <span>{visible.kind}</span>
          </div>
          <div
            className={`preview-device device-${device.toLowerCase()} ${busy ? 'is-assembling' : ''}`}
            data-layout={visible.layout}
            data-spacing={visible.spacing}
            data-type={visible.type}
            data-components={visible.components}
            aria-busy={busy}
          >
            <DemoPreview kind={visible.kind} accent={visible.accent} />
            {busy && (
              <span className="assembly-indicator" aria-hidden="true">
                Interpreting intent → assembling components
              </span>
            )}
          </div>
          <div className="review-actions">
            <button aria-pressed={before} onClick={() => setBefore(!before)}>
              {before ? 'Show after' : 'Compare before'}
            </button>
            <button
              onClick={() => {
                setAccepted(draft);
                setBefore(false);
                setStatus('Changes accepted in this demo.');
              }}
            >
              Accept changes <Check size={14} />
            </button>
            <button
              onClick={() => {
                setDraft(accepted);
                setKind(accepted.kind);
                setBefore(false);
                setStatus('Pending changes rejected.');
              }}
            >
              Reject changes
            </button>
          </div>
          <p className="demo-status" role="status">
            {status}
          </p>
        </div>
      </div>
      <div className="architecture">
        <span className="eyebrow">EXPLORE THE PROPOSED ARCHITECTURE</span>
        <div className="architecture-nodes" role="group" aria-label="GenEdit architecture">
          {architecture.map(([label], i) => (
            <button key={label} aria-pressed={node === i} onClick={() => setNode(i)}>
              <span>0{i + 1}</span>
              {label}
              {i < 5 && <ArrowRight size={12} />}
            </button>
          ))}
        </div>
        <p aria-live="polite">{architecture[node][1]}</p>
      </div>
      <p className="lab-disclosure">
        Portfolio simulation: predefined examples, not live AI generation or a completed GenEdit UI
        integration. The academic project remains Phase-I research.
      </p>
    </div>
  );
}

const samples = [
  {
    name: 'Reusable water bottle',
    season: 'Warm-weather routines',
    strategy: 'Explain reuse, everyday convenience and the product’s verified materials.',
    promotion:
      'Illustrate a starter bundle and a practical care guide. Validate pricing and demand before a campaign.',
    icon: '◒',
  },
  {
    name: 'Study planner',
    season: 'Back-to-study periods',
    strategy: 'Demonstrate weekly planning through a student-focused product walkthrough.',
    promotion:
      'Offer a sample planning page and a stationery pairing, subject to actual product availability.',
    icon: '▤',
  },
  {
    name: 'Desk lamp',
    season: 'Workspace refresh periods',
    strategy: 'Show a clear desk setup and explain only documented lighting features.',
    promotion:
      'Explore a workspace-themed campaign. Confirm stock, pricing and customer interest first.',
    icon: '◐',
  },
];
export function NexlaunDemo() {
  const id = useId(),
    { reduced } = useMotionPreference();
  const [sample, setSample] = useState(0),
    [result, setResult] = useState<number | null>(null),
    [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  const project = projects.find((p) => p.slug === 'nexlaun-ai')!;
  function analyze() {
    setBusy(true);
    const done = () => {
      setResult(sample);
      setBusy(false);
    };
    if (reduced) done();
    else timer.current = setTimeout(done, motionSettings.processing);
  }
  return (
    <div className="research-demo nexlaun-demo">
      <div className="nexlaun-workspace">
        <div className="research-controls">
          <span className="eyebrow">PRODUCT → POSSIBILITIES</span>
          <h3>A smarter starting point.</h3>
          <p>Explore how a product can inform a marketing direction.</p>
          <label htmlFor={`${id}-product`}>Sample product</label>
          <select
            id={`${id}-product`}
            value={sample}
            disabled={busy}
            onChange={(e) => setSample(Number(e.target.value))}
          >
            {samples.map((s, i) => (
              <option key={s.name} value={i}>
                {s.name}
              </option>
            ))}
          </select>
          <div className="sample-product-object" aria-hidden="true">
            {samples[sample].icon}
          </div>
          <div className="lab-control-actions">
            <button className="button button-primary" disabled={busy} onClick={analyze}>
              {busy ? 'Exploring…' : 'Explore recommendations'}
              <Sparkles size={15} />
            </button>
            <button
              className="icon-button"
              aria-label="Reset Nexlaun demo"
              onClick={() => {
                if (timer.current) clearTimeout(timer.current);
                setBusy(false);
                setResult(null);
                setSample(0);
              }}
            >
              <RotateCcw size={16} />
            </button>
          </div>
        </div>
        <div className="recommendation-panel" aria-live="polite" aria-busy={busy}>
          {result === null ? (
            <div className="recommendation-empty">
              <span>✦</span>
              <h4>
                From information
                <br />
                <em>to a direction.</em>
              </h4>
              <p>Select a sample to reveal three illustrative recommendations.</p>
            </div>
          ) : (
            <>
              <span className="eyebrow">ILLUSTRATIVE INSIGHTS / {samples[result].name}</span>
              {[
                ['01', 'Seasonal opportunity', samples[result].season],
                ['02', 'Marketing direction', samples[result].strategy],
                ['03', 'Promotional idea', samples[result].promotion],
              ].map(([n, title, body]) => (
                <div className="recommendation" key={`${result}-${n}`}>
                  <span>{n}</span>
                  <div>
                    <h4>{title}</h4>
                    <p>{body}</p>
                  </div>
                </div>
              ))}
            </>
          )}
        </div>
      </div>
      <ol className="nexlaun-flow">
        {project.workflow.map((step, i) => (
          <li key={step}>
            <span>0{i + 1}</span>
            {step}
          </li>
        ))}
      </ol>
      <p className="lab-disclosure">
        Simulated portfolio demo using predefined examples. No live AI, market data, predictive
        accuracy or business results are implied.
      </p>
    </div>
  );
}
