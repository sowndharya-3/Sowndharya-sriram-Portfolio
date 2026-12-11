'use client';
import { useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowRight,
  ArrowUpRight,
  BookOpen,
  FlaskConical,
  Heart,
  Layers3,
  ListChecks,
  Search,
  Shirt,
  ShoppingBasket,
  Sparkles,
  Sun,
  ScanLine,
  Warehouse,
} from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { projects, projectFilters } from '@/data';
import { ProjectVisual } from './project-visual';
import { SectionHeading } from './sections';
import { useMotionPreference, motionSettings } from './motion-preferences';

const icons: Record<string, typeof Heart> = {
  matrimonial: Heart,
  'genedit-ui': Sparkles,
  'sol-ai': Sun,
  'crm-platform': Layers3,
  zingmart: ShoppingBasket,
  'nexlaun-ai': Sparkles,
  ghoster: Shirt,
  'victory-educational': BookOpen,
  'dbs-agencies': ListChecks,
  'new-gen-bio-science': FlaskConical,
  'predictive-maintenance': ScanLine,
  'lead-management-platform': Warehouse,
};

export function ProjectShowcase() {
  const [filter, setFilter] = useState('All');
  const [slug, setSlug] = useState(projects[0].slug);
  const [query, setQuery] = useState('');
  const { reduced } = useMotionPreference();
  const matchesSearch = (p: (typeof projects)[number]) =>
    `${p.title} ${p.description} ${p.industry} ${p.filters.join(' ')}`
      .toLowerCase()
      .includes(query.trim().toLowerCase());
  const filtered = projects.filter(
    (p) => (filter === 'All' || p.filters.includes(filter)) && matchesSearch(p),
  );
  const selected = filtered.find((p) => p.slug === slug) || filtered[0];
  const position = selected ? filtered.indexOf(selected) : -1;
  function step(direction: number) {
    setSlug(filtered[(position + direction + filtered.length) % filtered.length].slug);
  }
  return (
    <section id="projects" className="projects-section wrap section-space">
      <SectionHeading
        label={`SELECTED WORK / 01—${String(projects.length).padStart(2, '0')}`}
        title="Built with purpose."
        emphasis="Made to matter."
        description={`${projects.length} selected projects. Different industries, shared intention. Choose a project to step inside the work.`}
      />
      <div className="project-filters" role="group" aria-label="Filter projects">
        {projectFilters.map((f) => {
          const count = projects.filter((p) => f === 'All' || p.filters.includes(f)).length;
          return (
            <motion.button
              key={f}
              aria-label={f}
              aria-pressed={filter === f}
              onClick={() => setFilter(f)}
              whileHover={reduced ? undefined : { y: -2 }}
              whileTap={reduced ? undefined : { scale: 0.98 }}
            >
              {filter === f && (
                <motion.span
                  className="project-filter-active"
                  layoutId="project-filter-active"
                  transition={reduced ? { duration: 0 } : motionSettings.spring}
                />
              )}
              <span>{f}</span>
              <motion.small
                aria-hidden="true"
                key={count}
                initial={false}
                animate={{ opacity: 1, scale: !reduced && filter === f ? [1, 1.14, 1] : 1 }}
                transition={{ duration: reduced ? 0 : 0.25 }}
              >
                {count}
              </motion.small>
            </motion.button>
          );
        })}
      </div>
      <div className="project-explorer-toolbar">
        <span className="eyebrow">A collection across industries</span>
        <label className="project-search">
          <Search size={16} />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Find a project or industry"
            type="search"
          />
        </label>
      </div>
      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} of {projects.length} projects.
        {selected && ` Previewing ${selected.title}.`}
      </p>
      {selected ? (
        <div className="project-browser">
          <div className="project-index" role="group" aria-label="Select a project preview">
            {filtered.map((p) => {
              const Icon = icons[p.slug] || Layers3;
              return (
                <motion.button
                  layout={!reduced}
                  transition={motionSettings.spring}
                  key={p.slug}
                  className="project-index-item depth-card"
                  aria-pressed={selected.slug === p.slug}
                  aria-controls="selected-project-preview"
                  onClick={() => setSlug(p.slug)}
                >
                  <span className="project-index-number">
                    {p.id}
                    <Icon size={17} aria-hidden="true" />
                  </span>
                  <span>
                    <strong>{p.title}</strong>
                    <small>{p.classification}</small>
                  </span>
                  <ArrowUpRight className="project-index-arrow" size={17} aria-hidden="true" />
                </motion.button>
              );
            })}
          </div>
          <div className="project-preview-column">
            <div className="project-paging" role="group" aria-label="Browse selected projects">
              <span>
                <strong>{String(position + 1).padStart(2, '0')}</strong> /{' '}
                {String(filtered.length).padStart(2, '0')}
              </span>
              <div>
                <button
                  aria-label="Previous project preview"
                  onClick={() => step(-1)}
                  disabled={filtered.length < 2}
                >
                  <ArrowLeft size={18} />
                </button>
                <button
                  aria-label="Next project preview"
                  onClick={() => step(1)}
                  disabled={filtered.length < 2}
                >
                  <ArrowRight size={18} />
                </button>
              </div>
            </div>
            <AnimatePresence mode="wait" initial={false}>
              <motion.article
                id="selected-project-preview"
                className={`project-stage project-${selected.slug}`}
                key={selected.slug}
                initial={reduced ? false : { opacity: 0, y: 15 }}
                animate={{ opacity: 1, y: 0 }}
                exit={reduced ? undefined : { opacity: 0, y: -8 }}
                transition={{ duration: reduced ? 0 : 0.23 }}
              >
                <Link
                  href={`/projects/${selected.slug}/`}
                  className="project-image-link"
                  aria-label={`View ${selected.title} case study`}
                >
                  <ProjectVisual slug={selected.slug} />
                  <span className="preview-hover">
                    Explore case study <ArrowUpRight size={16} />
                  </span>
                </Link>
                <div className="project-stage-copy">
                  <div>
                    <span className="eyebrow">{selected.category}</span>
                    <h3>{selected.title}</h3>
                    <p>{selected.description}</p>
                  </div>
                  <div className="project-stage-actions">
                    <span>{selected.status}</span>
                    <Link className="button button-outline" href={`/projects/${selected.slug}/`}>
                      View case study <ArrowUpRight size={16} />
                    </Link>
                  </div>
                </div>
                <dl className="project-preview-facts">
                  <div>
                    <dt>My role</dt>
                    <dd>{selected.roleLabel}</dd>
                  </div>
                  <div>
                    <dt>{selected.technologyStatus}</dt>
                    <dd>
                      {selected.stack.length
                        ? selected.stack.join(' · ')
                        : 'Technology details await original project records.'}
                    </dd>
                  </div>
                </dl>
              </motion.article>
            </AnimatePresence>
          </div>
        </div>
      ) : (
        <div className="project-empty">
          <h3>No projects match this selection.</h3>
          <p>Try another name, industry or category.</p>
          <button
            className="button button-outline"
            onClick={() => {
              setQuery('');
              setFilter('All');
            }}
          >
            Show all projects
          </button>
        </div>
      )}
    </section>
  );
}
