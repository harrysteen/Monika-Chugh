import Header from '../../../components/Header';
import LittlePausesGrid from '../../../components/LittlePausesGrid';
import Footer from '../../../components/Footer';
import ConfirmedOverlay from '../../../components/ConfirmedOverlay';

// Kit sends people here after they click "Confirm your subscription" in the Dosha Quiz
// email (Kit > Dosha Quiz form > Settings > Confirmation email > redirect URL).
// The full Little Pauses page sits behind the "confirmed" card, so visitors can see the
// other activities and explore them after closing it.
export const metadata = {
  title: "Subscription confirmed | What's your dosha? | Monika Chugh",
  description: 'Your subscription is confirmed. Start the dosha quiz.',
  robots: { index: false, follow: false }
};

export default function DoshaQuizConfirmedPage() {
  return (
    <main className="min-vh-100 bg-cream text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="little-pauses" />
      <LittlePausesGrid />
      <Footer />

      <ConfirmedOverlay labelledBy="dosha-confirmed-title" className="quiz-popup quiz-confirmed-card">
        <p className="pause-kicker">discover your nature</p>
        <img
          src="/images/little-pauses/dosha.png"
          alt="Flower surrounded by the symbols of air, water and fire"
          width={150}
          height={150}
          className="quiz-confirmed-art"
        />
        <h2 id="dosha-confirmed-title" className="quiz-popup-title">
          Subscription confirmed
        </h2>
        <p className="quiz-popup-text">
          Thank you for taking a little pause with me. Your quiz is ready: twelve quick questions about how
          you eat, sleep, move and feel.
        </p>
        <a href="/little-pauses/dosha-quiz.html" className="pause-cta">
          Take the Quiz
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
