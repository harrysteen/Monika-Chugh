import Header from '../../../components/Header';
import Footer from '../../../components/Footer';

// Kit sends people here after they click "Confirm your subscription" in the Dosha Quiz
// email (Kit > Dosha Quiz form > Settings > Incentive > redirect URL).
export const metadata = {
  title: "Subscription confirmed | What's your dosha? | Monika Chugh",
  description: 'Your subscription is confirmed. Start the dosha quiz.',
  robots: { index: false, follow: false }
};

export default function DoshaQuizConfirmedPage() {
  return (
    <main className="min-vh-100 text-dark overflow-hidden" style={{ backgroundColor: '#FFFDF9' }}>
      <Header activePage="little-pauses" />
      <section className="quiz-confirmed py-5 px-3">
        <div className="quiz-popup quiz-confirmed-card mx-auto">
          <p className="pause-kicker">discover your nature</p>
          <img
            src="/images/little-pauses/dosha.png"
            alt="Flower surrounded by the symbols of air, water and fire"
            width={150}
            height={150}
            className="quiz-confirmed-art"
          />
          <h1 className="quiz-popup-title">Subscription confirmed</h1>
          <p className="quiz-popup-text">
            Thank you for taking a little pause with me. Your quiz is ready: twelve quick questions about
            how you eat, sleep, move and feel.
          </p>
          <a href="/little-pauses/dosha-quiz.html" className="pause-cta">
            Take the Quiz
          </a>
          <p className="quiz-confirmed-back">
            <a href="/little-pauses">Back to Little Pauses</a>
          </p>
        </div>
      </section>
      <Footer />
    </main>
  );
}
