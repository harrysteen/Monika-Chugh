'use client';

import { useCallback, useState } from 'react';
import DoshaQuizPopup, { EMAIL_POPUPS } from './DoshaQuizPopup';

const IMG = '/images/little-pauses';

// Soft circles behind the illustrations. The SVGs include their drop shadow, so they are
// drawn slightly larger than the 174 x 171 circle (same insets as the Figma export).
const HALO = { w: 174, h: 170.882, inset: '-8.78% -9.07% -9.69% -9.07%' };

// The six activities. `popup` ('dosha', 'poem-mood') opens the email popup that sends the
// activity's link through Kit (see EMAIL_POPUPS in DoshaQuizPopup). `href` is where the
// button goes otherwise, including while a popup's Kit form id is not set yet. With
// neither, the button shows a "coming soon" note instead.
// Illustration sizes, positions and crops are taken from the Figma design (174 x 172 frame).
const PAUSES = [
  {
    id: 'dosha',
    kicker: 'discover your nature',
    title: "What's your dosha?",
    text: 'Twelve quick questions about how you eat, sleep, move and feel. Pick the answer that has been true for you most of your life, not just this week.',
    cta: 'Take the Quiz',
    href: '',
    popup: 'dosha',
    bg: '#FFF9F1',
    art: {
      halos: [{ src: 'halo-1.svg', top: 0.8 }],
      image: { src: 'dosha.png', left: 2.4, top: 0, w: 169.214, h: 171.643, crop: { w: '120.1%', h: '116.04%', left: '-7.66%', top: '-8.49%' } },
      alt: 'Flower surrounded by the symbols of air, water and fire'
    }
  },
  {
    id: 'poem-mood',
    kicker: 'words for how you feel',
    title: 'A poem for your mood',
    text: "Sometimes the right words find us at the right time. Tell me how you're feeling today, and I'll open my book to the page meant for you.",
    cta: 'Find Your Poem',
    href: '/little-pauses/poem-mood.html',
    popup: 'poem-mood',
    bg: '#FDFCF2',
    art: {
      halos: [],
      image: { src: 'poem-mood.png', left: 0, top: 0, w: 174, h: 172.535, crop: { w: '102.63%', h: '104.09%', left: '-2.87%', top: '-3.85%' } },
      alt: 'An open book with falling petals'
    }
  },
  {
    id: 'seeing-clearly',
    kicker: 'an eye exam for the soul',
    title: 'Seeing Clearly',
    text: "For over twenty years, I've helped people see through their eyes. These questions borrow a few lessons from the eye clinic to help you look at your own life with fresh, kind eyes.",
    cta: 'Reflect Now',
    href: '/little-pauses/seeing-clearly.html',
    popup: 'seeing-clearly',
    bg: '#FFF3EB',
    art: {
      halos: [{ src: 'halo-2.svg', top: 0 }],
      image: { src: 'seeing-clearly.png', left: 7.9, top: 7.45, w: 156.75, h: 150.794, crop: { w: '103.12%', h: '100%', left: '-3.37%', top: '0%' } },
      alt: 'A pair of glasses showing a sunrise and a flower'
    }
  },
  {
    id: 'element',
    kicker: 'a little game for today',
    title: "What's your element?",
    text: "Answer five playful questions to find the element you're carrying today, with its mood color, a tiny ritual and a word to hold on to.",
    cta: 'Find Your Element',
    href: '/little-pauses/element-today.html',
    popup: 'element',
    bg: '#FFF3EB',
    art: {
      halos: [{ src: 'halo-2.svg', top: 0.79 }],
      image: { src: 'element.png', left: 0.82, top: 0, w: 171.538, h: 168.616, crop: { w: '104.44%', h: '108.14%', left: '-4.67%', top: '-7.91%' } },
      alt: 'Flower surrounded by the symbols of the five elements'
    }
  },
  {
    id: 'five-breaths',
    kicker: 'a tiny poetry workshop',
    title: 'Five Breaths',
    text: 'This little workshop is inspired by Ayurveda and the Pañchamahābhūtas, the five great elements of nature: space, air, fire, water and earth.',
    cta: 'Write Your Poem',
    href: '/little-pauses/five-breaths.html',
    popup: 'five-breaths',
    bg: '#FFF9F1',
    art: {
      halos: [
        { src: 'halo-3.svg', top: 0.8 },
        { src: 'halo-4.svg', top: 0, left: 1, w: 172, h: 172, plain: true }
      ],
      image: { src: 'five-breaths.png', left: 25, top: 23, w: 125, h: 126, crop: { w: '110.76%', h: '109.5%', left: '-7.09%', top: '-5.2%' } },
      alt: 'Swirls of air, water and fire'
    }
  },
  {
    id: 'mindful-eyes',
    kicker: 'five minutes for your eyes',
    title: 'Mindful Eyes',
    text: 'A five-minute eye-rest ritual for screen-tired eyes and a busy mind. Like any flame, they glow brightest when we cool them, rest them and tend to them with care. Press start and follow along.',
    cta: 'Begin Ritual',
    href: '/little-pauses/mindful-eyes.html',
    popup: 'mindful-eyes',
    bg: '#FDFCF2',
    art: {
      halos: [{ src: 'halo-3.svg', top: 0.8 }],
      image: { src: 'mindful-eyes.png', left: 0.03, top: 0, w: 173.968, h: 170.969, crop: { w: '102.15%', h: '105.21%', left: '-2.39%', top: '-5.21%' } },
      alt: 'An open eye with a candle beneath it'
    }
  }
];

