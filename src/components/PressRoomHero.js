'use client';

import React from 'react';

// Torn-paper notes laid over the hero photo. Positions are % of the photo
// (centre point), width is % of the photo width, rotate is in degrees.
const heroNotes = [
  { id: 'rotary', x: 18.4, y: 15, width: 33, rotate: -8, text: 'International Rotary\nPoet of the Year 2025', align: 'center' },
  { id: 'publications', x: 82.2, y: 8.9, width: 23.4, rotate: 2, text: 'More than 30\npublications', align: 'center' },
  { id: 'pushcart', x: 92.6, y: 38.6, width: 24.5, rotate: 90, text: 'Pushcart Poetry\nAward nominee', align: 'center' },
  { id: 'mission', x: 16, y: 54.7, width: 26, rotate: -1, text: 'My Mission :\n\nTo heal someone, somewhere on this beautiful planet, through the magic of my words', align: 'left' },
  { id: 'quote-cafe', x: 79, y: 79.2, width: 39.6, rotate: 1, text: 'In \u201cQuote Cafe \u2013 The Silent Soul\u201d, the author delicately explores the profound human experiences of loneliness, pain, and betrayal', align: 'left' }
];

// Jagged outline for a torn paper edge (fixed pattern so it never changes between renders)
const tornEdge = (() => {
  const jitter = [0.6, 1.8, 0.2, 1.4, 2.2, 0.8, 1.6, 0.4, 2, 1, 0.3, 1.7, 0.9, 2.1, 0.5, 1.3];
  const pts = [];
  const steps = 16;
  for (let i = 0; i <= steps; i++) pts.push(`${(i / steps) * 100}% ${jitter[i % 16] * 1.6}%`);
  for (let i = 0; i <= steps; i++) pts.push(`${100 - jitter[(i + 5) % 16] * 0.8}% ${(i / steps) * 100}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${(i / steps) * 100}% ${100 - jitter[(i + 9) % 16] * 1.6}%`);
  for (let i = steps; i >= 0; i--) pts.push(`${jitter[(i + 3) % 16] * 0.8}% ${(i / steps) * 100}%`);
  return `polygon(${pts.join(', ')})`;
})();

export default function PressRoomHero() {
  return (
    <section className="py-4 py-md-5 bg-cream">
      <div className="container px-3 px-md-4 px-xl-5" style={{ maxWidth: '1240px' }}>
        
        {/* Top Header Title */}
        <div className="text-center mb-0">
          <h1 
            className="mb-0 text-center" 
            style={{ 
              fontFamily: "'Splendid 66', 'Courier New', Courier, monospace", 
              fontWeight: 700,
              fontStyle: 'normal',
              fontSize: 'clamp(2.5rem, 5vw, 64px)', 
              lineHeight: '140%',
              letterSpacing: '-0.07em',
              textAlign: 'center',
              color: '#552C09'
            }}
          >
            The Press Room<span className="press-title-cursor" style={{ color: '#552C09', fontWeight: 300, letterSpacing: 'normal' }}>|</span>
          </h1>
          
          {/* Horizontal Divider Line */}
          <div 
            className="w-100 mt-4 mb-3" 
            style={{ 
              height: '1px', 
              backgroundColor: '#C5B5A5', 
              opacity: 0.8 
            }}
          ></div>
        </div>

        {/* Hero photo with torn-paper notes on top */}
        <div className="w-100 mb-5 overflow-hidden shadow-sm position-relative press-hero" style={{ borderRadius: '2px' }}>
          <img 
            src="/images/press%20room/press_room_hero_v2.webp" 
            alt="Monika Chugh seated by a fireplace" 
            className="w-100 h-auto d-block" 
            style={{ width: '100%', height: 'auto' }}
          />
          {heroNotes.map((note) => (
            <div
              key={note.id}
              className="position-absolute press-hero-note"
              style={{
                left: `${note.x}%`,
                top: `${note.y}%`,
                width: `${note.width}%`,
                transform: `translate(-50%, -50%) rotate(${note.rotate}deg)`,
                textAlign: note.align,
                clipPath: tornEdge
              }}
            >
              {note.text}
            </div>
          ))}
        </div>

        {/* Sub-headline (Bold) and Two-Line Introductory Paragraph */}
        <div className="text-center max-w-4xl mx-auto pt-2">
          {/* Bold First Content Heading */}
          <h2 
            className="mb-3 text-center" 
            style={{ 
              fontFamily: "'Larken-Medium', 'Larken-Bold', 'Larken', 'Cormorant Garamond', 'Lora', serif", 
              fontWeight: 700,
              fontStyle: 'normal',
              fontSize: '22px', 
              lineHeight: '130%',
              letterSpacing: '0.02em',
              textAlign: 'center',
              color: '#592B08' 
            }}
          >
            Where my words have been noticed, remembered, and celebrated
          </h2>
          
          {/* Second Content Exactly In Two Lines */}
          <p 
            className="mx-auto text-center mb-0" 
            style={{ 
              fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
              fontWeight: 400,
              fontStyle: 'normal',
              fontSize: '16px', 
              lineHeight: '160%',
              letterSpacing: '0.03em',
              textAlign: 'center',
              color: '#73675C', 
              maxWidth: '920px'
            }}
          >
            Explore the recognitions, nominations, features, and literary moments that have been part of my journey.
            <br />
            A quiet archive of the places my writing has reached.
          </p>
        </div>

        {/* Thin Divider Line below Content: border: 1px solid #5D5D5C */}
        <div 
          className="w-100 mt-4 mt-md-5" 
          style={{ 
            borderTop: '1px solid #5D5D5C',
            width: '100%'
          }}
        ></div>

      </div>

      <style jsx>{`
        /* Hero notes are sized against the photo width, so the whole collage scales together */
        .press-hero {
          container-type: inline-size;
        }
        .press-hero-note {
          background-color: #FCEADC;
          color: #2B1B0E;
          font-family: 'Courier Prime', 'Courier New', Courier, monospace;
          font-size: 2.05cqw;
          line-height: 1.25;
          padding: 1.4cqw 2cqw;
          white-space: pre-line;
        }

        /* Typewriter-style blinking cursor after the title */
        .press-title-cursor {
          animation: press-cursor-blink 1s step-end infinite;
        }
        @keyframes press-cursor-blink {
          50% {
            opacity: 0;
          }
        }
        @media (prefers-reduced-motion: reduce) {
          .press-title-cursor {
            animation: none;
          }
        }
      `}</style>
    </section>
  );
}
