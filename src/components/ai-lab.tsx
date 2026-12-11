'use client';
import { useState } from 'react';
import Link from 'next/link';
import { Blocks, Copy, Sparkles } from 'lucide-react';
import dynamic from 'next/dynamic';
const GenEditDemo = dynamic(() => import('./research-demos').then((m) => m.GenEditDemo), {
  ssr: false,
  loading: () => <p className="demo-loading">Loading the concept workspace…</p>,
});
import { SectionHeading } from './sections';

const promptLibrary = [
  {
    title: 'Requirement analysis',
    task: 'Turn an initial idea into clear requirements.',
    context: 'A small team needs an application for coordinating recurring work.',
    instructions:
      'Identify the users, their goals and the main journeys. Separate confirmed requirements from assumptions. Ask focused questions about missing details.',
    constraints:
      'Do not invent integrations, budgets or deadlines. Include accessibility and failure states.',
    output: 'A scope summary, user stories with acceptance criteria, open questions and risks.',
  },
  {
    title: 'UI generation',
    task: 'Design a responsive overview interface.',
    context: 'A team needs a clear overview of work in progress.',
    instructions:
      'Define the information hierarchy, reusable components and mobile layout. Include loading, empty and error states.',
    constraints:
      'Use semantic HTML, keyboard-accessible controls and readable contrast. Use fictional sample data only.',
    output: 'A component outline, responsive behavior and implementation notes.',
  },
  {
    title: 'Software development',
    task: 'Implement a small, reviewable feature.',
    context: 'An existing application needs a reusable search component.',
    instructions:
      'Inspect the existing conventions. Define the interface, handle empty input and separate state from presentation.',
    constraints: 'Reuse existing dependencies. Do not expose secrets. Preserve unrelated behavior.',
    output: 'A focused implementation, assumptions and a short validation plan.',
  },
  {
    title: 'Debugging',
    task: 'Investigate an inconsistent form submission.',
    context: 'A reproducible report and relevant code are supplied by the developer.',
    instructions:
      'Trace the request, compare expected and actual state, and identify the smallest supported cause. Propose a bounded fix.',
    constraints:
      'Do not claim to have executed code. Clearly label hypotheses and request missing evidence.',
    output: 'Diagnosis, evidence, proposed change and regression checks.',
  },
  {
    title: 'Test case generation',
    task: 'Create functional tests for registration.',
    context: 'The documented registration rules and validation messages are provided.',
    instructions:
      'Cover the happy path, boundary values, invalid input, network failure and retry behavior.',
    constraints:
      'Derive tests from the supplied requirements. Do not invent authentication or verification rules.',
    output: 'A table of prerequisites, inputs, steps and expected outcomes.',
  },
  {
    title: 'Documentation',
    task: 'Write a useful feature handover.',
    context: 'The final implementation and confirmed release notes are supplied.',
    instructions:
      'Explain the purpose, user flow, configuration and known limitations. Include setup and troubleshooting steps.',
    constraints:
      'Do not claim planned features are released. Never include credentials or personal customer records.',
    output: 'A concise handover with verified behavior, setup, limitations and references.',
  },
];
export function AILab() {
  const [tab, setTab] = useState('playground'),
    [prompt, setPrompt] = useState(0),
    [copyState, setCopyState] = useState('Copy prompt');
  const item = promptLibrary[prompt];
  const text = `TASK\n${item.task}\n\nCONTEXT\n${item.context}\n\nINSTRUCTIONS\n${item.instructions}\n\nCONSTRAINTS\n${item.constraints}\n\nEXPECTED OUTPUT\n${item.output}`;
  async function copy() {
    try {
      await navigator.clipboard.writeText(text);
      setCopyState('Copied');
    } catch {
      setCopyState('Select the prompt text to copy');
    }
  }
  return (
    <section id="ai-lab" className="ai-section section-space">
      <div className="wrap">
        <SectionHeading
          label="EXPERIMENTS IN POSSIBILITY"
          title="Beyond traditional"
          emphasis="development."
          description="AI is part of my process. Curiosity drives the experiment; human judgment shapes the result."
        />
        <div className="lab-shell">
          <div className="lab-topbar">
            <span>
              <Sparkles size={17} /> THE AI LAB
            </span>
            <span className="lab-status">Human-led exploration</span>
          </div>
          <div className="lab-tabs" role="group" aria-label="AI lab views">
            {[
              ['playground', 'GenEdit UI concept'],
              ['prompts', 'Prompt library'],
              ['workflow', 'My AI workflow'],
            ].map(([id, label]) => (
              <button key={id} aria-pressed={tab === id} onClick={() => setTab(id)}>
                {label}
              </button>
            ))}
          </div>
          {tab === 'playground' ? (
            <GenEditDemo />
          ) : tab === 'prompts' ? (
            <div className="prompt-library">
              <div className="prompt-menu">
                <span className="eyebrow">A BETTER STARTING POINT</span>
                <h3>
                  Clear context.
                  <br />
                  <em>Better questions.</em>
                </h3>
                {promptLibrary.map((p, i) => (
                  <button
                    key={p.title}
                    aria-pressed={prompt === i}
                    onClick={() => {
                      setPrompt(i);
                      setCopyState('Copy prompt');
                    }}
                  >
                    {p.title}
                  </button>
                ))}
              </div>
              <div className="prompt-code">
                <div>
                  <span>Original demonstration prompt</span>
                  <button className="text-link" onClick={copy}>
                    <Copy size={15} />
                    {copyState}
                  </button>
                </div>
                <pre tabIndex={0}>{text}</pre>
              </div>
            </div>
          ) : (
            <div className="ai-workflow">
              <h3>
                AI helps me explore.
                <br />
                <em>I own the decisions.</em>
              </h3>
              <div className="ai-workflow-stages">
                {[
                  'Idea',
                  'Structured prompt',
                  'Code generation',
                  'Human review',
                  'Testing',
                  'Refinement',
                  'Deployment',
                ].map((s, i) => (
                  <div key={s}>
                    <span>{String(i + 1).padStart(2, '0')}</span>
                    {s}
                  </div>
                ))}
              </div>
              <p>
                I use AI to help reason through requirements, explore interfaces and support coding,
                debugging and test preparation. Generated work still needs review for correctness,
                security, accessibility and fit with the actual requirements.
              </p>
            </div>
          )}
          <div className="lab-footer">
            <span>
              <Blocks size={16} /> GenEdit UI · M.E. research · Ongoing
            </span>
            <Link className="text-link" href="/projects/genedit-ui/">
              Explore the research
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
}
