'use client';
import { useState } from 'react';
import Link from 'next/link';
import { ArrowLeft, ArrowRight, ArrowUpRight, ChevronDown, Search } from 'lucide-react';
import { AnimatePresence, motion } from 'motion/react';
import { projects, projectFilters } from '@/data';
import { ProjectVisual } from './project-visual';
import { SectionHeading } from './sections';
import { useMotionPreference, motionSettings } from './motion-preferences';

const shortNames: Record<string, string> = {
  All: 'All work',
  'Web Applications': 'Web',
  'Mobile Applications': 'Mobile',
  'CRM & Business Operations': 'CRM',
  'Generative AI': 'Gen AI',
  'Artificial Intelligence': 'AI',
};

const categories = projectFilters.map((name) => ({
  name,
  label: shortNames[name] ?? name,
  count: projects.filter((p) => name === 'All' || p.filters.includes(name)).length,
}));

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
        label="Selected work"
        title="Built with purpose."
        emphasis="Made to matter."
        description="Choose a project to see the interface, my role and how it was built."
      />
      <div className="project-explorer-toolbar">
        <div className="project-filters" role="group" aria-label="Filter projects">
          {categories.map(({ name, label, count }) => (
            <motion.button
              key={name}
              title={`${name} (${count})`}
              aria-label={name}
              aria-pressed={filter === name}
              onClick={() => setFilter(name)}
              whileTap={reduced ? undefined : { scale: 0.98 }}
            >
              {label}
              {filter === name && (
                <motion.span
                  className="project-filter-active"
                  layoutId="project-filter-active"
                  transition={reduced ? { duration: 0 } : motionSettings.spring}
                />
              )}
            </motion.button>
          ))}
        </div>
        <label className="project-picker category-picker">
          <span>{shortNames[filter] ?? filter}</span>
          <ChevronDown size={16} aria-hidden="true" />
          <select
            aria-label="Filter projects"
            value={filter}
            onChange={(event) => setFilter(event.target.value)}
          >
            {categories.map(({ name, count }) => (
              <option key={name} value={name}>
                {name} ({count})
              </option>
            ))}
          </select>
        </label>
        <label className="project-search">
          <Search size={16} aria-hidden="true" />
          <span className="sr-only">Search projects</span>
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search projects"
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
          <div className="project-directory">
            <div className="project-paging" role="group" aria-label="Browse selected projects">
              <span>
                {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
              </span>
              <label className="project-picker">
                <span>{selected.title}</span>
                <ChevronDown size={16} aria-hidden="true" />
                <select
                  aria-label="Select project preview"
                  value={selected.slug}
                  onChange={(event) => setSlug(event.target.value)}
                >
                  {filtered.map((p) => (
                    <option key={p.slug} value={p.slug}>
                      {p.id} · {p.title}
                    </option>
                  ))}
                </select>
              </label>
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
            <div className="project-index" role="group" aria-label="Select a project preview">
              {filtered.map((p) => (
                <motion.button
                  layout={!reduced}
                  transition={motionSettings.spring}
                  key={p.slug}
                  className="project-index-item depth-card"
                  aria-pressed={selected.slug === p.slug}
                  aria-controls="selected-project-preview"
                  onClick={() => setSlug(p.slug)}
                  title={p.classification || p.category}
                >
                  <span className="project-index-number">{p.id}</span>
                  <strong>{p.title}</strong>
                  <ArrowRight className="project-index-arrow" size={17} aria-hidden="true" />
                </motion.button>
              ))}
            </div>
          </div>
          <div className="project-preview-column">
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
