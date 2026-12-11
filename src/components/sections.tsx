'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { motion } from 'motion/react';
import { useMotionPreference } from './motion-preferences';
import { useAmbient } from './immersive';
import { Check, ChevronDown, Code2, Copy, Layers3, MapPin, Plus, Sparkles } from 'lucide-react';
import {
  certifications,
  education,
  experience,
  person,
  projects,
  skillGroups,
  workflow,
  publicPhone,
} from '@/data';
import { ResumeButton, SocialLinks } from './chrome';
import { Reveal, Count } from './motion';

export function SectionHeading({
  label,
  title,
  emphasis,
  description,
}: {
  label: string;
  title: string;
  emphasis?: string;
  description?: string;
}) {
  const { reduced } = useMotionPreference();
  return (
    <motion.div
      className="section-heading"
      initial={false}
      whileInView={
        reduced ? undefined : { clipPath: ['inset(0 0 12%)', 'inset(-5% -5%)'], opacity: [0.7, 1] }
      }
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.7 }}
    >
      <div>
        <span className="eyebrow">{label}</span>
        <h2>
          {title}
          {emphasis && (
            <>
              <br />
              <em>{emphasis}</em>
            </>
          )}
        </h2>
      </div>
      {description && <p>{description}</p>}
    </motion.div>
  );
}

export function HeroSection() {
  const { reduced } = useMotionPreference();
  const { ref: art, active } = useAmbient<HTMLDivElement>();
  return (
    <section id="home" className="hero wrap">
      <div className="hero-topline">
        <span className="hero-location">
          <MapPin size={13} /> Erode, Tamil Nadu
        </span>
      </div>
      <div className="hero-grid">
        <div className="hero-copy">
          <span className="hello">Hello, I’m</span>
          <h1>
            Sowndharya <em>S.</em>
          </h1>
          <div className="hero-roles">
            <span>Full-Stack Developer.</span>
            <span>Project Manager.</span>
            <span>Generative AI Enthusiast.</span>
          </div>
          <p className="hero-description">
            From concept to code, and strategy to execution.
            <br />I turn thoughtful ideas into digital experiences
            <br className="desktop-break" /> with purpose.
          </p>
          <div className="hero-actions">
            <a href="#projects" className="button button-primary">
              Explore My Work
            </a>
            <a href="#contact" className="button button-outline">
              Let’s Connect
            </a>
          </div>
          <div className="hero-secondary">
            <SocialLinks />
            <span />
            <ResumeButton className="button-quiet" />
          </div>
        </div>
        <div
          ref={art}
          className="hero-art"
          data-ambient={active}
          onPointerMove={(e) => {
            if (reduced || e.pointerType !== 'mouse') return;
            const r = e.currentTarget.getBoundingClientRect();
            art.current?.style.setProperty('--px', `${(e.clientX - r.left - r.width / 2) / 45}px`);
            art.current?.style.setProperty('--py', `${(e.clientY - r.top - r.height / 2) / 45}px`);
          }}
          onPointerLeave={() => {
            art.current?.style.setProperty('--px', '0px');
            art.current?.style.setProperty('--py', '0px');
          }}
        >
          <div className="portrait-orbit orbit-outer" />
          <div className="portrait-orbit orbit-inner" />
          <div className="portrait-halo" />
          <span className="portrait-grid" />
          <Image
            src="/images/sowndharya-hero.webp"
            alt="AI-enhanced portrait of Sowndharya S with glasses, loose dark hair and a navy blazer"
            width={1086}
            height={1448}
            priority
            sizes="(max-width: 700px) 90vw, 45vw"
            className="hero-portrait"
          />
          <span className="art-tag tag-top">
            <Code2 size={14} /> thoughtfully built.
          </span>
          <span className="art-tag tag-bottom">
            <Sparkles size={14} /> human-led. AI-assisted.
          </span>
          <span className="portrait-caption">CURIOUS MIND / CREATIVE ENGINEERING</span>
        </div>
      </div>
      <div className="hero-bottom">
        <p>
          I build digital experiences
          <br />
          that <em>think, work and evolve.</em>
        </p>
        <a href="#about" className="scroll-cue" aria-label="Scroll to About Sowndharya">
          <span>SCROLL TO DISCOVER</span>
          <ChevronDown size={18} />
        </a>
      </div>
    </section>
  );
}

