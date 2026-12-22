// Sends an email address to a Kit form straight from the visitor's browser, the same way
// Kit's own embedded forms do (Kit refuses these requests when they come from a server).
// Kit then emails a "confirm your subscription" button; where people land after confirming
// is set per form in Kit (form > Settings > Confirmation email > redirect).
// Form ids are public: every Kit embed shows them.

export const KIT_FORMS = {
  doshaQuiz: '10313389', // "Dosha Quiz"
  mindfulnessChallenge: '10016777', // "5 DAY FREE MINDFULNESS CHALLENGE"
  // TODO: paste the id of the Kit form "A Poem for Your Mood" here. While it is empty, the
  // Little Pauses card opens the poem page directly, without asking for an email.
  poemMood: ''
};

const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
const GENERIC_ERROR = 'Sorry, something went wrong. Please try again in a moment.';

// Resolves when Kit accepts the email; throws an Error with a message for the visitor otherwise.
export async function kitSubscribe(formId, email) {
  const address = String(email || '').trim();
  if (!EMAIL_RE.test(address)) throw new Error('Please enter a valid email address.');

  let res;
  try {
    res = await fetch(`https://app.kit.com/forms/${formId}/subscriptions`, {
      method: 'POST',
      headers: { Accept: 'application/json' },
      body: new URLSearchParams({ email_address: address, referrer: window.location.href })
    });
  } catch {
    throw new Error(GENERIC_ERROR); // offline, or Kit could not be reached
  }

  const data = await res.json().catch(() => ({}));
  if (!res.ok || data.status !== 'success') {
    const message = data?.errors?.messages?.[0];
    throw new Error(message && /email/i.test(message) ? 'Please enter a valid email address.' : GENERIC_ERROR);
  }
}