function PauseArt({ art }) {
  const { image } = art;
  return (
    <div className="pause-art" aria-hidden={false}>
      {art.halos.map((halo, i) =>
        halo.plain ? (
          <img
            key={i}
            src={`${IMG}/${halo.src}`}
            alt=""
            width={halo.w}
            height={halo.h}
            className="position-absolute d-block"
            style={{ left: halo.left || 0, top: halo.top }}
          />
        ) : (
          <div key={i} className="position-absolute" style={{ left: 0, top: halo.top, width: HALO.w, height: HALO.h }}>
            <div className="position-absolute" style={{ inset: HALO.inset }}>
              <img src={`${IMG}/${halo.src}`} alt="" className="d-block w-100 h-100" />
            </div>
          </div>
        )
      )}
      <div
        className="position-absolute overflow-hidden"
        style={{ left: image.left, top: image.top, width: image.w, height: image.h }}
      >
        <img
          src={`${IMG}/${image.src}`}
          alt={art.alt}
          className="position-absolute d-block"
          style={{ maxWidth: 'none', width: image.crop.w, height: image.crop.h, left: image.crop.left, top: image.crop.top }}
        />
      </div>
    </div>
  );
}

function PauseCard({ pause }) {
  const [showSoon, setShowSoon] = useState(false);
  const [popupOpen, setPopupOpen] = useState(false);
  const closePopup = useCallback(() => setPopupOpen(false), []);
  const hasPopup = Boolean(pause.popup && EMAIL_POPUPS[pause.popup]?.formId);

  return (
    <article className="pause-card" style={{ backgroundColor: pause.bg }}>
      <p className="pause-kicker">{pause.kicker}</p>

      <PauseArt art={pause.art} />

      <h2 className="pause-title">{pause.title}</h2>
      <p className="pause-text">{pause.text}</p>

      <div className="pause-cta-wrap">
        {hasPopup ? (
          <button type="button" className="pause-cta" aria-haspopup="dialog" onClick={() => setPopupOpen(true)}>
            {pause.cta}
          </button>
        ) : pause.href ? (
          <a href={pause.href} className="pause-cta">{pause.cta}</a>
        ) : (
          <button type="button" className="pause-cta" onClick={() => setShowSoon(true)}>
            {pause.cta}
          </button>
        )}
        <p className="pause-soon" aria-live="polite">{showSoon ? 'Coming soon, stay tuned' : ''}</p>
      </div>
      {hasPopup && <DoshaQuizPopup kind={pause.popup} open={popupOpen} onClose={closePopup} />}
    </article>
  );
}

export default function LittlePausesGrid() {
  return (
    <section className="little-pauses py-5">
      <h1 className="visually-hidden">Little Pauses</h1>
      <div className="pauses-grid mx-auto">
        {PAUSES.map((pause) => (
          <PauseCard key={pause.id} pause={pause} />
        ))}
      </div>
    </section>
  );
}
