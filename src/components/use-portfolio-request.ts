'use client';
import { useEffect, useRef, useState } from 'react';
import { person } from '@/data';

function emailDraft(kind: 'resume' | 'contact', form: HTMLFormElement) {
  const data = new FormData(form);
  const read = (key: string) => String(data.get(key) || '').trim();
  const subject = kind === 'resume' ? 'Resume request' : read('subject').replace(/[\r\n]/g, ' ');
  const lines = [
    'Hello Sowndharya,',
    '',
    ...(kind === 'resume' ? ['Could you please share your résumé with me?', ''] : []),
    read('message'),
    '',
    read('name'),
    read('company'),
    read('email'),
  ];
  return `mailto:${person.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(lines.join('\r\n'))}`;
}

export function usePortfolioRequest(kind: 'resume' | 'contact') {
  const [state, setState] = useState<'idle' | 'sending' | 'success' | 'error'>('idle');
  const [message, setMessage] = useState('');
  const [draft, setDraft] = useState('');
  const active = useRef<AbortController | null>(null);
  const attempt = useRef<{ body: string; id: string } | null>(null);
  useEffect(
    () => () => {
      active.current?.abort();
    },
    [],
  );
  async function submit(form: HTMLFormElement) {
    if (active.current) return false;
    const data = new FormData(form);
    const body = JSON.stringify(
      Object.fromEntries(
        [
          'name',
          'email',
          'company',
          'message',
          'website',
          ...(kind === 'contact' ? ['subject'] : []),
        ].map((key) => [key, String(data.get(key) || '').trim()]),
      ),
    );
    if (attempt.current?.body !== body) attempt.current = { body, id: crypto.randomUUID() };
    const controller = new AbortController();
    active.current = controller;
    const timer = setTimeout(() => controller.abort(), 25_000);
    setState('sending');
    setMessage('');
    setDraft('');
    try {
      const response = await fetch(`/api/${kind === 'resume' ? 'resume-request' : 'contact'}/`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json', 'Idempotency-Key': attempt.current.id },
        body,
        signal: controller.signal,
      });
      const result = await response.json().catch(() => null);
      if (response.status !== 202 || result?.ok !== true) {
        setState('error');
        if (!response.ok && response.status >= 500) setDraft(emailDraft(kind, form));
        setMessage(
          !response.ok && result?.ok === false && typeof result.message === 'string'
            ? result.message
            : 'Unable to submit right now. Please try again or use the email link.',
        );
        return false;
      }
      setState('success');
      setMessage(
        kind === 'resume'
          ? 'Your resume request has been submitted.'
          : 'Your message has been submitted.',
      );
      form.reset();
      attempt.current = null;
      return true;
    } catch {
      setState('error');
      setDraft(emailDraft(kind, form));
      setMessage('We could not confirm your submission. Please retry or use the email link.');
      return false;
    } finally {
      clearTimeout(timer);
      active.current = null;
    }
  }
  function updateDraft(form: HTMLFormElement) {
    if (draft) setDraft(emailDraft(kind, form));
  }
  return { state, message, submit, busy: state === 'sending', draft, updateDraft };
}
