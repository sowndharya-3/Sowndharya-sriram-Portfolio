'use client';
import { useState } from 'react';
import Link from 'next/link';
import dynamic from 'next/dynamic';
import { ArrowUpRight, FlaskConical } from 'lucide-react';
import { projects } from '@/data';
import { ProjectVisual } from './project-visual';
import { SectionHeading } from './sections';
const GenEditDemo = dynamic(() => import('./research-demos').then((m) => m.GenEditDemo), {
  loading: () => <p className="demo-loading">Loading the interface experiment…</p>,
});
const NexlaunDemo = dynamic(() => import('./research-demos').then((m) => m.NexlaunDemo), {
  loading: () => <p className="demo-loading">Loading the marketing experiment…</p>,
});
export function AcademicShowcase() {
  const [slug, setSlug] = useState('genedit-ui'),
    [demo, setDemo] = useState(false);
  const project = projects.find((p) => p.slug === slug)!;
  return (
    <section id="academic" className="academic-section section-space">
      <div className="wrap">
        <SectionHeading
          label="ACADEMIC INNOVATION / TWO CHAPTERS"
          title="Research beyond"
          emphasis="the classroom."
        />
        <div className="academic-tabs" role="group" aria-label="Academic research projects">
          {[
            ['genedit-ui', '01 / Postgraduate', 'GenEdit UI'],
            ['nexlaun-ai', '02 / Undergraduate', 'Nexlaun AI'],
          ].map(([id, level, name]) => (
            <button
              key={id}
              aria-pressed={slug === id}
              onClick={() => {
                setSlug(id);
                setDemo(false);
              }}
            >
              <span>{level}</span>
              <strong>{name}</strong>
              <ArrowUpRight size={20} />
            </button>
          ))}
        </div>
        <div className="academic-feature">
          <div className="academic-copy">
            <span className="eyebrow">
              <FlaskConical size={15} />
              {project.classification}
            </span>
            <h3>
              {project.title}
              <em>.</em>
            </h3>
            <p className="academic-tagline">{project.headline}</p>
            <p>{project.description}</p>
            <span className="research-status">{project.status}</span>
            <div className="academic-actions">
              <button
                className="button button-primary"
                aria-expanded={demo}
                aria-controls="academic-demo"
                onClick={() => setDemo(!demo)}
              >
                {demo ? 'Close experiment' : 'Try the portfolio demo'}
                <ArrowUpRight size={16} />
              </button>
              <Link href={`/projects/${slug}/`} className="text-link">
                Read the research ↗
              </Link>
            </div>
          </div>
          <Link
            href={`/projects/${slug}/`}
            className="project-image-link academic-art"
            aria-label={`Explore ${project.title} research`}
          >
            <ProjectVisual slug={slug} />
          </Link>
        </div>
        {demo && (
          <div id="academic-demo" className="academic-demo">
            {slug === 'genedit-ui' ? <GenEditDemo /> : <NexlaunDemo />}
          </div>
        )}
      </div>
    </section>
  );
}
export function AcademicCaseDemo({ slug }: { slug: string }) {
  const [open, setOpen] = useState(false);
  if (slug !== 'genedit-ui' && slug !== 'nexlaun-ai') return null;
  return (
    <section className="case-experiment">
      <span className="eyebrow">INTERACTIVE PORTFOLIO EXPERIMENT</span>
      <h2>
        Explore the <em>possibilities.</em>
      </h2>
      <p>A clearly labelled simulation inspired by the academic concept.</p>
      <button
        className="button button-primary"
        aria-expanded={open}
        aria-controls="case-demo"
        onClick={() => setOpen(!open)}
      >
        {open ? 'Close experiment' : 'Try the portfolio demo'}
        <ArrowUpRight size={16} />
      </button>
      {open && (
        <div id="case-demo">{slug === 'genedit-ui' ? <GenEditDemo /> : <NexlaunDemo />}</div>
      )}
    </section>
  );
}
