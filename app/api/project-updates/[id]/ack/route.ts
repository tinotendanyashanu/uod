import { NextRequest, NextResponse } from 'next/server';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';

type UpdateAckRouteContext = { params: Promise<{ id: string }> };

export async function POST(req: NextRequest, context: UpdateAckRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const update = await prisma.projectUpdate.findUnique({
    where: { id },
    include: { project: { include: { client: true } } },
  });

  if (!update) {
    return NextResponse.json({ error: 'Not found' }, { status: 404 });
  }

  const ownsProject = update.project.client?.email === session.user.email;
  const admin = isAdminEmail(session.user.email);

  if (!ownsProject && !admin) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  const body = await req.json().catch(() => ({}));
  const shouldAcknowledge = body?.action !== 'unack';

  if (shouldAcknowledge) {
    const acknowledgement = await prisma.projectUpdateAcknowledgement.upsert({
      where: {
        updateId_userEmail: {
          updateId: id,
          userEmail: session.user.email,
        },
      },
      update: { acknowledgedAt: new Date() },
      create: { updateId: id, userEmail: session.user.email },
    });

    return NextResponse.json({ acknowledgedAt: acknowledgement.acknowledgedAt });
  }

  await prisma.projectUpdateAcknowledgement
    .delete({
      where: {
        updateId_userEmail: {
          updateId: id,
          userEmail: session.user.email,
        },
      },
    })
    .catch(() => null);

  return NextResponse.json({ acknowledgedAt: null });
}
