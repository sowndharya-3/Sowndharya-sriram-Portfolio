'use client';
import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import {
  ArrowLeft,
  ArrowUpRight,
  BriefcaseBusiness,
  Code2,
  FlaskConical,
  Layers3,
  Mail,
  RotateCcw,
  Search,
  Sparkles,
  UserRound,
  X,
} from 'lucide-react';
import guide from '@/data/guide.json';
import { projects } from '@/data';
import { ResumeButton, SocialLinks } from './chrome';
import { NovaRobot } from './nova-launcher';
import { ProjectVisual } from './project-visual';
import { BrandMark } from './brand-mark';
import { useMotionPreference, motionSettings } from './motion-preferences';
const icons = {
  person: UserRound,
  briefcase: BriefcaseBusiness,
  layers: Layers3,
  research: FlaskConical,
  code: Code2,
  mail: Mail,
  sparkles: Sparkles,
};
type Step = { category: string | null; question: string | null };
export default function NovaPanel({
  onClose,
  onNavigate,
}: {
  onClose: () => void;
  onNavigate: () => void;
}) {
  const dialog = useRef<HTMLDialogElement>(null),
    heading = useRef<HTMLHeadingElement>(null);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);
  const { reduced } = useMotionPreference();
  const [step, setStep] = useState<Step>({ category: null, question: null });
  const [history, setHistory] = useState<Step[]>([]),
    [query, setQuery] = useState(''),
    [robot, setRobot] = useState('welcome');
  useEffect(() => {
    dialog.current?.showModal();
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = previous;
      if (timer.current) clearTimeout(timer.current);
    };
  }, []);
  function visit(next: Step) {
    setHistory((h) => [...h, step]);
    setStep(next);
    setQuery('');
    if (timer.current) clearTimeout(timer.current);
    setRobot(next.question && !reduced ? 'thinking' : 'answer');
    if (!reduced) timer.current = setTimeout(() => setRobot('answer'), motionSettings.processing);
    requestAnimationFrame(() => {
      heading.current?.focus({ preventScroll: true });
      dialog.current?.querySelector('.nova-content')?.scrollTo(0, 0);
    });
  }
  function back() {
    const prev = history.at(-1);
    if (prev) {
      setStep(prev);
      setHistory((h) => h.slice(0, -1));
      setQuery('');
      setRobot('idle');
      requestAnimationFrame(() => heading.current?.focus());
    }
  }
  function restart() {
    setStep({ category: null, question: null });
    setHistory([]);
    setQuery('');
    setRobot('welcome');
    requestAnimationFrame(() => heading.current?.focus());
  }
  const category = guide.categories.find((c) => c.id === step.category);
  const question = guide.questions.find((q) => q.id === step.question);
  const search = query.trim().toLowerCase();
  const matches = search
    ? guide.questions.filter((q) =>
        `${q.text} ${q.shortAnswer} ${q.detailedAnswer}`.toLowerCase().includes(search),
      )
    : [];
  const answer =
    question?.id === 'contact-resume' && process.env.NEXT_PUBLIC_RESUME_APPROVED === 'true'
      ? {
          ...question,
          shortAnswer: 'My approved professional resume is ready to download.',
          detailedAnswer: 'Use the resume button below to save the approved PDF.',
        }
      : question;
  function QuestionButton({ id }: { id: string }) {
    const q = guide.questions.find((item) => item.id === id)!;
    return (
      <button onClick={() => visit({ category: q.category, question: q.id })}>
        {q.text}
        <ArrowUpRight size={15} />
      </button>
    );
  }
  return (
    <dialog
      className="nova-dialog"
      ref={dialog}
      aria-labelledby="nova-title"
      onKeyDown={(e) => {
        if (e.key === 'Escape' && (e.target as Element).closest('dialog') === e.currentTarget) {
          e.preventDefault();
          onClose();
        }
      }}
      onCancel={(e) => {
        if (e.target !== e.currentTarget) return;
        e.preventDefault();
        onClose();
      }}
      onClick={(e) => {
        if (e.currentTarget === e.target) onClose();
      }}
    >
      <div className="nova-panel-shell">
        <header className="nova-panel-header">
          <span className="eyebrow">
            <BrandMark className="nova-brand-mark" /> NOVA / PORTFOLIO GUIDE
          </span>
          <button className="icon-button" onClick={onClose} aria-label="Close NOVA portfolio guide">
            <X size={20} />
          </button>
        </header>
        <div className="nova-content">
          <div className="nova-intro">
            <NovaRobot state={robot} />
            <div>
              <span className="nova-status">
                {robot === 'thinking'
                  ? 'Finding the connection'
                  : question
                    ? 'A little more context'
                    : 'Hello, curious mind.'}
              </span>
              <h2 id="nova-title" ref={heading} tabIndex={-1}>
                {question ? (
                  question.text
                ) : category ? (
                  category.name
                ) : (
                  <>
                    Let’s explore
                    <br />
                    <em>the work.</em>
                  </>
                )}
              </h2>
              {!category && <p>I’m NOVA. Pick a topic and I’ll guide you through the portfolio.</p>}
            </div>
          </div>
          {!question && (
            <label className="nova-search">
              <Search size={17} />
              <span className="sr-only">Search verified answers</span>
              <input
                type="search"
                placeholder="Search verified answers…"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
              />
            </label>
          )}
          {search ? (
            <div className="nova-questions" aria-label="Search results">
              <p role="status">
                {matches.length
                  ? `${matches.length} verified answers`
                  : 'That information is not available in the verified portfolio. Try a topic below or contact me.'}
              </p>
              {matches.map((q) => (
                <QuestionButton key={q.id} id={q.id} />
              ))}
            </div>
          ) : answer ? (
            <div className="nova-answer" key={answer.id}>
              <div className="assistant-answer" aria-live="polite">
                <p className="nova-short-answer">{answer.shortAnswer}</p>
                <p>{answer.detailedAnswer}</p>
              </div>
              <div className="nova-answer-actions">
                <Link className="button button-primary" href={answer.target} onClick={onNavigate}>
                  {answer.action}
                  <ArrowUpRight size={15} />
                </Link>
                {answer.id === 'contact-resume' && <ResumeButton className="button-outline" />}
                {answer.id === 'contact-connect' && <SocialLinks labels />}
              </div>
              {answer.projectRefs.length > 0 && (
                <div className="nova-related" aria-label="Related projects">
                  {answer.projectRefs.map((slug) => {
                    const p = projects.find((p) => p.slug === slug)!;
                    return (
                      <Link key={slug} href={`/projects/${slug}/`} onClick={onNavigate}>
                        <ProjectVisual slug={slug} />
                        <span>
                          <small>
                            {p.id} / {p.classification || p.category}
                          </small>
                          <strong>
                            {p.title}
                            <ArrowUpRight size={15} />
                          </strong>
                        </span>
                      </Link>
                    );
                  })}
                </div>
              )}
              <div className="nova-followups">
                <span className="eyebrow">KEEP EXPLORING</span>
                <div className="nova-questions">
                  {answer.followups.map((id) => (
                    <QuestionButton key={id} id={id} />
                  ))}
                </div>
              </div>
            </div>
          ) : category ? (
            <div className="nova-questions">
              {guide.questions
                .filter((q) => q.category === category.id)
                .map((q) => (
                  <QuestionButton key={q.id} id={q.id} />
                ))}
            </div>
          ) : (
            <div className="nova-categories">
              {guide.categories.map((c) => {
                const Icon = icons[c.icon as keyof typeof icons];
                return (
                  <button key={c.id} onClick={() => visit({ category: c.id, question: null })}>
                    <Icon size={21} />
                    <strong>{c.name}</strong>
                    <span>{c.description}</span>
                    <ArrowUpRight size={16} />
                  </button>
                );
              })}
            </div>
          )}
        </div>
        <footer className="nova-panel-footer">
          <div>
            <button className="text-link" onClick={back} disabled={!history.length}>
              <ArrowLeft size={15} />
              Back
            </button>
            <button className="text-link" onClick={restart}>
              <RotateCcw size={14} />
              Start over
            </button>
          </div>
          <small>Guided answers from verified portfolio content. No live AI.</small>
        </footer>
      </div>
    </dialog>
  );
}
