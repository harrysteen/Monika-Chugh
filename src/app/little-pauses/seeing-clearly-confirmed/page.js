import PauseConfirmedPage, { pauseConfirmedMetadata } from '../../../components/PauseConfirmedPage';

// Kit redirects here after "Confirm your subscription" in the Seeing Clearly email.
export const metadata = pauseConfirmedMetadata({
  title: "Seeing Clearly",
  description: "Your subscription is confirmed. Start your Seeing Clearly reflection."
});

export default function SeeingClearlyConfirmedPage() {
  return (
    <PauseConfirmedPage
      id="seeing-clearly"
      kicker="an eye exam for the soul"
      image="/images/little-pauses/seeing-clearly.png"
      alt="A pair of glasses showing a sunrise and a flower"
      text="Thank you for taking a little pause with me. Seven gentle questions are waiting, to help you look at your own life with fresh, kind eyes."
      href="/little-pauses/seeing-clearly.html"
      cta="Reflect Now"
    />
  );
}
