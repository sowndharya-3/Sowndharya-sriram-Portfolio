'use client';
import { useRef } from 'react';
import { CheckCircle2, Download, Mail, Send, X } from 'lucide-react';
import { person } from '@/data';
import { usePortfolioRequest } from './use-portfolio-request';

export function ResumeRequest() {
  const dialog = useRef<HTMLDialogElement>(null);
  const { state, message, busy, submit, draft, updateDraft } = usePortfolioRequest('resume');
  const approved = process.env.NEXT_PUBLIC_RESUME_APPROVED === 'true';
  return (
    <>
      <button className="button nav-resume" onClick={() => dialog.current?.showModal()}>
        <Download size={16} />
        Resume
      </button>
      <dialog
        ref={dialog}
        className="resume-dialog request-dialog"
        aria-labelledby="resume-request-title"
        onClick={(event) => {
          if (event.target === event.currentTarget) dialog.current?.close();
        }}
      >
        <button
          className="icon-button dialog-close"
          aria-label="Close resume request"
          onClick={() => dialog.current?.close()}
        >
          <X />
        </button>
        <span className="eyebrow">A CONVERSATION STARTS HERE</span>
        <h2 id="resume-request-title">
          Request my <em>résumé.</em>
        </h2>
        {state === 'success' ? (
          <div className="request-success" role="status">
            <CheckCircle2 size={34} />
            <h3>Thank you for reaching out.</h3>
            <p>{message} I can respond to the email you provided.</p>
            {approved && (
              <a className="button button-primary" href="/resume/sowndharya-resume.pdf" download>
                <Download size={16} />
                Download résumé
              </a>
            )}
            <button className="button button-outline" onClick={() => dialog.current?.close()}>
              Close
            </button>
          </div>
        ) : (
          <>
            <p>Share a few details and I’ll receive your request by email.</p>
            <form
              className="request-form"
              method="post"
              action="/api/resume-request/"
              onInput={(event) => updateDraft(event.currentTarget)}
              onSubmit={(event) => {
                event.preventDefault();
                void submit(event.currentTarget);
              }}
              aria-busy={busy}
            >
              <div className="request-form-row">
                <label>
                  Your name
                  <input
                    name="name"
                    required
                    maxLength={100}
                    autoComplete="name"
                    placeholder="Your name"
                  />
                </label>
                <label>
                  Email address
                  <input
                    name="email"
                    required
                    type="email"
                    maxLength={180}
                    autoComplete="email"
                    placeholder="you@company.com"
                  />
                </label>
              </div>
              <label>
                Company <span>(optional)</span>
                <input
                  name="company"
                  maxLength={120}
                  autoComplete="organization"
                  placeholder="Your team or organization"
                />
              </label>
              <label>
                What brings you here? <span>(optional)</span>
                <textarea
                  name="message"
                  maxLength={1800}
                  rows={3}
                  placeholder="A role, collaboration or opportunity…"
                />
              </label>
              <div className="form-honeypot" aria-hidden="true">
                <label>
                  Website
                  <input name="website" tabIndex={-1} autoComplete="off" maxLength={200} />
                </label>
              </div>
              <p className="request-privacy">
                Your details are emailed to me so I can respond to your request.
              </p>
              <button type="submit" className="button button-primary" disabled={busy}>
                <Send size={16} />
                {busy ? 'Sending request…' : 'Send resume request'}
              </button>
              <p className="form-status" role={state === 'error' ? 'alert' : 'status'}>
                {message}
              </p>
            </form>
          </>
        )}
        <a
          className="request-email-fallback"
          href={draft || `mailto:${person.email}?subject=Resume%20request`}
        >
          <Mail size={15} />
          {draft ? 'Open your request in your email app to send it' : 'Email me directly'}
        </a>
      </dialog>
    </>
  );
}
