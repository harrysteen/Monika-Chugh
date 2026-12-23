'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { usePathname } from 'next/navigation';
import { KIT_FORMS, kitSubscribe } from './kitSubscribe';

// Site-wide popup for the free 5-Day Mindfulness Challenge (it replaces the old Kit
// "Charlotte form" popup). "Download Now" asks for an email, which is sent to the Kit form
// "5 DAY FREE MINDFULNESS CHALLENGE". Kit emails a "confirm your subscription" button, and
// after confirming Kit sends them to /mindfulness-challenge-confirmed (set in Kit), where
// they download the PDF.

// The popup shows once per visit, 4 seconds after the first page loads. Moving to other
// pages from the navbar does not show it again; a new visit (new tab or browser session)
// does. People who have signed up stop seeing it, for 15 days, on that browser.
const STORAGE_KEY = 'mindfulness_signed_up_at';
const SHOWN_THIS_VISIT_KEY = 'mindfulness_popup_shown';
const HIDE_FOR_MS = 15 * 24 * 60 * 60 * 1000;
const SHOW_AFTER_MS = 4000;

// ?challenge=mindfulness in the address opens the popup at once (see the effect below)
const OPEN_PARAM = 'challenge';
const OPEN_VALUE = 'mindfulness';

// Other parts of the site (the footer card) open the popup straight at the email step,
// as if "Download Now" had been clicked. This works on every page, even where the popup
// never appears on its own.
const OPEN_EVENT = 'mindfulness-challenge:open';
export const openMindfulnessChallenge = () => window.dispatchEvent(new Event(OPEN_EVENT));

// Pages where the popup never appears
const SKIP_PATHS = ['/studio', '/mindfulness-challenge-confirmed'];
// Every Little Pauses "subscription confirmed" page, e.g. /little-pauses/dosha-quiz-confirmed
const LITTLE_PAUSES_CONFIRMED = /^\/little-pauses\/[^/]+-confirmed\/?$/;

const rememberSignedUp = () => {
  try {
    localStorage.setItem(STORAGE_KEY, String(Date.now()));
  } catch {}
};

const shownThisVisit = () => {
  try {
    return sessionStorage.getItem(SHOWN_THIS_VISIT_KEY) === '1';
  } catch {
    return false;
  }
};

const rememberShownThisVisit = () => {
  try {
    sessionStorage.setItem(SHOWN_THIS_VISIT_KEY, '1');
  } catch {}
};

const recentlySignedUp = () => {
  try {
    const at = Number(localStorage.getItem(STORAGE_KEY));
    return at > 0 && Date.now() - at < HIDE_FOR_MS;
  } catch {
    return false;
  }
};

