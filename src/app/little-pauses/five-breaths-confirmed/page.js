import PauseConfirmedPage, { pauseConfirmedMetadata } from '../../../components/PauseConfirmedPage';

// Kit redirects here after "Confirm your subscription" in the Five Breaths email.
export const metadata = pauseConfirmedMetadata({
  title: "Five Breaths",
  description: "Your subscription is confirmed. Write your Five Breaths poem."
});

export default function FiveBreathsConfirmedPage() {
  return (
    <PauseConfirmedPage
      id="five-breaths"
      kicker="a tiny poetry workshop"
      image="/images/little-pauses/five-breaths.png"
      alt="Swirls of air, water and fire"
      text="Thank you for taking a little pause with me. Five breaths, five elements, and one poem that is all your own."
      href="/little-pauses/five-breaths.html"
      cta="Write Your Poem"
    />
  );
}
