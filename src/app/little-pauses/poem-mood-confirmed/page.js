import Header from '../../../components/Header';
import LittlePausesGrid from '../../../components/LittlePausesGrid';
import Footer from '../../../components/Footer';
import ConfirmedOverlay from '../../../components/ConfirmedOverlay';

// Kit sends people here after they click "Confirm your subscription" in the
// "A Poem for Your Mood" email (Kit > A Poem for Your Mood form > Settings >
// Confirmation email > redirect URL). The full Little Pauses page sits behind the
// "confirmed" card, so visitors can see the other activities after closing it.
export const metadata = {
  title: 'Subscription confirmed | A poem for your mood | Monika Chugh',
  description: 'Your subscription is confirmed. Find the poem for your mood.',
  robots: { index: false, follow: false }
};

export default function PoemMoodConfirmedPage() {
  return (
    <main className="min-vh-100 bg-cream text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="little-pauses" />
      <LittlePausesGrid />
      <Footer />

      <ConfirmedOverlay labelledBy="poem-mood-confirmed-title" className="quiz-popup quiz-confirmed-card">
        <p className="pause-kicker">words for how you feel</p>
        <img
          src="/images/little-pauses/poem-mood.png"
          alt="An open book with falling petals"
          width={150}
          height={150}
          className="quiz-confirmed-art"
        />
        <h2 id="poem-mood-confirmed-title" className="quiz-popup-title">
          Subscription confirmed
        </h2>
        <p className="quiz-popup-text">
          Thank you for taking a little pause with me. Tell me how you&apos;re feeling today, and I&apos;ll open
          my book to the page meant for you.
        </p>
        <a href="/little-pauses/poem-mood.html" className="pause-cta">
          Find Your Poem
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
