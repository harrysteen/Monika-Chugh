import PauseConfirmedPage, { pauseConfirmedMetadata } from '../../../components/PauseConfirmedPage';

// Kit redirects here after "Confirm your subscription" in the What's your element? email.
export const metadata = pauseConfirmedMetadata({
  title: "What's your element?",
  description: "Your subscription is confirmed. Find the element you are carrying today."
});

export default function ElementTodayConfirmedPage() {
  return (
    <PauseConfirmedPage
      id="element"
      kicker="a little game for today"
      image="/images/little-pauses/element.png"
      alt="Flower surrounded by the symbols of the five elements"
      text="Thank you for taking a little pause with me. Answer five playful questions to find your element, with its mood color, a tiny ritual and a word to hold on to."
      href="/little-pauses/element-today.html"
      cta="Find Your Element"
    />
  );
}
