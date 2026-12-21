'use client';

export default function MyStoryAbout() {
  return (
    <section className="py-5 bg-cream position-relative" id="story-about">
      <div className="container-fluid px-3 px-md-4 px-xl-5 text-center" style={{ maxWidth: '1380px' }}>
        
        {/* Section Header */}
        <div className="mb-3 mb-lg-5 pb-lg-2">
          <span 
            className="d-block mb-1" 
            style={{ 
              fontFamily: "'Italianno', cursive", 
              fontSize: '24px', 
              color: '#A44E0E',
              lineHeight: 1.2
            }}
          >
            a little about me
          </span>
          <h2 
            className="fw-normal mb-0" 
            style={{ 
              fontFamily: "'Beautique Display', 'BeautiqueDisplay-Regular', 'Cormorant Garamond', 'Playfair Display', serif", 
              fontSize: 'clamp(18px, 2.2vw, 26px)',
              color: '#422207',
              letterSpacing: '0.01em',
              lineHeight: 1.25
            }}
          >
            Life behind the words
          </h2>
        </div>

        {/* 2-Column Content with Botanical Illustration in Center */}
        <div className="row g-4 text-start story-about-grid position-relative">
          
          {/* Column 1 */}
          <div className="col-12">
            <p 
              className="mb-0 story-about-text" 
              style={{ 
                fontFamily: "'Larken-Light', 'Larken-Thin', 'Larken', 'Lora', serif", 
                fontSize: '16px', 
                color: '#4A423B', 
                lineHeight: '1.6',
                fontWeight: 300,
                textWrap: 'pretty'
              }}
            >
              Hello there, if we were sitting together over coffee, we'd probably be talking about how beautifully messy life can be. Born in New Delhi, raised across the Middle East, I now call California home. Living across cultures taught me that every story deserves kindness. For years, I've helped people see more clearly as an ophthalmic doctor but the deepest kind of seeing was never about eyesight. It's about perspective and awareness. Today, I still care for patients, but I also write, create, speak, and share what life has taught me and what I'm still figuring out.
            </p>
          </div>

          {/* Center Line Illustration (Botanical Flower Icon) - faded watermark behind the text on mobile/tablet */}
          <div className="col-12 text-center d-flex justify-content-center align-items-center story-about-lotus" aria-hidden="true">
            <img 
              src="/images/mystory/my_story_section2_icon.png" 
              alt=""
              className="story-about-lotus-img"
              style={{ 
                height: 'auto',
                display: 'inline-block'
              }}
            />
          </div>

          {/* Column 2 */}
          <div className="col-12">
            <p 
              className="mb-0 story-about-text" 
              style={{ 
                fontFamily: "'Larken-Light', 'Larken-Thin', 'Larken', 'Lora', serif", 
                fontSize: '16px', 
                color: '#4A423B', 
                lineHeight: '1.6',
                fontWeight: 300,
                textWrap: 'pretty'
              }}
            >
              My work spans books and journals, Ārogini, Canvas &amp; Quotations, and YouTube - alongside recognition as a Pushcart Prize nominee, Rotary International's 2025 Poet of the Year, and service on Fremont's Art Review Board. Away from the clinic, you'll find me on a nature trail, doing yoga, reading, or sitting with a notebook and coffee, learning to slow down and live with intention.<br />
              I don't have all the answers, but I believe in a thoughtful word, an honest chat, and a little more awareness.
            </p>
          </div>

        </div>
      </div>

      <style jsx>{`
        /* Mobile/tablet: centred text with the lotus as a soft watermark behind it */
        .story-about-text {
          position: relative;
          z-index: 1;
          text-align: center;
        }
        .story-about-lotus {
          position: absolute;
          top: 40%; /* sits behind the first paragraph, as in Figma */
          left: 50%;
          transform: translate(-50%, -50%);
          width: auto !important;
          padding: 0 !important;
          margin: 0 !important;
          z-index: 0;
          pointer-events: none;
        }
        .story-about-lotus-img {
          width: 130px;
          opacity: 0.35;
        }
        @media (min-width: 992px) {
          .story-about-text {
            text-align: justify;
            /* Split long words at line ends so justified lines don't get wide gaps */
            hyphens: auto;
            -webkit-hyphens: auto;
          }
          .story-about-lotus {
            position: static;
            transform: none;
          }
          .story-about-lotus-img {
            width: 75px;
            opacity: 1;
          }
          /* Two equal text columns with the flower between, tops aligned */
          .story-about-grid {
            display: grid;
            grid-template-columns: minmax(0, 1fr) 90px minmax(0, 1fr);
            align-items: start;
            column-gap: 2rem;
            width: 92%;
            margin: 0 auto;
          }
          .story-about-grid > :global(div) {
            width: auto;
            padding: 0;
            margin: 0;
          }
          .story-about-grid > :global(div:nth-child(2)) {
            align-self: center;
          }
        }
      `}</style>
    </section>
  );
}