export default function MindfulnessPopup() {
  const pathname = usePathname() || '';
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState('offer'); // offer | email | done
  const [email, setEmail] = useState('');
  const [sending, setSending] = useState(false);
  const [error, setError] = useState('');
  const dialogRef = useRef(null);
  const inputRef = useRef(null);

  const skip = SKIP_PATHS.some((p) => pathname.startsWith(p)) || LITTLE_PAUSES_CONFIRMED.test(pathname);

  // Show a few seconds after the page loads, unless they signed up recently.
  // Links from YouTube etc. (www.monikachugh.com/free-mindfulness-challenge, which goes to
  // /?challenge=mindfulness) open it straight away, even for people who signed up.
  useEffect(() => {
    if (skip) return;
    if (new URLSearchParams(window.location.search).get(OPEN_PARAM) === OPEN_VALUE) {
      setOpen(true);
      return;
    }
    if (recentlySignedUp() || shownThisVisit()) return;
    const timer = setTimeout(() => {
      // Don't cover another popup that is already open (e.g. the dosha quiz)
      if (!document.querySelector('[role="dialog"][aria-modal="true"]')) {
        rememberShownThisVisit();
        setOpen(true);
      }
    }, SHOW_AFTER_MS);
    return () => clearTimeout(timer);
  }, [skip, pathname]);

  useEffect(() => {
    const onOpen = () => {
      setError('');
      setStep('email');
      setOpen(true);
    };
    window.addEventListener(OPEN_EVENT, onOpen);
    return () => window.removeEventListener(OPEN_EVENT, onOpen);
  }, []);

  const close = useCallback(() => {
    setOpen(false);
    // Drop ?challenge=mindfulness from the address so a reload doesn't open it again
    const url = new URL(window.location.href);
    if (url.searchParams.get(OPEN_PARAM) === OPEN_VALUE) {
      url.searchParams.delete(OPEN_PARAM);
      window.history.replaceState(window.history.state, '', url.pathname + url.search + url.hash);
    }
  }, []);

  // Escape closes; the page behind does not scroll while open
  useEffect(() => {
    if (!open) return;
    const onKey = (e) => e.key === 'Escape' && close();
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open, close]);

  // Move focus into the popup when it opens and when the step changes
  useEffect(() => {
    if (!open) return;
    const target = step === 'email' ? inputRef.current : dialogRef.current;
    target?.focus();
  }, [open, step]);

  if (!open) return null;

  const submit = async (e) => {
    e.preventDefault();
    if (sending) return;
    // Hidden field that people never see; bots that fill every field get a quiet "done"
    if (new FormData(e.currentTarget).get('website')) {
      setStep('done');
      return;
    }
    setSending(true);
    setError('');
    try {
      await kitSubscribe(KIT_FORMS.mindfulnessChallenge, email);
      rememberSignedUp();
      setStep('done');
    } catch (err) {
      setError(err.message);
    } finally {
      setSending(false);
    }
  };

  return (
    <div className="mindful-backdrop" onMouseDown={(e) => e.target === e.currentTarget && close()}>
      <div
        ref={dialogRef}
        tabIndex={-1}
        className="mindful-popup"
        role="dialog"
        aria-modal="true"
        aria-labelledby="mindful-title"
      >
        <button type="button" className="mindful-close" onClick={close} aria-label="Close">
          <svg width="28" height="28" viewBox="0 0 28 28" aria-hidden="true">
            <circle cx="14" cy="14" r="13" fill="none" stroke="currentColor" strokeWidth="1.2" />
            <path d="M9.5 9.5l9 9M18.5 9.5l-9 9" stroke="currentColor" strokeWidth="1.2" strokeLinecap="round" />
          </svg>
        </button>

        <img
          src="/images/mindfulness/meditation_wreath.webp"
          alt="A woman meditating inside a wreath of flowers and leaves"
          width={300}
          height={298}
          className="mindful-art"
        />

        <p className="mindful-kicker">FREE 5-DAY</p>
        <h2 id="mindful-title" className="mindful-title">
          MINDFULNESS CHALLENGE
        </h2>

        {step === 'offer' && (
          <>
            <p className="mindful-sub">{'{ Five simple practices to connect with yourself. }'}</p>
            <p className="mindful-lines">
              Use one page each day.
              <br />
              Keep it simple.
              <br />
              Notice what changes.
            </p>
            <button type="button" className="mindful-cta" onClick={() => setStep('email')}>
              Download Now
            </button>
          </>
        )}

        {step === 'email' && (
          <form onSubmit={submit} className="mindful-form">
            <p className="mindful-lines">Enter your email and I&apos;ll send you the free challenge.</p>
            <label htmlFor="mindful-email" className="visually-hidden">
              Email address
            </label>
            <input
              ref={inputRef}
              id="mindful-email"
              type="email"
              name="email"
              required
              autoComplete="email"
              placeholder="Your email address"
              className="mindful-input"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
            />
            {/* Hidden from people; catches bots that fill in every field */}
            <input type="text" name="website" tabIndex={-1} autoComplete="off" aria-hidden="true" className="quiz-popup-trap" />
            <button type="submit" className="mindful-cta" disabled={sending}>
              {sending ? 'Sending…' : 'Send Me the Challenge'}
            </button>
            <p className="mindful-error" role="alert">
              {error}
            </p>
          </form>
        )}

        {step === 'done' && (
          <>
            <p className="mindful-lines">
              Thank you! I&apos;ve sent an email to <strong>{email}</strong>. Click &ldquo;Confirm your
              subscription&rdquo; in it and your download will open. If you don&apos;t see it in a few
              minutes, please look in your spam or promotions folder.
            </p>
            <button type="button" className="mindful-cta" onClick={close}>
              Close
            </button>
          </>
        )}
      </div>
    </div>
  );
}
