'use client';

import { useEffect, useRef, useState } from 'react';

// A card shown as a popup over the page, open when the page loads (used on the
// "subscription confirmed" pages, so the rest of the page shows behind it). Closing it with
// the ×, the Escape key, a click outside it, or any element with data-close-overlay lets the
// visitor explore the page underneath.
export default function ConfirmedOverlay({ labelledBy, className = 'quiz-popup', children }) {
  const [open, setOpen] = useState(true);
  const cardRef = useRef(null);

  useEffect(() => {
    if (!open) return;
    cardRef.current?.focus();
    const onKey = (e) => e.key === 'Escape' && setOpen(false);
    document.addEventListener('keydown', onKey);
    const overflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.removeEventListener('keydown', onKey);
      document.body.style.overflow = overflow;
    };
  }, [open]);

  if (!open) return null;

  return (
    <div className="quiz-popup-backdrop" onMouseDown={(e) => e.target === e.currentTarget && setOpen(false)}>
      <div
        ref={cardRef}
        tabIndex={-1}
        className={className}
        role="dialog"
        aria-modal="true"
        aria-labelledby={labelledBy}
        style={{ outline: 'none' }}
        onClick={(e) => e.target.closest('[data-close-overlay]') && setOpen(false)}
      >
        <button type="button" className="quiz-popup-close" onClick={() => setOpen(false)} aria-label="Close">
          ×
        </button>
        {children}
      </div>
    </div>
  );
}