export function ProfessionalHighlights() {
  return (
    <section className="highlights wrap" aria-label="Professional highlights">
      <div className="highlight-main">
        <strong>
          <Count value={Number.parseFloat(person.experience)} decimals={1} suffix="+" />
          <span>years</span>
        </strong>
        <p>
          Professional experience
          <br />
          including internship
        </p>
      </div>
      <div>
        <strong>
          <Count value={experience.length} pad />
          <span>companies</span>
        </strong>
        <p>A growing professional journey</p>
      </div>
      <div>
        <strong>
          <Count value={projects.length} pad />
          <span>featured projects</span>
        </strong>
        <p>Professional work & academic research</p>
      </div>
      <div className="highlight-capabilities">
        <span>
          <Layers3 size={16} /> Full-stack development
        </span>
        <span>
          <Code2 size={16} /> Web + mobile
        </span>
        <span>
          <Sparkles size={16} /> Generative AI & research
        </span>
        <span>Enterprise & CRM solutions</span>
        <span>E-commerce platforms</span>
        <span>Multi-industry development</span>
      </div>
    </section>
  );
}

export function AboutSection() {
  return (
    <section id="about" className="about light-section">
      <div className="wrap about-grid">
        <Reveal className="about-visual">
          <div className="about-arch">
            <span className="about-outline">S.</span>
            <Image
              src="/images/sowndharya-portrait.webp"
              alt="Sowndharya S, AI-enhanced professional portrait"
              width={420}
              height={560}
              sizes="(max-width: 700px) 70vw, 350px"
            />
          </div>
          <div className="about-caption">
            <span>
              Curious by nature.
              <br />
              Intentional by design.
            </span>
            <span className="about-mark" aria-hidden="true">
              ↗
            </span>
          </div>
        </Reveal>
        <Reveal className="about-copy">
          <span className="eyebrow">THE PERSON BEHIND THE PIXELS</span>
          <h2>
            More than just
            <br />
            <em>a developer.</em>
          </h2>
          <p className="about-lead">
            I connect the dots between
            <br />
            people, products and possibilities.
          </p>
          <p>{person.introduction}</p>
          <p>{person.industryIntroduction}</p>
          <p>
            Alongside my M.E. studies, I’m exploring how Generative AI can make software development
            more intuitive—with thoughtful human decisions at every step.
          </p>
          <div className="about-values">
            <span>Technical expertise</span>
            <span>Creative thinking</span>
            <span>Professional leadership</span>
          </div>
        </Reveal>
      </div>
    </section>
  );
}

export function ExperienceTimeline() {
  const [selected, setSelected] = useState(0);
  const [area, setArea] = useState(-1);
  return (
    <section id="experience" className="experience light-section section-space">
      <div className="wrap">
        <SectionHeading
          label="THE PROFESSIONAL JOURNEY"
          title="Growing through"
          emphasis="the work."
          description="Hands-on development and project ownership, with a focus on the details that connect an idea to its implementation."
        />
        <div className="experience-list">
          <div className="career-path" role="group" aria-label="Professional timeline">
            <button
              aria-pressed={selected === 1}
              onClick={() => {
                setSelected(1);
                setArea(-1);
              }}
            >
              <span>2025 → 2026 / amasQIS.ai</span>
              <strong>Intern → UI/UX Designer → Frontend Developer</strong>
            </button>
            <span aria-hidden="true">↗</span>
            <button
              aria-pressed={selected === 0}
              onClick={() => {
                setSelected(0);
                setArea(-1);
              }}
            >
              <span>2026 → Present / seo9ine</span>
              <strong>Project Manager & Developer</strong>
            </button>
          </div>
          {experience
            .filter((_, i) => i === selected)
            .map((job) => (
              <Reveal className="experience-row" key={job.company}>
                <div className="experience-date">
                  <span className="timeline-dot" />
                  <span>{job.dates}</span>
                  <small>{selected === 0 ? 'Current role' : 'Internship to full-time'}</small>
                </div>
                <div className="experience-detail">
                  <span className="eyebrow">{job.company}</span>
                  <h3>{job.role}</h3>
                  <p>{job.note}</p>
                  <details open>
                    <summary>
                      Responsibilities <Plus size={18} />
                    </summary>
                    <div
                      className="responsibility-tabs"
                      role="group"
                      aria-label="Responsibility areas"
                    >
                      {[
                        'Overview',
                        ...(selected === 0
                          ? ['Development', 'Coordination', 'Integration & QA', 'Generative AI']
                          : [
                              'CRM lifecycle',
                              'Energy platform',
                              'Integration & QA',
                              'Generative AI',
                            ]),
                      ].map((label, i) => (
                        <button
                          key={label}
                          aria-pressed={area === i - 1}
                          onClick={() => setArea(i - 1)}
                        >
                          {label}
                        </button>
                      ))}
                    </div>
                    <ul aria-live="polite">
                      {job.responsibilities
                        .filter((_, i) => area === -1 || area === i)
                        .map((r) => (
                          <li key={r}>{r}</li>
                        ))}
                    </ul>
                  </details>
                  <div className="experience-projects">
                    {job.projectSlugs.map((slug) => (
                      <Link key={slug} href={`/projects/${slug}/`}>
                        {projects.find((p) => p.slug === slug)?.title}
                      </Link>
                    ))}
                  </div>
                </div>
              </Reveal>
            ))}
        </div>
      </div>
    </section>
  );
}

