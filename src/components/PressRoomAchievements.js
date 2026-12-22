'use client';

import React, { useState } from 'react';

// Tablet/desktop: each slide is a finished design image; the View Poem button and the
// counter sit on top of it. Mobile: the same slide is set as live text (`mobile`) so it
// stays readable. Keep the two in step when the wording changes.
const B = ({ children }) => <strong className="words-hl">{children}</strong>;

const slides = [
  {
    id: 'rotary-poet-2025',
    image: '/images/press%20room/words_heard_1.webp',
    alt: 'International Rotary Poet of the Year 2025 - Delayed Gratification: Couldn’t Be Happier Than This!',
    poemLink: '/poems-articles#poem-total-me',
    mobile: {
      title: 'International Rotary Poet of the Year 2025',
      image: '/images/press%20room/words_heard_1_certificate.webp',
      imageAlt: 'Rotary Poet of the Year 2025 commendation for Monika Chugh, with her poem Total Me',
      lead: (
        <>
          <strong>DELAYED GRATIFICATION: Couldn’t Be Happier Than This!</strong> I had heard the term ‘delayed gratification’ before, but I never truly understood what it meant — until now.
        </>
      ),
      beside: (
        <>Have you ever done something - created, submitted, shared - and then just let it go? Yes, that happened to me I submitted my poetry piece to the <B>International Rotary Poet of the Year 2025</B>, a prestigious competition that celebrates emerging poets I typed, proofread a million times, and hit the submit button I didn’t think much of it; actually, I forgot I even sent it.</>
      ),
      paragraphs: [
        <>Six months passed, Then one morning - boom - a message: “Your poetry piece is being commended as the Rotary Poet of the Year 2025 by the Rotary International President” <B>Was this for real?</B> I kept wondering.</>,
        <>I read, reread, and read the email many times, you know, just to be sure, And weirdly, it meant more because I honestly wasn’t waiting for it.</>,
        <>It made me realize:<br />Sometimes, the most meaningful things take time to come full circle<br />Sometimes, growth occurs even when it feels like nothing is happening<br />Sometimes, letting go is the most substantial part of the transformation process - <B>liberating metamorphosis.</B></>,
        <>So, I’m learning to be okay with the quiet Settle in with the mysterious.</>,
        <>Arcadian rhythm and let it be - to stay consistent without needing constant signs Still working on it - but maybe that’s the point.</>,
        <>Proof That <B>Patience is Power</B> - In Its Own Time, In Its Full Glory Grateful for the words that flow, the higher power that holds me, and the warmth of my coffee.</>
      ],
      published: 'Rotary International'
    }
  },
  {
    id: 'figments-of-tomorrow',
    image: '/images/press%20room/words_heard_2.webp',
    alt: 'Where my words have found a home - “Unchained” in Figments of Tomorrow, a 2025 anthology',
    poemLink: '/poems-articles#poem-unchained',
    mobile: {
      title: 'Where my words have found a home',
      image: '/images/press%20room/words_heard_2_cover.webp',
      imageAlt: 'Figments of Tomorrow, a 2025 anthology of select poets',
      lead: <strong>There is something special about seeing a poem become part of a larger collection of voices…</strong>,
      beside: (
        <>My poem ‘Unchained’ was included in Figments of Tomorrow, a poetry collection bringing together the thoughts, emotions, and imagination of different poets.</>
      ),
      paragraphs: [
        <>We carry so many versions of ourselves: the guarded self, the fearful self, the self shaped by experiences we never quite learned how to release. And sometimes, beneath all those layers, there is another self waiting to be rediscovered.</>,
        <>There is something deeply freeing about shedding what no longer belongs to us.</>,
        <>Writing this poem became a way of exploring that transformation - the movement from resistance toward acceptance, from heaviness toward lightness, and from feeling disconnected to finding a sense of belonging within oneself.</>,
        <B>Perhaps that is what tomorrow represents.</B>,
        <>And sometimes, all it takes is the courage to release what we have outgrown.</>,
        <B>To make space for ourselves again. To breathe . To begin .</B>,
        <>Being part of ‘Figments of Tomorrow’ feels meaningful because poetry is never just one voice. It is a meeting of many inner worlds, each poet bringing a different way of seeing, feeling, remembering, and imagining.</>,
        <B>And somewhere among those voices, “Unchained” found its place.</B>
      ],
      published: 'poetrynation'
    }
  }
];

