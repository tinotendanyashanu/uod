import { NextRequest, NextResponse } from 'next/server';
import { contactRequestSchema } from '@/lib/validation';
import { sendContactNotification } from '@/lib/email';
import { trackPosthogEvent } from '@/lib/posthog';

export async function POST(req: NextRequest) {
  const json = await req.json();
  const parsed = contactRequestSchema.safeParse(json);

  if (!parsed.success) {
    return NextResponse.json(
      { error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors },
      { status: 422 }
    );
  }

  await sendContactNotification(parsed.data);

  void trackPosthogEvent('contact_submitted', {
    distinct_id: parsed.data.email,
  });

  return NextResponse.json({ received: true }, { status: 201 });
}
