import Header from '../../components/Header';
import Footer from '../../components/Footer';

// Kit sends people here after they click "Confirm your subscription" in the Mindfulness
// Challenge email (Kit > 5 DAY FREE MINDFULNESS CHALLENGE > Settings > redirect URL).
export const metadata = {
  title: 'Subscription confirmed | Free 5-Day Mindfulness Challenge | Monika Chugh',
  description: 'Your subscription is confirmed. Download your free 5-Day Mindfulness Challenge.',
  robots: { index: false, follow: false }
};

const PDF = '/downloads/5-day-mindfulness-challenge-monika-chugh.pdf';

export default function MindfulnessConfirmedPage() {
  return (
    <main className="min-vh-100 text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="none" />
      <section className="quiz-confirmed py-5 px-3">
        <div className="mindful-popup mindful-confirmed mx-auto">
          <img
            src="/images/mindfulness/meditation_wreath.webp"
            alt="A woman meditating inside a wreath of flowers and leaves"
            width={300}
            height={298}
            className="mindful-art"
          />
          <p className="mindful-kicker">FREE 5-DAY</p>
          <h1 className="mindful-title">MINDFULNESS CHALLENGE</h1>
          <p className="mindful-sub">Subscription confirmed. Thank you!</p>
          <p className="mindful-lines">
            Five simple practices to connect with yourself.
            <br />
            Use one page each day. Keep it simple. Notice what changes.
          </p>
          <a href={PDF} className="mindful-cta" download>
            Download Now
          </a>
          <p className="mindful-back">
            <a href={PDF} target="_blank" rel="noopener">
              Open the PDF in a new tab
            </a>
            {' · '}
            <a href="/">Back to the website</a>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
