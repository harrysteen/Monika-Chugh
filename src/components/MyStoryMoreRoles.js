'use client';

export default function MyStoryMoreRoles() {
  const moreRoles = [
    {
      title: 'Rotarian',
      image: '/images/mystory/role_rotarian.webp',
      alt: 'Rotarian - Dr. Monika Chugh',
      colClass: 'col-12 col-md-6 col-lg-4'
    },
    {
      title: 'Mindfulness Wellness Advocate',
      image: '/images/mystory/california_beginning_again.png',
      alt: 'Mindfulness Wellness Advocate',
      colClass: 'col-12 col-md-6 col-lg-4'
    },
    {
      title: 'Domestic Violence Counselor',
      image: '/images/mystory/domestic_violence_counselor.png',
      alt: 'Domestic Violence Counselor',
      colClass: 'col-12 col-md-6 col-lg-4'
    },
    {
      title: 'Ayurvedic Counselor',
      image: '/images/mystory/ayurveda_whole_person.png',
      alt: 'Ayurvedic Counselor',
      colClass: 'col-12 col-md-6 col-lg-3 offset-lg-1'
    },
    {
      title: 'Art Board Commissioner',
      image: '/images/mystory/about_section4_artboard.png',
      alt: 'Art Board Commissioner',
      colClass: 'col-12 col-md-6 col-lg-4'
    },
    {
      title: 'Doctor',
      image: '/images/mystory/role_doctor.webp',
      alt: 'Doctor - Dr. Monika Chugh',
      colClass: 'col-12 col-md-6 col-lg-3'
    }
  ];

  return (
    <section className="pt-2 pb-5 py-lg-5 bg-cream position-relative" id="story-more-roles">
      <div className="container-fluid px-3 px-md-4 px-xl-5 text-center" style={{ maxWidth: '1280px' }}>
        
        {/* Section Header */}
        <div className="mb-3 mb-lg-5 pb-lg-2">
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

        {/* 6 Framed Cards Grid */}
        <div className="row g-4 g-lg-5 justify-content-center align-items-center">
          
          {/* Row 1 - Card 1: Rotarian */}
          <div className="col-12 col-sm-6 col-lg-4">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Rotarian
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/role_rotarian.webp" 
                  alt="Monika beside the Rotary Club of Mendocino Coast sign" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center 18%', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Row 1 - Card 2: Mindfulness Wellness Advocate */}
          <div className="col-12 col-sm-6 col-lg-4">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Mindfulness Wellness Advocate
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/california_beginning_again.png" 
                  alt="Mindfulness Wellness Advocate" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Row 1 - Card 3: Domestic Violence Counselor */}
          <div className="col-12 col-sm-6 col-lg-4">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Domestic Violence Counselor
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/domestic_violence_counselor.png" 
                  alt="Domestic Violence Counselor" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Row 2 - Card 4: Ayurvedic Counselor */}
          <div className="col-12 col-sm-6 col-lg-4 mt-lg-2">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Ayurvedic Counselor
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/ayurveda_whole_person.png" 
                  alt="Ayurvedic Counselor" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center top', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Row 2 - Card 5: Art Board Commissioner */}
          <div className="col-12 col-sm-6 col-lg-4 mt-lg-2">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Art Board Commissioner
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/about_section4_artboard.png" 
                  alt="Art Board Commissioner" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', display: 'block' }}
                />
              </div>
            </div>
          </div>

          {/* Row 2 - Card 6: Doctor */}
          <div className="col-12 col-sm-6 col-lg-4 mt-lg-2">
            <div 
              className="d-flex flex-column text-center h-100"
              style={{
                backgroundColor: '#FFFAF2',
                border: '1px solid #EADBCC',
                padding: '20px 16px 16px',
                borderRadius: '2px',
                boxShadow: '0 2px 10px rgba(66,34,7,0.03)'
              }}
            >
              <h3 
                className="mb-3 d-flex align-items-center justify-content-center text-center" 
                style={{ 
                  fontFamily: "'Larken-Light', 'Larken', 'Lora', serif", 
                  fontSize: '18px', 
                  fontWeight: 400,
                  fontStyle: 'normal',
                  color: '#422407',
                  lineHeight: '100%',
                  letterSpacing: '0.01em',
                  minHeight: '28px'
                }}
              >
                Doctor
              </h3>
              <div 
                className="position-relative overflow-hidden" 
                style={{ height: '260px', width: '100%' }}
              >
                <img 
                  src="/images/mystory/role_doctor.webp" 
                  alt="Monika in a white coat in her eye clinic" 
                  className="w-100 h-100"
                  style={{ objectFit: 'cover', objectPosition: 'center 45%', display: 'block' }}
                />
              </div>
            </div>
          </div>

        </div>
      </div>
    </section>
  );
}
