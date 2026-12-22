import PauseConfirmedPage, { pauseConfirmedMetadata } from '../../../components/PauseConfirmedPage';

// Kit redirects here after "Confirm your subscription" in the Mindful Eyes email.
export const metadata = pauseConfirmedMetadata({
  title: "Mindful Eyes",
  description: "Your subscription is confirmed. Begin the Mindful Eyes ritual."
});

export default function MindfulEyesConfirmedPage() {
  return (
    <PauseConfirmedPage
      id="mindful-eyes"
      kicker="five minutes for your eyes"
      image="/images/little-pauses/mindful-eyes.png"
      alt="An open eye with a candle beneath it"
      text="Thank you for taking a little pause with me. Your five-minute eye-rest ritual is ready. Press start and follow along."
      href="/little-pauses/mindful-eyes.html"
      cta="Begin Ritual"
    />
  );
}
