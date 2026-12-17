import { redirect } from 'next/navigation';

// Short link to share on YouTube, Instagram etc.:
//   https://www.monikachugh.com/free-mindfulness-challenge
// It opens the home page with the free 5-Day Mindfulness Challenge popup already open
// (see components/MindfulnessPopup.js).
export default function FreeMindfulnessChallenge() {
  redirect('/?challenge=mindfulness');
}
