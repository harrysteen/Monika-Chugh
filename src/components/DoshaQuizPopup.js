'use client';

import { useEffect, useRef, useState } from 'react';

// Popup for the "What's your dosha?" card on the Little Pauses page. The visitor enters
// their email, it is added to Kit (see src/app/api/kit/dosha-quiz/route.js), and Kit emails
// them the quiz link.
export default function DoshaQuizPopup({ open, onClose }) {
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const closeRef = useRef(null);

  // Focus the email field when the popup opens, close on Escape, and stop the page
  // behind it from scrolling.
  useEffect(() => {
    if (!open) return;
    const previous = document.activeElement;
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    setTimeout(() => (inputRef.current || closeRef.current)?.focus(), 0);
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
      if (previous && previous.focus) previous.focus();
    };
  }, [open, onClose]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (status === 'sending') return;
    setStatus('sending');
    setError('');
    try {
      const form = new FormData(e.currentTarget);
      const res = await fetch('/api/kit/dosha-quiz', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ email, website: form.get('website') || '' })
      });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || 'Sorry, something went wrong. Please try again.');
      setStatus('done');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="quiz-popup-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="quiz-popup" role="dialog" aria-modal="true" aria-labelledby="quiz-popup-title">
        <button ref={closeRef} type="button" className="quiz-popup-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <p className="pause-kicker">discover your nature</p>

        {status === 'done' ? (
          <>
            <h2 id="quiz-popup-title" className="quiz-popup-title">Check your inbox</h2>
            <p className="quiz-popup-text">
              Thank you! The link to the dosha quiz is on its way to <strong>{email}</strong>. If you
              don&apos;t see it in a few minutes, please look in your spam or promotions folder.
            </p>
            <button type="button" className="pause-cta" onClick={onClose}>
              Close
            </button>
          </>
        ) : (
          <>
            <h2 id="quiz-popup-title" className="quiz-popup-title">What&apos;s your dosha?</h2>
            <p className="quiz-popup-text">
              Enter your email and I&apos;ll send you the link to the quiz: twelve quick questions to
              discover your nature.
            </p>
            <form onSubmit={submit} noValidate={false}>
              <label htmlFor="quiz-popup-email" className="visually-hidden">
                Email address
              </label>
              <input
                ref={inputRef}
                id="quiz-popup-email"
                type="email"
                name="email"
                required
                autoComplete="email"
                placeholder="Your email address"
                className="quiz-popup-input"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
              />
              {/* Hidden from people; catches bots that fill in every field */}
              <input
                type="text"
                name="website"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="quiz-popup-trap"
              />
              <button type="submit" className="pause-cta" disabled={status === 'sending'}>
                {status === 'sending' ? 'Sending…' : 'Send Me the Quiz'}
              </button>
              <p className="quiz-popup-error" role="alert">
                {status === 'error' ? error : ''}
              </p>
            </form>
          </>
        )}
      </div>
    </div>
  );
}
