import { NextRequest, NextResponse } from 'next/server';
import { ProjectStatus } from '@prisma/client';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { projectUpdateSchema } from '@/lib/validation';

type ProjectRouteContext = { params: Promise<{ id: string }> };

function mapPayload(payload: Record<string, unknown>) {
  const data: Record<string, unknown> = {};

  if (payload.clientId) data.clientId = payload.clientId;
  if (payload.title) data.title = payload.title;
  if (payload.status) data.status = payload.status as ProjectStatus;
  if (payload.budget !== undefined) data.budget = payload.budget;
  if (payload.startDate !== undefined)
    data.startDate = payload.startDate ? new Date(payload.startDate as string) : null;
  if (payload.endDate !== undefined) data.endDate = payload.endDate ? new Date(payload.endDate as string) : null;

  return data;
}

export async function GET(_req: NextRequest, context: ProjectRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const project = await prisma.project.findUnique({
    where: { id },
    include: {
      client: true,
      updates: { orderBy: { createdAt: 'desc' } },
      documents: { orderBy: { createdAt: 'desc' } },
    },
  });

  if (!project) {
    return NextResponse.json({ error: 'Project not found' }, { status: 404 });
  }

  const admin = isAdminEmail(session.user.email);
  if (!admin) {
    const client = await prisma.client.findFirst({ where: { id: project.clientId, email: session.user.email } });
    if (!client) {
      return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
    }
  }

  return NextResponse.json(project);
}

export async function PATCH(req: NextRequest, context: ProjectRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = projectUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const data = mapPayload(parsed.data);
  if (!Object.keys(data).length) {
    return NextResponse.json({ error: 'No valid fields provided' }, { status: 400 });
  }

  const project = await prisma.project.update({
    where: { id },
    data,
    include: {
      client: {
        select: { name: true },
      },
      _count: {
        select: { documents: true, updates: true },
      },
    },
  });

  return NextResponse.json(project);
}

export async function DELETE(_req: NextRequest, context: ProjectRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await prisma.project.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
