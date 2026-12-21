'use client';

export default function MyStoryHero() {
  return (
    <section className="py-md-4" id="story-hero" style={{ backgroundColor: '#FFFDF9' }}>

      {/* ===== Tablet & Desktop (>= 768px): photo with the note artwork on the left ===== */}
      <div className="container-fluid px-3 px-md-4 px-xl-5 d-none d-md-block" style={{ maxWidth: '1380px' }}>
        <div className="position-relative overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>

          {/* Main Hero Background Portrait Photo */}
          <img
            src="/images/mystory/my_story_hero_bg_image.png"
            alt="Monika Chugh - My Story"
            className="w-100 h-auto d-block"
            style={{
              width: '100%',
              height: 'auto',
              display: 'block'
            }}
          />

          {/* Torn Paper Note Overlay - Positioned on the LEFT */}
          <div
            className="position-absolute"
            style={{
              top: '48%',
              left: '4.5%',
              transform: 'translateY(-50%)',
              width: '36%',
              maxWidth: '490px',
              zIndex: 2
            }}
          >
            <img
              src="/images/mystory/my_story_child_hero_bg_image.png"
              alt="Monika here note"
              className="w-100 h-auto d-block"
              style={{
                filter: 'drop-shadow(0 4px 16px rgba(66, 34, 7, 0.08))'
              }}
            />
          </div>

        </div>
      </div>

      {/* ===== Mobile (< 768px): full-bleed photo, note rebuilt as live text so it stays readable ===== */}
      <div className="d-md-none position-relative overflow-hidden mystory-hero-mobile">
        <img
          src="/images/mystory/my_story_hero_bg_image.png"
          alt="Monika Chugh - My Story"
          className="position-absolute top-0 start-0 w-100 h-100 d-block"
          style={{ objectFit: 'cover', objectPosition: '75% center' }}
        />

        <div className="position-relative mystory-note">
          {/* "# THE BOLD WITHIN ME" stamp over the note's top-right corner */}
          <img
            src="/images/mystory/my_story_note_stamp.png"
            alt=""
            aria-hidden="true"
            className="position-absolute mystory-note-stamp"
          />

          <div className="mystory-note-paper">
            <span className="d-block mystory-note-title">Monika here..</span>
            <p className="mb-0 mystory-note-text">
              A medical professional. A writer at heart. Endlessly curious about life. Some know me as a doctor who writes, others as a writer who happens to be a doctor.
              <br />
              And somewhere between the two, I&apos;m simply living, learning, and creating.
            </p>
          </div>

          {/* Torn bottom edge, cut from the desktop note artwork */}
          <img
            src="/images/mystory/my_story_note_torn_edge.png"
            alt=""
            aria-hidden="true"
            className="d-block w-100"
            style={{ height: 'auto' }}
          />
        </div>
      </div>

      <style jsx>{`
        .mystory-hero-mobile {
          aspect-ratio: 375 / 310;
          padding: 40px 0 12px 3.5%;
        }
        .mystory-note {
          width: 38%;
          min-width: 140px;
          max-width: 230px;
          z-index: 2;
          filter: drop-shadow(0 4px 12px rgba(66, 34, 7, 0.1));
        }
        .mystory-note-paper {
          background-color: rgba(250, 231, 177, 0.85);
          padding: 14px 10px 4px 12px;
          margin-bottom: -1px;
        }
        .mystory-note-stamp {
          /* same overhang as in the desktop artwork: 38% above, 28% past the right edge */
          width: 36%;
          top: 0;
          right: 0;
          transform: translate(28%, -38%);
          z-index: 1;
        }
        .mystory-note-title {
          font-family: 'Italianno', cursive;
          font-size: clamp(17px, 5.2vw, 24px);
          color: #62350A;
          line-height: 1.1;
          margin-bottom: 6px;
        }
        .mystory-note-text {
          font-family: 'Larken-Light', 'Larken', 'Lora', serif;
          font-size: clamp(10px, 2.9vw, 13px);
          color: #422207;
          line-height: 1.45;
          font-weight: 300;
        }
      `}</style>
    </section>
  );
}
