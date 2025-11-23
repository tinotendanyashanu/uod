import { NextResponse } from 'next/server';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

export async function GET() {
  const session = await getSession();

  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const clients = await prisma.client.findMany({
    orderBy: { createdAt: 'desc' },
    select: { id: true, name: true, email: true },
  });

  return NextResponse.json(clients);
}
