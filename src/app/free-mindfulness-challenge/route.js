import { NextResponse } from 'next/server';

// Short link to share on YouTube, Instagram etc.:
//   https://www.monikachugh.com/free-mindfulness-challenge
// A real server redirect (so the home page loads fresh) to the home page with the free
// 5-Day Mindfulness Challenge popup already open (see components/MindfulnessPopup.js).
// Anything after the link (e.g. ?utm_source=youtube) is kept.
export const dynamic = 'force-dynamic';

export function GET(request) {
  const from = new URL(request.url);
  const to = new URL('/', from);
  from.searchParams.forEach((value, key) => to.searchParams.set(key, value));
  to.searchParams.set('challenge', 'mindfulness');
  return NextResponse.redirect(to, 307);
}
