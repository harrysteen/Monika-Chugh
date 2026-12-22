import PauseConfirmedPage, { pauseConfirmedMetadata } from '../../../components/PauseConfirmedPage';

// Kit redirects here after "Confirm your subscription" in the A poem for your mood email.
export const metadata = pauseConfirmedMetadata({
  title: "A poem for your mood",
  description: "Your subscription is confirmed. Find the poem for your mood."
});

export default function PoemMoodConfirmedPage() {
  return (
    <PauseConfirmedPage
      id="poem-mood"
      kicker="words for how you feel"
      image="/images/little-pauses/poem-mood.png"
      alt="An open book with falling petals"
      text="Thank you for taking a little pause with me. Tell me how you're feeling today, and I'll open my book to the page meant for you."
      href="/little-pauses/poem-mood.html"
      cta="Find Your Poem"
    />
  );
}
