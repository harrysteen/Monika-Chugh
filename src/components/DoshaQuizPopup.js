'use client';

import { useEffect, useRef, useState } from 'react';
import { KIT_FORMS, kitSubscribe } from './kitSubscribe';

// Email popup for the Little Pauses activities that are sent through Kit. The visitor
// enters their email and it goes to that activity's Kit form. Kit emails a "confirm your
// subscription" button, and after confirming Kit sends them to the activity's
// "-confirmed" page (set per form in Kit), which links to the activity itself.
//   dosha      -> Kit form "Dosha Quiz"          -> /little-pauses/dosha-quiz-confirmed
//   poem-mood, seeing-clearly, element, five-breaths, mindful-eyes -> their own Kit forms
//   -> /little-pauses/<page>-confirmed (see src/app/little-pauses)
export const EMAIL_POPUPS = {
  dosha: {
    formId: KIT_FORMS.doshaQuiz,
    kicker: 'discover your nature',
    title: "What's your dosha?",
    text: 'Enter your email and I’ll send you the link to the quiz: twelve quick questions to discover your nature.',
    submit: 'Send Me the Quiz',
    doneThing: 'your quiz'
  },
  'poem-mood': {
    formId: KIT_FORMS.poemMood,
    kicker: "words for how you feel",
    title: "A poem for your mood",
    text: "Enter your email and I\u2019ll send you the link: tell me how you\u2019re feeling, and I\u2019ll open my book to the page meant for you.",
    submit: "Send Me My Poem",
    doneThing: "your poem"
  },
  'seeing-clearly': {
    formId: KIT_FORMS.seeingClearly,
    kicker: "an eye exam for the soul",
    title: "Seeing Clearly",
    text: "Enter your email and I\u2019ll send you the link: seven gentle questions that borrow lessons from the eye clinic.",
    submit: "Send Me the Questions",
    doneThing: "your reflection"
  },
  element: {
    formId: KIT_FORMS.elementToday,
    kicker: "a little game for today",
    title: "What's your element?",
    text: "Enter your email and I\u2019ll send you the link: five playful questions to find the element you\u2019re carrying today.",
    submit: "Send Me the Game",
    doneThing: "your game"
  },
  'five-breaths': {
    formId: KIT_FORMS.fiveBreaths,
    kicker: "a tiny poetry workshop",
    title: "Five Breaths",
    text: "Enter your email and I\u2019ll send you the link to this little poetry workshop: five breaths, five elements, one poem of your own.",
    submit: "Send Me the Workshop",
    doneThing: "your workshop"
  },
  'mindful-eyes': {
    formId: KIT_FORMS.mindfulEyes,
    kicker: "five minutes for your eyes",
    title: "Mindful Eyes",
    text: "Enter your email and I\u2019ll send you the link to a five-minute eye-rest ritual for screen-tired eyes and a busy mind.",
    submit: "Send Me the Ritual",
    doneThing: "your ritual"
  }
};

export default function DoshaQuizPopup({ open, onClose, kind = 'dosha' }) {
  const config = EMAIL_POPUPS[kind] || EMAIL_POPUPS.dosha;
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState('idle'); // idle | sending | done | error
  const [error, setError] = useState('');
  const inputRef = useRef(null);
  const closeRef = useRef(null);
  const titleId = `${kind}-popup-title`;
  const inputId = `${kind}-popup-email`;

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
      // Hidden field that people never see; bots that fill every field get a quiet "done"
      if (form.get('website')) {
        setStatus('done');
        return;
      }
      await kitSubscribe(config.formId, email);
      setStatus('done');
    } catch (err) {
      setError(err.message);
      setStatus('error');
    }
  };

  return (
    <div className="quiz-popup-backdrop" onMouseDown={(e) => e.target === e.currentTarget && onClose()}>
      <div className="quiz-popup" role="dialog" aria-modal="true" aria-labelledby={titleId}>
        <button ref={closeRef} type="button" className="quiz-popup-close" onClick={onClose} aria-label="Close">
          ×
        </button>

        <p className="pause-kicker">{config.kicker}</p>

        {status === 'done' ? (
          <>
            <h2 id={titleId} className="quiz-popup-title">Check your inbox</h2>
            <p className="quiz-popup-text">
              Thank you! I&apos;ve sent an email to <strong>{email}</strong>. Click
              &ldquo;Confirm your subscription&rdquo; in it and {config.doneThing} will open. If you don&apos;t see
              it in a few minutes, please look in your spam or promotions folder.
            </p>
            <button type="button" className="pause-cta" onClick={onClose}>
              Close
            </button>
          </>
        ) : (
          <>
            <h2 id={titleId} className="quiz-popup-title">{config.title}</h2>
            <p className="quiz-popup-text">{config.text}</p>
            <form onSubmit={submit} noValidate={false}>
              <label htmlFor={inputId} className="visually-hidden">
                Email address
              </label>
              <input
                ref={inputRef}
                id={inputId}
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
                {status === 'sending' ? 'Sending…' : config.submit}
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
