'use client';

import { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';
import { Download, Github, Linkedin, Mail, Menu, Moon, Sun, X } from 'lucide-react';
import { person } from '@/data';
import { motion } from 'motion/react';
import { BrandMark } from './brand-mark';
import brand from '@/data/brand.json';
import { MotionToggle, useMotionPreference } from './motion-preferences';

const links = [
  ['home', 'Home'],
  ['about', 'About'],
  ['projects', 'Projects'],
  ['experience', 'Experience'],
  ['skills', 'Skills'],
  ['ai-lab', 'AI Lab'],
  ['contact', 'Contact'],
];

export function ResumeButton({
  className = '',
  compact = false,
}: {
  className?: string;
  compact?: boolean;
}) {
  const dialog = useRef<HTMLDialogElement>(null);
  const approved = process.env.NEXT_PUBLIC_RESUME_APPROVED === 'true';
  if (approved)
    return (
      <a className={`button ${className}`} href="/resume/sowndharya-resume.pdf" download>
        <Download size={16} />
        {compact ? 'Resume' : 'Download Resume'}
      </a>
    );
  return (
    <>
      <button className={`button ${className}`} onClick={() => dialog.current?.showModal()}>
        <Download size={16} />
        {compact ? 'Resume' : 'Download Resume'}
      </button>
      <dialog
        ref={dialog}
        className="resume-dialog"
        aria-label="Resume information"
        onClick={(e) => {
          if (e.target === e.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="icon-button dialog-close"
          aria-label="Close resume information"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <span className="eyebrow">Resume</span>
        <h2>
          A considered
          <br />
          <em>introduction.</em>
        </h2>
        <p>
          My updated resume is being reviewed. You can explore my experience here, or request a copy
          by email.
        </p>
        <a
          className="button button-primary"
          href={`mailto:${person.email}?subject=Resume%20request`}
        >
          Request my resume <Mail size={16} />
        </a>
      </dialog>
    </>
  );
}

export function SocialLinks({ labels = false }: { labels?: boolean }) {
  return (
    <div className="social-links">
      <a
        href={person.github}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Sowndharya on GitHub"
      >
        <Github size={19} />
        {labels && 'GitHub'}
      </a>
      <a
        href={person.linkedin}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Sowndharya on LinkedIn"
      >
        <Linkedin size={19} />
        {labels && 'LinkedIn'}
      </a>
      <a href={`mailto:${person.email}`} aria-label="Email Sowndharya">
        <Mail size={19} />
        {labels && 'Email'}
      </a>
    </div>
  );
}

export function Navbar() {
  const { reduced } = useMotionPreference();
  const pathname = usePathname();
  const [theme, setTheme] = useState('dark');
  const [active, setActive] = useState('home');
  const [scrolled, setScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const menuButton = useRef<HTMLButtonElement>(null);
  const nav = useRef<HTMLElement>(null);
  useEffect(() => {
    setTheme(document.documentElement.dataset.theme || 'dark');
    const update = () => setScrolled(window.scrollY > 20);
    update();
    window.addEventListener('scroll', update, { passive: true });
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting)
            setActive(
              (
                { academic: 'projects', process: 'experience', education: 'about' } as Record<
                  string,
                  string
                >
              )[e.target.id] || e.target.id,
            );
        });
      },
      { rootMargin: '-15% 0px -65% 0px' },
    );
    document.querySelectorAll('main > section[id]').forEach((el) => observer.observe(el));
    return () => {
      window.removeEventListener('scroll', update);
      observer.disconnect();
    };
  }, [pathname]);
  useEffect(() => {
    if (!open) return;
    const previous = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const background = Array.from(
      document.querySelectorAll<HTMLElement>('main, .site-footer, .assistant-launcher, .skip-link'),
    ).map((element) => ({ element, wasInert: element.inert }));
    background.forEach(({ element }) => {
      element.inert = true;
    });
    const key = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setOpen(false);
        menuButton.current?.focus();
      }
      if (e.key === 'Tab') {
        const focusable = nav.current?.querySelectorAll<HTMLAnchorElement>('a');
        if (!focusable?.length) return;
        const first = focusable[0],
          last = focusable[focusable.length - 1];
        if (
          e.shiftKey &&
          (document.activeElement === first || document.activeElement === menuButton.current)
        ) {
          e.preventDefault();
          last.focus();
        } else if (!e.shiftKey && document.activeElement === last) {
          e.preventDefault();
          menuButton.current?.focus();
        } else if (!e.shiftKey && document.activeElement === menuButton.current) {
          e.preventDefault();
          first.focus();
        }
      }
    };
    document.addEventListener('keydown', key);
    nav.current?.querySelector('a')?.focus();
    return () => {
      document.body.style.overflow = previous;
      background.forEach(({ element, wasInert }) => {
        element.inert = wasInert;
      });
      document.removeEventListener('keydown', key);
    };
  }, [open]);
  function toggleTheme() {
    const next = theme === 'dark' ? 'light' : 'dark';
    setTheme(next);
    document.documentElement.dataset.theme = next;
    try {
      localStorage.setItem('portfolio-theme', next);
    } catch {}
  }
  function closeMenu() {
    setOpen(false);
  }
  return (
    <header className={`site-header ${scrolled ? 'scrolled' : ''}`}>
      <div className="nav-wrap">
        <Link className="brand" href="/#home" aria-label="Sowndharya S home" onClick={closeMenu}>
          <BrandMark />
          <span className="brand-caption">{brand.tagline}</span>
        </Link>
        <nav
          ref={nav}
          id="main-navigation"
          className={open ? 'navigation is-open' : 'navigation'}
          aria-label="Main navigation"
        >
          {links.map(([id, label]) => (
            <Link
              key={id}
              href={`/#${id}`}
              aria-current={pathname === '/' && active === id ? 'location' : undefined}
              onClick={closeMenu}
            >
              {pathname === '/' && active === id && (
                <motion.span
                  className="nav-active-pill"
                  layoutId="navigation-active"
                  transition={
                    reduced ? { duration: 0 } : { type: 'spring', stiffness: 380, damping: 32 }
                  }
                />
              )}
              <span className="nav-label">
                <span>{label}</span>
                <span aria-hidden="true">{label}</span>
              </span>
            </Link>
          ))}
        </nav>
        <div className="nav-actions">
          <button
            className="icon-button theme-toggle"
            aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}
            onClick={toggleTheme}
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <ResumeButton compact className="nav-resume" />
          <button
            ref={menuButton}
            className="icon-button menu-toggle"
            aria-expanded={open}
            aria-controls="main-navigation"
            aria-label={open ? 'Close navigation menu' : 'Open navigation menu'}
            onClick={() => setOpen(!open)}
          >
            {open ? <X /> : <Menu />}
          </button>
        </div>
      </div>
    </header>
  );
}

export function Footer() {
  return (
    <footer id="footer" className="site-footer wrap">
      <div className="footer-top">
        <Link href="/#home" className="brand">
          <BrandMark />
          <span className="footer-brand-copy">
            <span>Ideas into experiences.</span>
            <small>
              Full-Stack Developer · Project Manager ·{' '}
              <span className="footer-role">Generative AI</span>
            </small>
          </span>
        </Link>
        <SocialLinks labels />
        <div className="footer-resume">
          <ResumeButton compact className="button-quiet" />
        </div>
      </div>
      <div className="footer-bottom">
        <span className="footer-copyright">© {new Date().getFullYear()} Sowndharya S</span>
        <p className="footer-note">Designed with intention. Developed with purpose.</p>
        <div className="footer-controls">
          <MotionToggle />
          <a href="#top">Back to top</a>
        </div>
      </div>
    </footer>
  );
}
