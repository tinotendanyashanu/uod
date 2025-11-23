const POSTHOG_API_KEY = process.env.POSTHOG_PERSONAL_API_KEY;
const POSTHOG_HOST = process.env.NEXT_PUBLIC_POSTHOG_HOST ?? 'https://us.i.posthog.com';

export async function trackPosthogEvent(event: string, properties: Record<string, unknown>) {
  if (!POSTHOG_API_KEY) {
    console.warn('PostHog API key missing. Skipping event:', event);
    return;
  }

  try {
    await fetch(`${POSTHOG_HOST}/capture/`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ api_key: POSTHOG_API_KEY, event, properties }),
    });
  } catch (error) {
    console.error('Failed to send PostHog event', { event, error });
  }
}
