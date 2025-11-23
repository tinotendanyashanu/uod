import { NextRequest, NextResponse } from 'next/server';

import { getSession, isAdminEmail } from '@/lib/auth';
import { prisma } from '@/lib/prisma';
import { documentUpdateSchema } from '@/lib/validation';

type DocumentRouteContext = { params: Promise<{ id: string }> };

export async function GET(_req: NextRequest, context: DocumentRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const document = await prisma.projectDocument.findUnique({ where: { id }, include: { project: { include: { client: true } } } });
  if (!document) {
    return NextResponse.json({ error: 'Document not found' }, { status: 404 });
  }

  const admin = isAdminEmail(session.user.email);
  if (!admin && document.project.client?.email !== session.user.email) {
    return NextResponse.json({ error: 'Forbidden' }, { status: 403 });
  }

  return NextResponse.json(document);
}

export async function PATCH(req: NextRequest, context: DocumentRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  const body = await req.json();
  const parsed = documentUpdateSchema.safeParse(body);
  if (!parsed.success) {
    return NextResponse.json({ error: 'Invalid fields', issues: parsed.error.flatten().fieldErrors }, { status: 422 });
  }

  const data = parsed.data;
  if (!Object.keys(data).length) {
    return NextResponse.json({ error: 'No valid fields provided' }, { status: 400 });
  }

  const document = await prisma.projectDocument.update({
    where: { id },
    data,
  });

  return NextResponse.json(document);
}

export async function DELETE(_req: NextRequest, context: DocumentRouteContext) {
  const { id } = await context.params;
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  await prisma.projectDocument.delete({ where: { id } });
  return NextResponse.json({ deleted: true });
}