const pad = (n) => String(n).padStart(2, '0');

export default function PressRoomAchievements() {
  const [current, setCurrent] = useState(0);
  const slide = slides[current];

  const goTo = (index) => setCurrent((index + slides.length) % slides.length);

  return (
    <section className="py-4 py-md-5 bg-cream">
      <div className="container px-3 px-md-4 px-xl-5" style={{ maxWidth: '1240px' }}>

        {/* Section Header Title & Cursive Tag */}
        <div className="text-center mb-4 mb-md-5">
          <span
            className="d-block mb-1"
            style={{
              fontFamily: "'Italianno', cursive",
              fontSize: '34px',
              color: '#A44E0E',
              lineHeight: 1.05
            }}
          >
            poetic recognition and literary achievements
          </span>
          <h2
            className="mb-0"
            style={{
              fontFamily: "'Beautique Display', 'Cormorant Garamond', 'Lora', serif",
              fontSize: 'clamp(21px, 2.2vw, 26px)',
              fontWeight: 400,
              color: '#422207'
            }}
          >
            Where My Words Were Heard
          </h2>
        </div>

        {/* Mobile: the slide as a readable card (same paper, title, View Poem, text, counter) */}
        <div key={slide.id} className="d-md-none words-card shadow-sm">
          <div className="d-flex align-items-start justify-content-between gap-3 words-card-head">
            <h3 className="mb-0 words-card-title">{slide.mobile.title}</h3>
            <a
              href={slide.poemLink}
              className="words-card-btn text-decoration-none flex-shrink-0 d-flex align-items-center justify-content-center"
            >
              View Poem
            </a>
          </div>

          <div className="words-card-body">
            <img src={slide.mobile.image} alt={slide.mobile.imageAlt} className="words-card-img" />
            <p className="words-card-lead">{slide.mobile.lead}</p>
            <p>{slide.mobile.beside}</p>
            {slide.mobile.paragraphs.map((para, i) => (
              <p key={i}>{para}</p>
            ))}
            <p className="text-end mb-0 words-card-published">~ Published in : {slide.mobile.published}</p>
          </div>

          <div className="d-flex justify-content-end words-card-foot">
            <div className="d-flex align-items-center words-card-counter">
              <button type="button" className="words-arrow" onClick={() => goTo(current - 1)} aria-label="Previous">
                <i className="bi bi-chevron-left"></i>
              </button>
              <span>
                <span className="words-num is-active">{pad(current + 1)}</span>
                <span className="words-sep">/</span>
                <span className="words-num">{pad(slides.length)}</span>
              </span>
              <button type="button" className="words-arrow" onClick={() => goTo(current + 1)} aria-label="Next">
                <i className="bi bi-chevron-right"></i>
              </button>
            </div>
          </div>
        </div>

        {/* Tablet/desktop slide: design image with the View Poem button and counter positioned over it */}
        <div className="d-none d-md-block position-relative w-100 overflow-hidden shadow-sm" style={{ borderRadius: '2px' }}>
          {slides.map((s, idx) => (
            <img
              key={s.id}
              src={s.image}
              alt={s.alt}
              className={`w-100 h-auto d-block words-slide ${idx === current ? 'is-active' : ''}`}
              aria-hidden={idx !== current}
            />
          ))}

          {/* View Poem - in the title band, top right */}
          <a
            href={slide.poemLink}
            className="words-view-btn text-decoration-none d-flex align-items-center justify-content-center"
            {...(slide.poemLink.startsWith('http') ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
          >
            View Poem
          </a>

          {/* Counter - bottom right, below the slide's bottom line */}
          <div className="words-counter d-flex align-items-center">
            <button type="button" className="words-arrow" onClick={() => goTo(current - 1)} aria-label="Previous">
              <i className="bi bi-chevron-left"></i>
            </button>
            <span>
              {slides.map((s, idx) => (
                <React.Fragment key={s.id}>
                  {idx > 0 && <span className="words-sep">/</span>}
                  <button
                    type="button"
                    className={`words-num ${idx === current ? 'is-active' : ''}`}
                    onClick={() => goTo(idx)}
                    aria-label={`Show slide ${idx + 1}`}
                    aria-current={idx === current ? 'true' : undefined}
                  >
                    {pad(idx + 1)}
                  </button>
                </React.Fragment>
              ))}
            </span>
            <button type="button" className="words-arrow" onClick={() => goTo(current + 1)} aria-label="Next">
              <i className="bi bi-chevron-right"></i>
            </button>
          </div>
        </div>

      </div>

      <style jsx>{`
        /* ===== Mobile card ===== */
        .words-card {
          background: #F6ECD6 url('/images/books/why_quote_cafe_paper.webp') center / cover;
          border-top: 2px solid #8B4715;
          border-radius: 2px;
          animation: words-fade 0.4s ease;
        }
        @keyframes words-fade {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .words-card-head {
          padding: 14px 14px 12px;
          border-bottom: 1px solid #C9A98A;
        }
        .words-card-title {
          font-family: 'Larken-Medium', 'Larken', 'Lora', serif;
          font-weight: 600;
          font-size: 17px;
          line-height: 1.2;
          color: #4A2806;
        }
        .words-card-btn {
          border: 1px solid #A44E0E;
          color: #62350A;
          font-family: 'Larken-Light', 'Larken', 'Lora', serif;
          font-size: 14px;
          padding: 6px 14px;
          transition: all 0.3s ease;
        }
        .words-card-btn:hover {
          background-color: #804112;
          border-color: #804112;
          color: #FFFDF9;
        }
        .words-card-body {
          padding: 14px 14px 10px;
          font-family: 'Courier Prime', 'Courier New', Courier, monospace;
          font-size: 13px;
          line-height: 1.4;
          color: #4A3B2C;
        }
        .words-card-body::after {
          content: '';
          display: block;
          clear: both;
        }
        .words-card-body p {
          margin-bottom: 12px;
        }
        .words-card-img {
          float: left;
          width: 42%;
          height: auto;
          margin: 2px 12px 8px 0;
          box-shadow: 0 2px 6px rgba(0, 0, 0, 0.15);
        }
        .words-card-lead :global(strong) {
          color: #4A3B2C;
        }
        .words-card-body :global(.words-hl) {
          color: #7B380E;
        }
        .words-card-published {
          color: #2B1B0E;
          font-weight: 700;
        }
        .words-card-foot {
          padding: 8px 14px 12px;
          border-top: 1px solid #B9AA99;
          margin: 0 14px;
          padding-left: 0;
          padding-right: 0;
        }
        .words-card-counter {
          gap: 4px;
          font-family: 'Larken', 'Lora', serif;
          font-size: 16px;
          color: #B9AA99;
        }

        /* Slides are stacked; only the active one is visible, with a soft fade */
        .words-slide {
          transition: opacity 0.45s ease;
        }
        .words-slide:not(.is-active) {
          position: absolute;
          inset: 0;
          opacity: 0;
          pointer-events: none;
        }
        .words-slide.is-active {
          position: relative;
          opacity: 1;
        }

        /* Positions are percentages of the slide, so they stay put at every screen size */
        .words-view-btn {
          position: absolute;
          top: 8.4%;
          right: 3.4%;
          transform: translateY(-50%);
          width: 17.5%;
          height: 6.8%;
          min-width: 96px;
          min-height: 28px;
          border: 1px solid #A44E0E;
          background-color: transparent;
          color: #62350A;
          font-family: 'Larken-Light', 'Larken', 'Lora', serif;
          font-size: clamp(11px, 1.15vw, 15px);
          transition: all 0.3s ease;
          z-index: 2;
        }
        .words-view-btn:hover {
          background-color: #804112;
          border-color: #804112;
          color: #FFFDF9;
          box-shadow: 0 4px 12px rgba(128, 65, 18, 0.25);
        }

        .words-counter {
          position: absolute;
          bottom: 1.8%;
          right: 4.2%;
          gap: 4px;
          font-family: 'Larken', 'Lora', serif;
          font-size: clamp(11px, 1.1vw, 15px);
          color: #B9AA99;
          z-index: 2;
        }
        .words-num,
        .words-arrow {
          background: none;
          border: 0;
          padding: 0 2px;
          color: inherit;
          font: inherit;
          cursor: pointer;
        }
        .words-num.is-active {
          color: #422207;
          font-weight: 600;
        }
        .words-num:hover,
        .words-arrow:hover {
          color: #804112;
        }
        .words-sep {
          color: #422207;
        }
        .words-arrow {
          font-size: 0.85em;
        }
      `}</style>
    </section>
  );
}
