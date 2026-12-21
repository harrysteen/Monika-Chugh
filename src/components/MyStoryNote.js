'use client';

export default function MyStoryNote() {
  return (
    <section className="py-5 bg-cream position-relative overflow-hidden w-100" id="story-note">
      <div className="container-fluid px-3 px-md-4 px-xl-5 text-center" style={{ maxWidth: '1280px' }}>
        
        {/* Mobile (< 768px): the letter is set as live text so it stays readable */}
        <div className="d-md-none mx-auto mb-4 text-start" style={{ maxWidth: '480px' }}>
          <span className="d-block text-center mb-3 note-mobile-eyebrow">a note from me</span>

          <div className="overflow-hidden note-mobile-photo">
            <img
              src="/images/mystory/a_note_from_me_photo.webp"
              alt="Monika standing beside a Buddha statue and abstract paintings"
              className="w-100 h-100 d-block"
              style={{ objectFit: 'cover', objectPosition: 'center 15%' }}
            />
          </div>

          <div className="note-mobile-paper">
            <span className="d-block note-mobile-hello">I am Monika.</span>
            <p>Life has taken me through many different worlds, and each one has left something profound with me.</p>
            <p>A medical professional who believes well-being extends beyond medicine. A writer who finds meaning in words. A poet who finds wisdom in ordinary moments. A student of Ayurveda with a deep respect for traditional healing. An immigrant who understands the courage it takes to begin again. A Rotarian who believes in showing up for the community. A lifelong learner who knows we never really stop evolving.</p>
            <p>I like that there isn&apos;t just one introduction. I&apos;ve never wanted to be defined by a single title, and I don&apos;t see these as separate parts of who I am. Together, they have taught me to look at life from different angles and to find common ground between science and soul, medicine and mindfulness, creativity and well-being.</p>
            <p>Much of what I do comes back to one simple intention: to help people see more clearly, not only with their eyes, but with greater awareness of themselves, their relationships, and the lives they are creating.</p>
            <p>My work lives where intentional living, holistic well-being, creativity, and the power of words meet. I want self-reflection to feel human and accessible, never clinical or out of reach. I hope what I share makes you question, smile, reflect, and see something you&apos;ve looked at a hundred times in an entirely new way.</p>
            <p>That is the impact I want to create: one person, one word, one moment at a time. A little more connection to ourselves, to one another, and to the life unfolding right in front of us.</p>
            <p>And if there&apos;s one thing I&apos;d love someone to say after spending time with my work, it&apos;s this: <strong>&ldquo;She made me think, but she also made me feel comfortable being exactly where I am.&rdquo;</strong></p>
            <p className="note-mobile-motto">See clearly . Live consciously . Stay curious .</p>
            <p className="mb-0 text-end note-mobile-sign">with heart,<br /><span>~ monika</span></p>
          </div>
          {/* Torn bottom edge of the paper */}
          <img
            src="/images/mystory/my_story_note_torn_edge.png"
            alt=""
            aria-hidden="true"
            className="d-block w-100"
            style={{ height: 'auto', marginTop: '-1px' }}
          />
        </div>

        {/* Tablet & desktop: High-Resolution "A Note From Me" Banner */}
        <div className="w-100 mx-auto d-none d-md-flex justify-content-center align-items-center py-2 mb-4">
          <img 
            src="/images/mystory/a_note_from_me_v5.webp"
            width={2000}
            height={2148}
            alt="A note from me. Photo of Monika standing beside a Buddha statue and abstract paintings, next to a handwritten note: I am Monika. Life has taken me through many different worlds, and each one has left something profound with me. A medical professional who believes well-being extends beyond medicine. A writer who finds meaning in words. A poet who finds wisdom in ordinary moments. A student of Ayurveda with a deep respect for traditional healing. An immigrant who understands the courage it takes to begin again. A Rotarian who believes in showing up for the community. A lifelong learner who knows we never really stop evolving. I like that there isn't just one introduction. I've never wanted to be defined by a single title, and I don't see these as separate parts of who I am. Together, they have taught me to look at life from different angles and to find common ground between science and soul, medicine and mindfulness, creativity and well-being. Much of what I do comes back to one simple intention: to help people see more clearly, not only with their eyes, but with greater awareness of themselves, their relationships, and the lives they are creating. My work lives where intentional living, holistic well-being, creativity, and the power of words meet. I want self-reflection to feel human and accessible, never clinical or out of reach. I hope what I share makes you question, smile, reflect, and see something you've looked at a hundred times in an entirely new way. That is the impact I want to create: one person, one word, one moment at a time. A little more connection to ourselves, to one another, and to the life unfolding right in front of us. And if there's one thing I'd love someone to say after spending time with my work, it's this: She made me think, but she also made me feel comfortable being exactly where I am. See clearly. Live consciously. Stay curious. With heart, monika"
            className="w-100 h-auto d-block"
            style={{ 
              maxWidth: '1000px',
              objectFit: 'contain'
            }}
          />
        </div>

        {/* Closing Blessing Quote Callout */}
        <div className="pt-3 pb-2 text-center mx-auto" style={{ maxWidth: '780px' }}>
          
          {/* Line 1: If I can heal Someone Somewhere on this planet */}
          <div className="d-flex align-items-baseline justify-content-center flex-wrap gap-2 mb-2">
            <span 
              style={{ 
                fontFamily: "'Courier Prime', 'Courier New', 'Special Elite', monospace", 
                fontSize: '17px', 
                color: '#422207', 
                fontWeight: 600,
                letterSpacing: '0.02em'
              }}
            >
              If I can heal
            </span>
            <span 
              style={{ 
                fontFamily: "'Italianno', cursive", 
                fontSize: '34px', 
                color: '#A44E0E', 
                lineHeight: 1,
                padding: '0 2px'
              }}
            >
              Someone Somewhere
            </span>
            <span 
              style={{ 
                fontFamily: "'Courier Prime', 'Courier New', 'Special Elite', monospace", 
                fontSize: '17px', 
                color: '#422207', 
                fontWeight: 600,
                letterSpacing: '0.02em'
              }}
            >
              on this planet
            </span>
          </div>

          {/* Line 2: with the magic of my pen. (with horizontal lines) */}
          <div className="d-flex align-items-center justify-content-center my-2">
            <div 
              style={{ 
                flex: 1, 
                maxWidth: '160px', 
                height: '1px', 
                backgroundColor: '#D4C0A8' 
              }} 
            />
            <span 
              className="px-3" 
              style={{ 
                fontFamily: "'Courier Prime', 'Courier New', 'Special Elite', monospace", 
                fontSize: '16px', 
                color: '#422207', 
                fontWeight: 600,
                letterSpacing: '0.02em'
              }}
            >
              with the magic of my pen
            </span>
            <div 
              style={{ 
                flex: 1, 
                maxWidth: '160px', 
                height: '1px', 
                backgroundColor: '#D4C0A8' 
              }} 
            />
          </div>

          {/* Line 3: I will consider myself One blessed Soul. */}
          <div className="d-flex align-items-baseline justify-content-center flex-wrap gap-2 mt-2">
            <span 
              style={{ 
                fontFamily: "'Courier Prime', 'Courier New', 'Special Elite', monospace", 
                fontSize: '17px', 
                color: '#422207', 
                fontWeight: 600,
                letterSpacing: '0.02em'
              }}
            >
              I will consider myself
            </span>
            <span 
              style={{ 
                fontFamily: "'Italianno', cursive", 
                fontSize: '34px', 
                color: '#A44E0E', 
                lineHeight: 1,
                padding: '0 2px'
              }}
            >
              One blessed Soul
            </span>
          </div>

        </div>

      </div>

      <style jsx>{`
        .note-mobile-eyebrow {
          font-family: 'Italianno', cursive;
          font-size: 28px;
          color: #A44E0E;
          line-height: 1.1;
        }
        .note-mobile-photo {
          aspect-ratio: 4 / 5;
        }
        .note-mobile-paper {
          background-color: rgba(250, 231, 177, 0.85); /* same paper as the torn-edge image, so there is no seam */
          padding: 22px 20px 8px;
          font-family: 'Caveat', cursive;
          font-size: 19px;
          line-height: 1.3;
          color: #5C3A1A;
        }
        .note-mobile-paper p {
          margin-bottom: 12px;
        }
        .note-mobile-paper strong {
          font-weight: 700;
          color: #422207;
        }
        .note-mobile-hello {
          font-size: 26px;
          color: #7B380E;
          margin-bottom: 10px;
        }
        .note-mobile-motto {
          font-weight: 700;
          color: #7B380E;
          font-size: 20px;
        }
        .note-mobile-sign {
          font-size: 16px;
        }
        .note-mobile-sign span {
          font-size: 20px;
        }
      `}</style>
    </section>
  );
}
