import { NextResponse } from 'next/server';

// Signs an email up to the Kit form "Dosha Quiz" for the "What's your dosha?" card on the
// Little Pauses page. It is sent to Kit the same way as a normal Kit form, so Kit sends the
// form's incentive email, whose button links to the quiz
// (Kit > Landing pages & forms > Dosha Quiz > Settings > Incentive).
//
// Setting (in .env.local and in the hosting dashboard):
//   KIT_DOSHA_FORM_ID   the id of the Kit form (Dosha Quiz = 10313389)

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

export async function POST(request) {
  let data;
  try {
    data = await request.json();
  } catch {
    return NextResponse.json({ error: 'Please enter your email address.' }, { status: 400 });
  }

  // Hidden field that people never see; bots that fill every field get a quiet "ok"
  if (data?.website) return NextResponse.json({ ok: true });

  const email = String(data?.email || '').trim().toLowerCase();
  if (!EMAIL_RE.test(email) || email.length > 254) {
    return NextResponse.json({ error: 'Please enter a valid email address.' }, { status: 400 });
  }

  const formId = process.env.KIT_DOSHA_FORM_ID;
  if (!formId) {
    console.error('Dosha quiz signup: KIT_DOSHA_FORM_ID is not set');
    return NextResponse.json(
      { error: 'Sorry, the quiz sign-up is not available right now. Please try again later.' },
      { status: 503 }
    );
  }

  try {
    const res = await fetch(`https://app.kit.com/forms/${encodeURIComponent(formId)}/subscriptions`, {
      method: 'POST',
      headers: { Accept: 'application/json', 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams({ email_address: email, referrer: request.headers.get('referer') || '' }),
      cache: 'no-store'
    });
    const result = await res.json().catch(() => ({}));
    if (!res.ok || result.status !== 'success') {
      throw new Error(`Kit form ${formId} answered ${res.status}: ${JSON.stringify(result).slice(0, 300)}`);
    }
  } catch (err) {
    console.error('Dosha quiz signup:', err.message);
    return NextResponse.json(
      { error: 'Sorry, something went wrong. Please try again in a moment.' },
      { status: 502 }
    );
  }

  return NextResponse.json({ ok: true });
}
