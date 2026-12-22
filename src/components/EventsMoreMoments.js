'use client';

import { useState } from 'react';

export default function EventsMoreMoments() {
  const [email, setEmail] = useState('');
  const [submitted, setSubmitted] = useState(false);

  // Confirms on screen (not yet sent anywhere), same as the other site forms
  const handleSubmit = (e) => {
    e.preventDefault();
    if (email.trim()) {
      setSubmitted(true);
    }
  };

  return (
    <section className="py-5 bg-cream position-relative overflow-hidden">
      <div className="container-fluid px-3 px-xl-5" style={{ maxWidth: '1280px' }}>

        {/* Section Header */}
        <div className="text-center mb-4 mb-lg-5">
          <span
            className="d-block mb-1"
            style={{ fontFamily: "'Italianno', cursive", fontSize: '38px', color: '#A44E0E', lineHeight: '1.2' }}
          >
            more to come
          </span>
          <h2
            className="font-beautique fw-normal mb-0"
            style={{ color: '#422207', fontSize: 'clamp(18px, 2.2vw, 26px)', letterSpacing: '0.01em' }}
          >
            More moments are waiting to unfold
          </h2>
        </div>

        {/* Stamp card design (text, photos and "Let's Stay Connected" are part of the image);
            the email form sits on top of it */}
        <div className="events-form position-relative w-100">
          {/* Phones get the stamp cropped out of the wide design, so it fills the screen */}
          <picture>
            <source media="(min-width: 768px)" srcSet="/images/events/events_form_bg.webp" />
            <img
              src="/images/events/events_form_bg_mobile.webp"
              alt="New gatherings, conversations and creative experiences are coming soon. Be the first to know about them. Let's stay connected!"
              className="w-100 h-auto d-block"
            />
          </picture>

          <div className="events-form-overlay">
            {submitted ? (
              <p className="events-form-thanks mb-0">Thank you! We&apos;ll keep you updated. ♡</p>
            ) : (
              <form onSubmit={handleSubmit} className="events-form-box">
                <input
                  type="email"
                  required
                  placeholder="Your Email"
                  aria-label="Your Email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                <button type="submit">Submit</button>
              </form>
            )}
          </div>
        </div>

      </div>

      <style jsx>{`
        /* Phones: the form sits on the stamp under its text, as in Figma
           (percentages of the cropped mobile image) */
        .events-form-overlay {
          position: absolute;
          left: 10.1%;
          width: 48.2%;
          top: 63%;
          height: 11.5%;
          min-height: 28px;
        }
        .events-form-box {
          display: flex;
          align-items: stretch;
          width: 100%;
          height: 100%;
          border: 1px solid #62350A;
        }
        .events-form-box input {
          flex: 1 1 auto;
          min-width: 0;
          border: 0;
          background: transparent;
          padding: 0 10px;
          font-family: 'Larken', serif;
          font-size: 11px;
          color: #422207;
          outline: none;
        }
        .events-form-box input::placeholder {
          color: #62350A;
        }
        .events-form-box button {
          flex-shrink: 0;
          border: 0;
          background: transparent;
          padding: 0 10px;
          font-family: 'Larken', serif;
          font-size: 11px;
          color: #422207;
          transition: all 0.3s ease;
        }
        .events-form-box button:hover {
          background-color: #804112;
          color: #FFFDF9;
        }
        .events-form-thanks {
          font-family: 'Larken', serif;
          font-size: 12px;
          color: #422207;
          text-align: center;
          height: 100%;
          display: flex;
          align-items: center;
          justify-content: center;
        }

        /* Tablet and up: the form is laid over the stamp, where the design has it
           (percentages of the image, so it scales with the screen) */
        @media (min-width: 768px) {
          .events-form-overlay {
            position: absolute;
            left: 23.3%;
            width: 31.6%;
            top: 63.4%;
            height: 8.6%;
            min-height: 0;
          }
          .events-form-thanks {
            font-size: 15px;
          }
          .events-form-box {
            max-width: none;
            height: 100%;
            min-height: 32px;
          }
          .events-form-box input,
          .events-form-box button {
            font-size: clamp(11px, 1.1vw, 14px);
          }
        }
      `}</style>
    </section>
  );
}
