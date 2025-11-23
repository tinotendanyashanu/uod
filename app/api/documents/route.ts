import { NextRequest, NextResponse } from 'next/server';

import type { Prisma } from '@prisma/client';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { documentCreateSchema } from '@/lib/validation';

export async function GET(req: NextRequest) {
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const admin = isAdminEmail(session.user.email);
  const projectId = req.nextUrl.searchParams.get('projectId');

  let whereClause: Prisma.ProjectDocumentWhereInput | undefined;

  if (admin) {
    if (projectId) {
      whereClause = { projectId };
    }
  } else {
    const client = await prisma.client.findUnique({ where: { email: session.user.email } });
    if (!client) {
      return NextResponse.json([]);
    }

    const clientProjects = await prisma.project.findMany({
      where: { clientId: client.id },
      select: { id: true },
    });
    const allowedIds = new Set(clientProjects.map((p) => p.id));

    if (projectId) {
      if (!allowedIds.has(projectId)) {
        return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
      }
      whereClause = { projectId };
    } else {
      whereClause = { projectId: { in: Array.from(allowedIds) } };
    }
  }

  const documents = await prisma.projectDocument.findMany({
    where: whereClause,
    orderBy: { createdAt: 'desc' },
    include: {
      project: {
        select: { title: true },
      },
    },
  });

  return NextResponse.json(documents);
}

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = documentCreateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const payload = parsed.data;
  const document = await prisma.projectDocument.create({
    data: {
      projectId: payload.projectId,
      title: payload.title,
      url: payload.url,
      description: payload.description ?? null,
      type: payload.type ?? null,
      size: payload.size ?? null,
      uploadedBy: payload.uploadedBy ?? session.user.email,
    },
    include: {
      project: {
        select: { title: true },
      },
    },
  });

  return NextResponse.json(document, { status: 201 });
}
