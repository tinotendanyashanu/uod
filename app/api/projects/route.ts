import { NextRequest, NextResponse } from 'next/server';
import { ProjectStatus } from '@prisma/client';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { projectCreateSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const view = req.nextUrl.searchParams.get('view');
  const requestedClientId = req.nextUrl.searchParams.get('clientId');
  const admin = isAdminEmail(session.user.email);

  let whereClause: { clientId?: string } | undefined;

  if (admin) {
    if (requestedClientId) {
      whereClause = { clientId: requestedClientId };
    }
  } else {
    const clientRecord = await prisma.client.findUnique({ where: { email: session.user.email } });
    if (!clientRecord) {
      return NextResponse.json([]);
    }

    if (requestedClientId && requestedClientId !== clientRecord.id) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }

    whereClause = { clientId: clientRecord.id };
  }

  if (view === 'options') {
    const projects = await prisma.project.findMany({
      where: whereClause,
      select: {
        id: true,
        title: true,
        status: true,
      },
      orderBy: { createdAt: 'desc' },
    });

    return NextResponse.json(projects);
  }

  const projects = await prisma.project.findMany({
    where: whereClause,
    include: {
      client: {
        select: { name: true },
      },
      updates: { orderBy: { createdAt: 'desc' }, take: 3 },
      documents: { orderBy: { createdAt: 'desc' }, take: 3 },
      _count: {
        select: { documents: true, updates: true },
      },
    },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(projects);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = projectCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const payload = parsed.data;
  const project = await prisma.project.create({
    data: {
      clientId: payload.clientId,
      title: payload.title,
      status: (payload.status as ProjectStatus | undefined) ?? ProjectStatus.PLANNING,
      budget: payload.budget ?? null,
      startDate: payload.startDate ? new Date(payload.startDate) : null,
      endDate: payload.endDate ? new Date(payload.endDate) : null,
    },
    include: {
      client: {
        select: { name: true },
      },
      _count: {
        select: { documents: true, updates: true },
      },
    },
  });

  return NextResponse.json(project, { status: 201 });
}
