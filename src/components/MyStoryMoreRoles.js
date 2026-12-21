'use client';

// Desktop collage positions were measured from the design (an 806 x 500 canvas):
// left / top / width are % of that canvas, imgAspect is the photo frame's shape,
// padX is the card's side padding (% of the canvas width).
const moreRoles = [
  {
    title: 'Rotarian',
    image: '/images/mystory/role_rotarian_v2.webp',
    alt: 'Monika beside the Rotary Club of Mendocino Coast sign',
    objectPosition: 'center 30%',
    collage: { left: 0, top: 5, width: 32.9, imgAspect: '224 / 180', padX: 2.5 }
  },
  {
    title: 'Mindfulness Wellness Advocate',
    image: '/images/mystory/california_beginning_again.png',
    alt: 'Mindfulness Wellness Advocate',
    collage: { left: 34.7, top: 0, width: 32.9, imgAspect: '238 / 179', padX: 1.7 }
  },
  {
    title: 'Domestic Violence Counselor',
    image: '/images/mystory/domestic_violence_counselor.png',
    alt: 'Domestic Violence Counselor',
    collage: { left: 69.5, top: 5, width: 28.2, imgAspect: '204 / 153', padX: 1.4 }
  },
  {
    title: 'Ayurvedic Practitioner',
    image: '/images/mystory/ayurveda_whole_person.png',
    alt: 'Ayurvedic Practitioner',
    objectPosition: 'center top',
    collage: { left: 9.6, top: 56.6, width: 24.6, imgAspect: '1 / 1', padX: 2.2 }
  },
  {
    title: 'Art Board Commissioner',
    image: '/images/mystory/about_section4_artboard.png',
    alt: 'Art Board Commissioner',
    collage: { left: 36, top: 50, width: 35.7, imgAspect: '250 / 166', padX: 2.4 }
  },
  {
    title: 'Doctor',
    image: '/images/mystory/role_doctor.webp',
    alt: 'Monika in a white coat in her eye clinic',
    objectPosition: 'center 45%',
    collage: { left: 73.6, top: 47.2, width: 26.4, imgAspect: '177 / 215', padX: 2.2 }
  }
];

const cardStyle = {
  backgroundColor: '#FFFAF2',
  border: '1px solid #EADBCC',
  borderRadius: '2px',
  boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
};

const titleStyle = {
  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif",
  fontWeight: 400,
  fontStyle: 'normal',
  color: '#422407',
  lineHeight: '1.15',
  letterSpacing: '0.01em'
};

export default function MyStoryMoreRoles() {
  return (
    <section className="pt-2 pb-5 py-lg-5 bg-cream position-relative" id="story-more-roles">
      <div className="container-fluid px-3 px-md-4 px-xl-5 text-center" style={{ maxWidth: '1280px' }}>

        {/* Section Header */}
        <div className="mb-3 mb-lg-4">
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
            and there&apos;s more
          </h2>
        </div>

        {/* Mobile / tablet (< 992px): simple grid of equal cards */}
        <div className="row g-4 justify-content-center d-lg-none">
          {moreRoles.map((role) => (
            <div key={role.title} className="col-12 col-sm-6">
              <div className="d-flex flex-column text-center h-100" style={{ ...cardStyle, padding: '20px 16px 16px' }}>
                <h3
                  className="mb-3 d-flex align-items-center justify-content-center text-center"
                  style={{ ...titleStyle, fontSize: '18px', minHeight: '28px' }}
                >
                  {role.title}
                </h3>
                <div className="position-relative overflow-hidden" style={{ height: '260px', width: '100%' }}>
                  <img
                    src={role.image}
                    alt={role.alt}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', objectPosition: role.objectPosition || 'center', display: 'block' }}
                  />
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Desktop (>= 992px): staggered collage, cards at different sizes and offsets */}
        <div className="d-none d-lg-block mx-auto position-relative more-roles-collage">
          {moreRoles.map((role) => {
            const c = role.collage;
            return (
              <div
                key={role.title}
                className="position-absolute d-flex flex-column text-center more-roles-card"
                style={{
                  ...cardStyle,
                  left: `${c.left}%`,
                  top: `${c.top}%`,
                  width: `${c.width}%`,
                  // % padding is measured against the collage width, so it scales with it
                  padding: `0 ${c.padX}% 2.1%`
                }}
              >
                <h3
                  className="mb-0 d-flex align-items-center justify-content-center text-center more-roles-title"
                  style={titleStyle}
                >
                  {role.title}
                </h3>
                <div className="position-relative overflow-hidden w-100" style={{ aspectRatio: c.imgAspect }}>
                  <img
                    src={role.image}
                    alt={role.alt}
                    className="w-100 h-100"
                    style={{ objectFit: 'cover', objectPosition: role.objectPosition || 'center', display: 'block' }}
                  />
                </div>
              </div>
            );
          })}
        </div>
      </div>

      <style jsx>{`
        .more-roles-collage {
          width: 100%;
          max-width: 1000px;
          aspect-ratio: 806 / 510; /* a little room under the lowest card */
        }
        .more-roles-title {
          font-size: clamp(15px, 1.45vw, 18px);
          padding: 6% 0 5%;
        }
        .more-roles-card {
          transition: transform 0.3s ease, box-shadow 0.3s ease;
        }
        .more-roles-card:hover {
          transform: translateY(-3px);
          box-shadow: 0 8px 20px rgba(66, 34, 7, 0.08) !important;
        }
      `}</style>
    </section>
  );
}