const skillExplanations: Record<string, string> = {
  'React.js': 'Component-based interfaces, reusable UI and responsive application experiences.',
  JavaScript: 'Interactive interfaces, application behavior and frontend development.',
  'Node.js': 'Server-side application development and API workflows.',
  PHP: 'Backend logic and web application development.',
  'Prisma ORM': 'Structured data access with an object-relational mapping workflow.',
  'Prompt Engineering':
    'Clear context, explicit constraints and expected outputs for development tasks.',
  ChatGPT:
    'AI-assisted requirements, documentation, debugging and test preparation, with human review.',
  'Vibe Coding':
    'An iterative cycle of structured prompts, generated code, review, testing and refinement.',
  React: 'Component-based interfaces and reusable application views.',
};
export function SkillsPlayground() {
  const [category, setCategory] = useState(0),
    [selected, setSelected] = useState('React.js'),
    [staticView, setStaticView] = useState(false);
  const { ref: orbit, active, fine } = useAmbient<HTMLDivElement>(staticView);
  useEffect(() => {
    const select = (event: Event) => {
      const { label, group } = (event as CustomEvent<{ label: string; group: number }>).detail;
      setCategory(group);
      setSelected(label);
      setStaticView(false);
    };
    window.addEventListener('portfolio-skill', select);
    return () => window.removeEventListener('portfolio-skill', select);
  }, []);
  const group = skillGroups[category];
  const { reduced } = useMotionPreference();
  return (
    <section id="skills" className="skills-section wrap section-space">
      <SectionHeading
        label="TOOLS, WITH INTENTION"
        title="The stack behind"
        emphasis="my work."
        description="A connected toolkit for building interfaces, shaping application logic and coordinating the work around it."
      />
      <div className="skills-toolbar">
        <div className="skill-categories" role="group" aria-label="Skill categories">
          {skillGroups.map((g, i) => (
            <button
              key={g.name}
              aria-pressed={i === category}
              onClick={() => {
                setCategory(i);
                setSelected(g.items[0]);
              }}
            >
              {g.name}
            </button>
          ))}
        </div>
        <button
          className="text-link"
          onClick={() => setStaticView(!staticView)}
          aria-pressed={staticView}
        >
          {staticView ? 'Playground view' : 'List view'}
        </button>
      </div>
      {staticView ? (
        <div className="skills-static">
          {skillGroups.map((g) => (
            <div key={g.name}>
              <h3>{g.name}</h3>
              <p>{g.items.join(' · ')}</p>
            </div>
          ))}
        </div>
      ) : (
        <div className="skills-interactive">
          <div
            ref={orbit}
            className="skills-orbit"
            data-ambient={active}
            aria-label={`${group.name} skills; select a skill to learn more`}
          >
            <div className="skill-orbit-line line-one" />
            <div className="skill-orbit-line line-two" />
            <span className="orbit-center" aria-hidden="true">
              <Code2 size={28} />
            </span>
            {group.items.map((skill, i) => (
              <motion.button
                className={`skill-bubble bubble-${i} ${selected === skill ? 'selected' : ''}`}
                key={skill}
                aria-pressed={selected === skill}
                onClick={() => setSelected(skill)}
                drag={!reduced && fine}
                dragConstraints={{ left: -22, right: 22, top: -18, bottom: 18 }}
                dragElastic={0.15}
                dragSnapToOrigin
                animate={active ? { y: [0, i % 2 === 0 ? -7 : 7, 0] } : { y: 0 }}
                transition={{
                  repeat: active ? Infinity : 0,
                  duration: active ? 5 + i : 0.2,
                  ease: 'easeInOut',
                }}
              >
                {skill === 'React.js' ? (
                  <span className="react-symbol" aria-hidden="true">
                    ⚛
                  </span>
                ) : (
                  <span className="skill-initial" aria-hidden="true">
                    {skill === 'JavaScript'
                      ? 'JS'
                      : skill === 'HTML5'
                        ? '<>'
                        : skill === 'CSS3'
                          ? '#'
                          : skill.slice(0, 2)}
                  </span>
                )}
                <span>{skill}</span>
              </motion.button>
            ))}
          </div>
          <div className="skill-description" aria-live="polite">
            <span className="eyebrow">{group.name}</span>
            <h3>{selected}</h3>
            <p>{skillExplanations[selected] || group.description}</p>
            <div className="skill-note">
              <span>Part of my professional toolkit.</span>
              <small>Project-specific usage is listed only where verified.</small>
            </div>
            {['React.js', 'JavaScript'].includes(selected) && (
              <Link className="text-link" href="/projects/genedit-ui/">
                GenEdit UI · proposed technology direction ↗
              </Link>
            )}
            <span className="micro-label">SELECT A NODE · EXPLORE THE CONNECTION</span>
          </div>
        </div>
      )}
    </section>
  );
}

