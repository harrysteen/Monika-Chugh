import Header from './Header';
import LittlePausesGrid from './LittlePausesGrid';
import Footer from './Footer';
import ConfirmedOverlay from './ConfirmedOverlay';

// The page Kit sends people to after they click "Confirm your subscription" in a Little
// Pauses email (Kit > the activity's form > Settings > Confirmation email > redirect URL).
// The full Little Pauses page sits behind the "confirmed" card, so visitors can see the
// other activities after closing it. Each /little-pauses/<activity>-confirmed route
// renders this with its own wording.
export function pauseConfirmedMetadata({ title, description }) {
  return {
    title: `Subscription confirmed | ${title} | Monika Chugh`,
    description,
    robots: { index: false, follow: false }
  };
}

export default function PauseConfirmedPage({ id, kicker, image, alt, text, href, cta }) {
  const titleId = `${id}-confirmed-title`;
  return (
    <main className="min-vh-100 bg-cream text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="little-pauses" />
      <LittlePausesGrid />
      <Footer />

      <ConfirmedOverlay labelledBy={titleId} className="quiz-popup quiz-confirmed-card">
        <p className="pause-kicker">{kicker}</p>
        <img src={image} alt={alt} width={150} height={150} className="quiz-confirmed-art" />
        <h2 id={titleId} className="quiz-popup-title">
          Subscription confirmed
        </h2>
        <p className="quiz-popup-text">{text}</p>
        <a href={href} className="pause-cta">
          {cta}
        </a>
        <p className="quiz-confirmed-back">
          <button type="button" className="quiz-confirmed-explore" data-close-overlay>
            Explore more Little Pauses
          </button>
        </p>
      </ConfirmedOverlay>
    </main>
  );
}
