'use client';

// The quote comes from Sanity (see src/sanity/lib/quoteOfTheMonth.js)
export default function FifthSection({ quote }) {
  const lines = quote?.lines || [];
  const author = quote?.author;
  return (
    <section id="quote-of-the-month" className="py-4 py-md-5 bg-cream overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <div className="container px-3 px-md-4 px-lg-5">
        
        {/* Quote Card with Responsive Background Image (home_section5_bg_mobile.svg on mobile, home_section5_bg.svg on desktop) */}
        <div className="quote-card mx-auto position-relative d-flex align-items-center justify-content-center my-2">
          
          {/* Centered Overlay Content Block with constrained width to prevent overlapping photos */}
          <div className="quote-content text-center">
            
            {/* Header: quote of the month */}
            <span className="d-block quote-header">
              quote of the month
            </span>

            {/* Quote Icon */}
            <div className="quote-symbol-container d-flex justify-content-center align-items-center">
              <span className="quote-symbol">
                “
              </span>
            </div>

            {/* Poem + signature share one box as wide as the longest line,
                so the signature lines up with the poem's right edge whatever the quote is */}
            <div className="quote-poem">
              <div className="quote-body text-center">
                <p className="mb-0">
                  {lines.map((line, i) => (
                    <span key={i}>
                      {line}
                      {i < lines.length - 1 && <br />}
                    </span>
                  ))}
                </p>
              </div>

              {author && (
                <div className="text-end quote-author-container">
                  <span className="quote-author">
                    {/* The script font draws "~" as a tiny dot, so use the body font for it */}
                    <span className="quote-tilde" aria-hidden="true">~</span>
                    {author}
                  </span>
                </div>
              )}
            </div>

          </div>
        </div>

      </div>

      <style jsx>{`
        .quote-card {
          background-image: url('/images/home_section5_bg_mobile.svg');
          background-size: 100% 100%;
          background-position: center;
          background-repeat: no-repeat;
          width: 100%;
          max-width: 520px;
          aspect-ratio: 400 / 375;
          border-radius: 4px;
          padding: 0;
        }

        /* Mobile: photos sit on the left of the background, so the quote
           fills the right-hand column of the paper (top 92% = card, rest = seal overhang) */
        .quote-content {
          position: absolute;
          top: 0;
          bottom: 8%;
          left: 38%;
          right: 3%;
          display: flex;
          flex-direction: column;
          align-items: center;
          justify-content: center;
          z-index: 2;
        }

        .quote-header {
          font-family: 'Italianno', cursive;
          font-size: clamp(20px, 6vw, 28px);
          color: #A44E0E;
          font-weight: 400;
          line-height: 1.1;
          margin-bottom: 6px;
        }

        .quote-symbol {
          font-size: clamp(26px, 6vw, 32px);
          font-family: 'Beautique Display', 'Cormorant Garamond', 'Playfair Display', serif;
          color: #62350A;
          line-height: 0.8;
          font-weight: 700;
          display: inline-block;
        }

        .quote-symbol-container {
          margin-bottom: 8px;
        }

        .quote-body {
          font-family: 'Larken-Light', 'Larken-Thin', 'Larken', 'Lora', serif;
          font-size: clamp(11px, 3.3vw, 15px);
          color: #422207;
          line-height: 1.5;
          font-weight: 300;
          margin-bottom: 8px;
        }

        .quote-poem {
          display: inline-block;
          max-width: 100%;
        }

        .quote-author-container {
          padding-right: 0;
        }

        .quote-tilde {
          font-family: 'Larken-Light', 'Larken', 'Lora', serif;
          font-size: 0.6em;
          margin-right: 0.25em;
          vertical-align: 0.15em;
        }

        .quote-author {
          font-family: 'Italianno', cursive;
          font-size: clamp(18px, 5vw, 25px);
          color: #422207;
          font-weight: 400;
          line-height: 1;
        }

        @media (min-width: 768px) {
          .quote-card {
            background-image: url('/images/home_section5_bg.svg');
            max-width: 1050px;
            aspect-ratio: 985 / 412;
            padding: 24px 32px;
          }

          .quote-content {
            position: static;
            display: block;
            max-width: 400px;
            width: 100%;
            transform: translateY(-10px);
          }

          .quote-header {
            font-size: 32px;
            margin-bottom: 12px;
          }

          .quote-symbol {
            font-size: 36px;
          }

          .quote-symbol-container {
            margin-bottom: 12px;
          }

          .quote-body {
            font-size: 15px;
            line-height: 1.65;
            margin-bottom: 12px;
          }

          .quote-author-container {
            padding-right: 0;
          }

          .quote-author {
            font-size: 28px;
          }
        }
      `}</style>
    </section>
  );
}