export function ProcessWorkflow() {
  const [selected, setSelected] = useState(0);
  return (
    <section id="process" className="process-section light-section section-space">
      <div className="wrap">
        <SectionHeading
          label="HOW I WORK"
          title="From the first conversation"
          emphasis="to the final deployment."
        />
        <div className="process-layout">
          <div className="process-steps" role="group" aria-label="Development lifecycle">
            {workflow.map((step, i) => (
              <button aria-pressed={selected === i} key={step.title} onClick={() => setSelected(i)}>
                <span>{String(i + 1).padStart(2, '0')}</span>
                {step.title}
                <Plus size={16} />
              </button>
            ))}
          </div>
          <div className="process-detail" aria-live="polite">
            <span className="process-large-number" aria-hidden="true">
              {String(selected + 1).padStart(2, '0')}
            </span>
            <div>
              <span className="eyebrow">THOUGHTFUL AT EVERY STAGE</span>
              <h3>{workflow[selected].title}</h3>
              <p>{workflow[selected].description}</p>
              <span className="process-principle">
                Clarity in the process.
                <br />
                <em>Care in the outcome.</em>
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

export function EducationSection() {
  return (
    <section id="education" className="education-section wrap section-space">
      <SectionHeading
        label="ALWAYS A STUDENT"
        title="Built on knowledge."
        emphasis="Driven by curiosity."
      />
      <div className="education-grid">
        {education.map((item, i) => (
          <Reveal key={item.degree} className="education-item">
            <span className="eyebrow">{item.dates}</span>
            <span className="degree-mark" aria-hidden="true">
              {i === 0 ? 'M.E.' : 'B.E.'}
            </span>
            <h3>{item.degree}</h3>
            <p>{item.school}</p>
            <span className="education-detail">{item.detail}</span>
            <Link className="text-link education-project" href={`/projects/${item.projectSlug}/`}>
              {i === 0 ? 'Explore GenEdit UI · PG research' : 'Explore Nexlaun AI · UG project'} ↗
            </Link>
          </Reveal>
        ))}
      </div>
      <div className="certifications">
        <div>
          <span className="eyebrow">CONTINUING TO LEARN</span>
          <h3>Certifications & learning</h3>
        </div>
        <div className="certificate-list">
          {certifications.map((cert) => (
            <div key={cert.name}>
              <span>{cert.name}</span>
              <small>{cert.issuer}</small>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

export function ContactSection() {
  const [status, setStatus] = useState(''),
    [copied, setCopied] = useState(false),
    [draft, setDraft] = useState(''),
    [busy, setBusy] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  useEffect(
    () => () => {
      if (timer.current) clearTimeout(timer.current);
    },
    [],
  );
  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(person.email);
      setCopied(true);
    } catch {
      setStatus('Copy is unavailable in this browser. You can select the email address above.');
    }
  }
  function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    if (busy) return;
    const data = new FormData(e.currentTarget);
    const name = String(data.get('name') || '').trim(),
      email = String(data.get('email') || '').trim(),
      subject = String(data.get('subject') || '').trim(),
      message = String(data.get('message') || '').trim(),
      company = String(data.get('company') || '').trim();
    if (!name || !email || !subject || !message) {
      setStatus('Please complete your name, email, subject and message.');
      return;
    }
    const body = `Hello Sowndharya,\n\n${message}\n\n${name}\n${email}${company ? '\n' + company : ''}`;
    const href = `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setDraft(href);
    setBusy(true);
    setStatus('Preparing your email draft…');
    timer.current = setTimeout(() => {
      setBusy(false);
      window.location.href = href;
      setStatus(
        'Your email draft is ready. Send it from your email app to complete your message. Nothing has been sent by this website.',
      );
    }, 300);
  }
  return (
    <section id="contact" className="contact-section light-section section-space">
      <div className="wrap">
        <div className="contact-intro">
          <span className="eyebrow">GOOD WORK STARTS WITH A CONVERSATION</span>
          <h2>
            Have an idea?
            <br />
            Let’s build it <em>together.</em>
          </h2>
        </div>
        <div className="contact-grid">
          <div className="contact-details">
            <p>
              I’m interested in meaningful opportunities in software development, project management
              and Generative AI. Let’s explore what we can create.
            </p>
            <div className="email-line">
              <a href={`mailto:${person.email}`}>{person.email}</a>
              <button
                className="icon-button"
                onClick={copyEmail}
                aria-label={copied ? 'Email address copied' : 'Copy email address'}
              >
                {copied ? <Check size={17} /> : <Copy size={17} />}
              </button>
            </div>
            <p className="location">
              <MapPin size={16} />
              {person.location}
            </p>
            <SocialLinks labels />
            {publicPhone && (
              <a className="text-link" href={`tel:${publicPhone.replace(/[^+0-9]/g, '')}`}>
                {publicPhone}
              </a>
            )}
            <ResumeButton className="button-dark" />
          </div>
          <form className="contact-form" onSubmit={submit}>
            <div className="form-two">
              <label>
                Your name
                <input
                  name="name"
                  autoComplete="name"
                  required
                  maxLength={100}
                  placeholder="A name to say hello to"
                />
              </label>
              <label>
                Email address
                <input
                  name="email"
                  type="email"
                  autoComplete="email"
                  required
                  maxLength={180}
                  placeholder="you@company.com"
                />
              </label>
            </div>
            <div className="form-two">
              <label>
                Company <span>(optional)</span>
                <input
                  name="company"
                  autoComplete="organization"
                  maxLength={120}
                  placeholder="Your team or organization"
                />
              </label>
              <label>
                What’s on your mind?
                <input
                  name="subject"
                  required
                  maxLength={160}
                  placeholder="An opportunity, a project…"
                />
              </label>
            </div>
            <label>
              Your message
              <textarea
                name="message"
                required
                minLength={10}
                maxLength={1800}
                rows={3}
                placeholder="Tell me a little about it."
              />
            </label>
            <div className="form-submit">
              <button className="button button-dark" type="submit" disabled={busy}>
                {busy ? 'Preparing draft…' : 'Send Message'}
              </button>
              <p>
                Opens your email app.
                <br />
                You review and send the message.
              </p>
            </div>
            <p className="form-status" aria-live="polite">
              {status}
            </p>
            {draft && (
              <a className="text-link" href={draft}>
                Open the email draft again
              </a>
            )}
          </form>
        </div>
      </div>
    </section>
  );
}
