'use client';

const POEM = [
  'doused in vacuum',
  'innocent and bare',
  'frantic with flustered lyrics',
  'i gazed around',
  'the lens of my eye all fogged up',
  'slow down will you',
  'encounter your archetype',
  'my inner sanctum',
  'my holy shrine',
  'yes',
  'the tired',
  'and',
  'the thirsty mind',
  'was mine'
];

export default function PoemsHero() {
  return (
    <section className="poems-hero position-relative overflow-hidden">
      <div className="poems-hero-inner container-fluid px-3 px-md-4 px-lg-5 max-w-1400 mx-auto">

        {/* Mobile/tablet: the torn-paper frame (part of the desktop background) sits beside the poem */}
        <img
          src="/images/poems/poems_hero_frame.webp"
          alt=""
          aria-hidden="true"
          className="poems-hero-frame d-lg-none"
        />

        {/* Left: the poem */}
        <div className="poems-hero-poem">
          <h2 className="poems-hero-title d-lg-none">Thirsty Mind</h2>
          {POEM.map((line, i) => (
            <span key={i} className="d-block">{line}</span>
          ))}
        </div>

        {/* Right: what inspired it */}
        <div className="poems-hero-note">
          <p className="mb-0">
            This poem came from my mind that wouldn&apos;t stop, restless, thirsty, reaching for something I couldn&apos;t name.
            <br />
            Amid the frantic noise, something whispered: slow down, Monika.
            <br />
            That&apos;s when I found my inner sanctum.
            <br />
            I wrote this to remind myself that even a tired, thirsty mind can find its way out.
          </p>
        </div>

      </div>

      <style jsx>{`
        /* Mobile/tablet: the same golden blur, cropped without the torn-paper frame
           so nothing sits behind the poem */
        .poems-hero {
          background: #F4EEDF url('/images/poems/poems_hero_bg_mobile.webp') center / cover no-repeat;
          display: flex;
        }
        .poems-hero-inner {
          position: relative;
          width: 100%;
          display: flex;
          flex-direction: column;
          justify-content: center;
          gap: 28px;
          padding-top: 40px;
          padding-bottom: 40px;
        }
        .poems-hero-poem {
          font-family: 'Dancing Script', cursive;
          font-weight: 400;
          font-size: clamp(15px, 4.1vw, 20px);
          line-height: 130%;
          letter-spacing: 0.01em;
          text-align: center;
          color: #804112;
          /* mobile: poem keeps to the left, leaving room for the frame on the right */
          width: 62%;
          max-width: 360px;
        }
        .poems-hero-title {
          font-family: 'Beautique Display', 'Cormorant Garamond', 'Playfair Display', serif;
          font-size: clamp(20px, 5.5vw, 26px);
          font-weight: 400;
          color: #62350A;
          margin-bottom: 14px;
        }
        .poems-hero-frame {
          position: absolute;
          right: 6%;
          top: 30%;
          width: 24%;
          max-width: 180px;
          height: auto;
          opacity: 0.9;
          pointer-events: none;
        }
        .poems-hero-note p {
          font-family: 'Larken-Light', serif;
          font-weight: 400;
          font-size: clamp(16px, 4.4vw, 19px);
          line-height: 150%;
          letter-spacing: 0;
          color: #4A2806;
          max-width: 560px;
          margin: 0;
        }
        /* Desktop: poem on the left, note low on the right, as in the design */
        @media (min-width: 992px) {
          /* Soft golden blur background (the small torn-paper frame is part of the image) */
          .poems-hero {
            min-height: 100vh;
            min-height: 100svh;
            background-image: url('/images/poems/poems_hero_bg.webp');
          }
          .poems-hero-inner {
            flex-direction: row;
            justify-content: space-between;
            align-items: center;
            gap: 0;
          }
          .poems-hero-poem {
            width: 34%;
            max-width: none;
            padding-left: 2%;
            font-size: 22px;
            line-height: 124%;
          }
          .poems-hero-note {
            width: 40%;
            align-self: flex-end;
            margin-bottom: 9vh;
            margin-right: 2%;
          }
          .poems-hero-note p {
            margin: 0;
            font-size: 18px;
            line-height: 145%;
          }
        }
      `}</style>
    </section>
  );
}
