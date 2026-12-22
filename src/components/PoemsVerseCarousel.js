'use client';

import { useEffect, useRef, useState } from 'react';

// Each card shows the opening lines of its poem and opens the published poem.
// Poems come from Sanity (see src/sanity/lib/poems.js).
export default function PoemsVerseCarousel({ poems = [] }) {
  const trackRef = useRef(null);
  // Progress bar: thumb size = visible share of the row, position = how far it is scrolled
  const [bar, setBar] = useState({ size: 0.45, offset: 0 });

  // Mouse users can click and drag the row sideways (touch and trackpads already scroll)
  const drag = useRef(null);
  const onPointerDown = (e) => {
    if (e.pointerType !== 'mouse' || e.button !== 0 || !trackRef.current) return;
    drag.current = { x: e.clientX, left: trackRef.current.scrollLeft, moved: false };
    trackRef.current.classList.add('is-dragging');
  };
  const onPointerMove = (e) => {
    if (!drag.current || !trackRef.current) return;
    const dx = e.clientX - drag.current.x;
    if (Math.abs(dx) > 3) drag.current.moved = true;
    trackRef.current.scrollLeft = drag.current.left - dx;
  };
  // A drag that moved the row should not also open the card under the mouse
  const justDragged = useRef(false);
  const endDrag = () => {
    if (!drag.current || !trackRef.current) return;
    justDragged.current = drag.current.moved;
    const el = trackRef.current;
    el.classList.remove('is-dragging');
    // Settle on the nearest card once released
    const card = el.querySelector('.poem-card');
    if (card) {
      const step = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
      el.scrollTo({ left: Math.round(el.scrollLeft / step) * step, behavior: 'smooth' });
    }
    drag.current = null;
  };

  // Mobile arrows: move one card at a time, wrapping around at either end
  const step = (dir) => {
    const el = trackRef.current;
    const card = el?.querySelector('.poem-card');
    if (!card) return;
    const width = card.offsetWidth + (parseFloat(getComputedStyle(el).columnGap) || 0);
    const max = el.scrollWidth - el.clientWidth;
    let left = el.scrollLeft + dir * width;
    if (left > max + 2) left = 0;
    else if (left < -2) left = max;
    el.scrollTo({ left, behavior: 'smooth' });
  };

  const viewAllButton = (className) => (
    <a
      href="https://spillwords.com/author/monikachugh/"
      target="_blank"
      rel="noopener noreferrer"
      className={`btn-figma-outline align-items-center justify-content-center text-decoration-none ${className}`}
      style={{
        fontFamily: "'Larken', 'Lora', serif",
        fontSize: '15px',
        color: '#62350A',
        border: '0.75px solid #A44E0E',
        borderRadius: 0,
        backgroundColor: 'transparent',
        width: '165px',
        height: '41px',
        padding: '10px',
        gap: '10px',
        transition: 'all 0.3s ease'
      }}
    >
      View All
    </a>
  );

  const arrowButton = (dir) => (
    <button
      type="button"
      onClick={() => step(dir)}
      aria-label={dir < 0 ? 'Previous poem' : 'Next poem'}
      className="circle-arrow-btn btn rounded-circle p-0 d-flex d-md-none align-items-center justify-content-center flex-shrink-0 poems-arrow"
    >
      <i className={`bi bi-chevron-${dir < 0 ? 'left' : 'right'}`} style={{ fontSize: '14px' }}></i>
    </button>
  );

  useEffect(() => {
    const el = trackRef.current;
    if (!el) return;
    const update = () => {
      const size = Math.min(1, el.clientWidth / el.scrollWidth);
      const max = el.scrollWidth - el.clientWidth;
      setBar({ size, offset: max > 0 ? (el.scrollLeft / max) * (1 - size) : 0 });
    };
    update();
    el.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);
    return () => {
      el.removeEventListener('scroll', update);
      window.removeEventListener('resize', update);
    };
  }, [poems.length]);

  return (
    <section className="py-5 bg-cream" style={{ backgroundColor: '#FFFDF9' }}>
      <div className="container-fluid px-3 px-md-4 px-lg-5 max-w-1400 mx-auto">

        {/* Section Header */}
        <div className="text-center mb-3 mb-md-5">
          <span
            className="d-block mb-1"
            style={{
              fontFamily: "'Italianno', cursive",
              fontSize: '34px',
              color: '#A44E0E',
              fontWeight: 400,
              lineHeight: '100%'
            }}
          >
            poems
          </span>
          <h2
            className="mb-0"
            style={{
              fontFamily: "'Beautique Display', 'Cormorant Garamond', 'Playfair Display', serif",
              fontSize: 'clamp(21px, 2.2vw, 26px)',
              color: '#422207',
              fontWeight: 400,
              lineHeight: '1.15',
              letterSpacing: '0.02em'
            }}
          >
            Echoes of My Heart Through Verse
          </h2>
        </div>

        <div className="poems-layout">

          {/* Left: intro + View All */}
          <div className="poems-intro text-center text-xl-start">
            <p
              className="mb-0 mb-md-4 poems-intro-text"
              style={{
                fontFamily: "'Larken-Light', serif",
                fontWeight: 400,
                lineHeight: '145%',
                letterSpacing: '-0.01em',
                color: '#010101A3'
              }}
            >
              My poems come from lived experience. The moments I&apos;ve felt too deeply to stay silent about. Raw emotions. Untold truths. Nothing is polished before it&apos;s honest; I&apos;d rather a line feel true than perfect. Unspoken feelings - the grief, the healing, the tiny wins, so that others might recognize a piece of themselves in it too.
            </p>

            {/* Tablet/desktop: View All sits under the intro; on mobile it moves below the cards */}
            {viewAllButton('d-none d-md-inline-flex')}
          </div>

          {/* Right: scrolling row of poem cards + progress bar */}
          <div className="poems-carousel">
            <div className="d-flex align-items-center gap-2 gap-sm-3">
            {arrowButton(-1)}
            <div
              ref={trackRef}
              className="poems-track"
              onPointerDown={onPointerDown}
              onPointerMove={onPointerMove}
              onPointerUp={endDrag}
              onPointerLeave={endDrag}
            >
              {poems.map((poem) => (
                <article
                  key={poem.id}
                  className={`poem-card ${poem.link ? 'is-link' : ''}`}
                  role={poem.link ? 'link' : undefined}
                  tabIndex={poem.link ? 0 : undefined}
                  aria-label={poem.link ? `Read ${poem.title}` : undefined}
                  onClick={() => {
                    if (!poem.link) return;
                    if (justDragged.current) { justDragged.current = false; return; }
                    window.open(poem.link, '_blank', 'noopener,noreferrer');
                  }}
                  onKeyDown={(e) => {
                    if (poem.link && e.key === 'Enter') window.open(poem.link, '_blank', 'noopener,noreferrer');
                  }}
                >
                  <h3
                    className="text-center mb-3"
                    style={{
                      fontFamily: "'Beautique Display', 'Cormorant Garamond', serif",
                      fontSize: '20px',
                      color: '#422207',
                      fontWeight: 400
                    }}
                  >
                    {poem.title}
                  </h3>

                  <div className="overflow-hidden mb-3" style={{ aspectRatio: '206 / 146' }}>
                    <img src={poem.image} alt={poem.imageAlt || poem.title} className="w-100 h-100 d-block" style={{ objectFit: 'cover' }} draggable={false} />
                  </div>

                  <div className="d-flex align-items-end justify-content-between gap-2">
                    <div
                      style={{
                        fontFamily: "'Dancing Script', cursive",
                        fontWeight: 400,
                        fontSize: '16px',
                        lineHeight: '112%',
                        letterSpacing: '0.01em',
                        color: '#62350A'
                      }}
                    >
                      {poem.lines.map((line, i) => (
                        <span key={i} className="d-block">{line}</span>
                      ))}
                    </div>
                    <i className="bi bi-arrow-right flex-shrink-0" style={{ fontSize: '20px', color: '#62350A', lineHeight: 1 }} aria-hidden="true"></i>
                  </div>
                </article>
              ))}
            </div>
            {arrowButton(1)}
            </div>

            <div className="poems-progress d-none d-md-block" aria-hidden="true">
              <div
                className="poems-progress-thumb"
                style={{ width: `${bar.size * 100}%`, left: `${bar.offset * 100}%` }}
              ></div>
            </div>
            <div className="text-center mt-4 d-md-none">
              {viewAllButton('d-inline-flex')}
            </div>
          </div>

        </div>
      </div>

      <style jsx>{`
        .poems-layout {
          display: flex;
          flex-direction: column;
          gap: 32px;
        }
        .poems-intro {
          max-width: 560px;
          margin: 0 auto;
        }
        .poems-intro-text {
          font-size: 15px;
          color: #4A423B !important;
        }
        .poems-arrow {
          width: 38px;
          height: 38px;
          border: 1px solid #A44E0E;
          color: #422207;
          background-color: transparent;
        }
        /* Mobile: one card at a time, centred between the arrows */
        @media (max-width: 767.98px) {
          .poems-track {
            flex: 1 1 auto;
            min-width: 0;
            gap: 16px;
            padding: 6px 6px 18px;
            scroll-snap-type: x mandatory;
          }
          .poem-card {
            width: 100%;
            scroll-snap-align: center;
          }
        }
        @media (min-width: 768px) {
          .poems-intro {
            max-width: 420px;
          }
          .poems-intro-text {
            font-size: 14px;
            color: #010101A3 !important;
          }
          .poems-track {
            flex: 1 1 auto;
            min-width: 0;
          }
        }
        .poems-carousel {
          min-width: 0;
        }
        .poems-track {
          display: flex;
          gap: 30px;
          overflow-x: auto;
          scroll-snap-type: x mandatory;
          scrollbar-width: none;
          padding: 4px 12px 18px 4px;
        }
        .poems-track {
          cursor: grab;
          user-select: none;
        }
        .poems-track.is-dragging {
          cursor: grabbing;
          scroll-snap-type: none;
        }
        .poems-track::-webkit-scrollbar {
          display: none;
        }
        .poem-card {
          flex: 0 0 auto;
          width: min(280px, 78vw);
          scroll-snap-align: start;
          background: #FFFDF9;
          border: 3px solid #F8EDD8;
          box-shadow: 0 6px 14px rgba(66, 34, 7, 0.12);
          padding: 20px 20px 16px;
        }
        .poem-card.is-link {
          cursor: pointer;
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .poem-card.is-link:hover {
          transform: translateY(-4px);
          box-shadow: 0 10px 22px rgba(66, 34, 7, 0.16);
        }
        .poems-progress {
          position: relative;
          height: 4px;
          background: #EADBC6;
          margin-top: 18px;
        }
        .poems-progress-thumb {
          position: absolute;
          top: 0;
          height: 100%;
          background: #62350A;
          transition: left 0.1s linear;
        }
        /* Desktop: intro on the left, cards running off to the right as in the design */
        @media (min-width: 1200px) {
          .poems-layout {
            flex-direction: row;
            align-items: flex-start;
            gap: 4%;
          }
          .poems-intro {
            flex: 0 0 20%;
            margin: 52px 0 0;
          }
          .poems-carousel {
            flex: 1 1 auto;
            margin-right: -3rem;
          }
        }
      `}</style>
    </section>
  );
}
