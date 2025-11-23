import { NextRequest, NextResponse } from 'next/server';
import { prisma } from '@/lib/prisma';
import { sendQuoteNotification } from '@/lib/email';
import { quoteRequestSchema } from '@/lib/validation';
import { trackPosthogEvent } from '@/lib/posthog';

export async function POST(req: NextRequest) {
  try {
    const json = await req.json();
    const parsed = quoteRequestSchema.safeParse(json);

    if (!parsed.success) {
      return NextResponse.json(
        { error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors },
        { status: 422 }
      );
    }

    const body = parsed.data;

    const quote = await prisma.quoteRequest.create({
      data: {
        name: body.name,
        email: body.email,
        phone: body.phone ?? '',
        services: JSON.stringify(body.services),
        budgetBand: body.budgetBand ?? null,
        timeline: body.timeline ?? null,
        message: body.message ?? null,
      },
    });

    await sendQuoteNotification(quote);

    void trackPosthogEvent('quote_submitted', {
      distinct_id: quote.email,
      services: body.services,
      budgetBand: body.budgetBand,
    });

    return NextResponse.json({ success: true, id: quote.id }, { status: 201 });
  } catch (error) {
    console.error('Quote API error', error);
    return NextResponse.json({ error: 'Something went wrong' }, { status: 500 });
  }
}
