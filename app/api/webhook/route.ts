import crypto from 'node:crypto';

import { NextRequest, NextResponse } from 'next/server';
import { ProjectStatus } from '@prisma/client';

import { prisma } from '@/lib/prisma';
import { sendDocumentNotification, sendProjectUpdateNotification } from '@/lib/email';
import { trackPosthogEvent } from '@/lib/posthog';
import { enqueueDigestJob } from '@/lib/jobs';

const WEBHOOK_SECRET = process.env.WEBHOOK_SECRET;

function isSignatureValid(rawBody: string, signature: string | null) {
  if (!signature || !WEBHOOK_SECRET) {
    return false;
  }

  const expected = crypto.createHmac('sha256', WEBHOOK_SECRET).update(rawBody).digest('hex');
  const provided = Buffer.from(signature, 'utf8');
  const expectedBuffer = Buffer.from(expected, 'utf8');

  if (provided.length !== expectedBuffer.length) {
    return false;
  }

  return crypto.timingSafeEqual(provided, expectedBuffer);
}

export async function POST(req: NextRequest) {
  if (!WEBHOOK_SECRET) {
    console.error('WEBHOOK_SECRET is not configured');
    return NextResponse.json({ error: 'Webhook misconfigured' }, { status: 500 });
  }

  const rawBody = await req.text();
  const signature = req.headers.get('x-signature');

  if (!signature) {
    return NextResponse.json({ error: 'Missing signature' }, { status: 400 });
  }

  if (!isSignatureValid(rawBody, signature)) {
    console.warn('Invalid webhook signature received');
    return NextResponse.json({ error: 'Invalid signature' }, { status: 401 });
  }

  let payload: { type?: string; data?: unknown } | null = null;
  try {
    payload = rawBody ? (JSON.parse(rawBody) as { type?: string; data?: unknown }) : null;
  } catch (error) {
    console.error('Webhook JSON parse failed', error);
    return NextResponse.json({ error: 'Invalid JSON payload' }, { status: 400 });
  }

  const eventType = payload?.type ?? 'unknown';

  switch (eventType) {
    case 'project.updated':
      await handleProjectUpdated(payload?.data);
      break;
    case 'document.uploaded':
      await handleDocumentUploaded(payload?.data);
      break;
    default:
      console.log('Unhandled webhook event', { eventType });
  }

  return NextResponse.json({ ok: true });
}

async function handleProjectUpdated(data: unknown) {
  const projectData = (data ?? {}) as {
    id?: string;
    status?: string;
    update?: { title?: string; body?: string; mediaUrls?: string[] };
  };

  if (!projectData.id) {
    console.warn('project.updated payload missing id');
    return;
  }

  if (projectData.status && Object.values(ProjectStatus).includes(projectData.status as ProjectStatus)) {
    await prisma.project.update({
      where: { id: projectData.id },
      data: { status: projectData.status as ProjectStatus },
    });

    await trackPosthogEvent('project.status_updated', {
      projectId: projectData.id,
      status: projectData.status,
      source: 'webhook',
    });
  }

  if (projectData.update?.title) {
    const updateRecord = await prisma.projectUpdate.create({
      data: {
        projectId: projectData.id,
        title: projectData.update.title,
        body: projectData.update.body ?? null,
        mediaUrls: projectData.update.mediaUrls ?? [],
      },
    });

    const project = await prisma.project.findUnique({
      where: { id: projectData.id },
      include: { client: true },
    });

    if (project?.client?.email) {
      await sendProjectUpdateNotification(
        project.client.email,
        project.title,
        updateRecord.title,
        updateRecord.body ?? 'New milestone available.'
      );
    }

    await trackPosthogEvent('project.update_created', {
      projectId: projectData.id,
      updateId: updateRecord.id,
      source: 'webhook',
    });
  }
}

async function handleDocumentUploaded(data: unknown) {
  const documentData = (data ?? {}) as {
    projectId?: string;
    title?: string;
    url?: string;
    description?: string;
    type?: string;
    size?: number;
  };

  if (!documentData.projectId || !documentData.url) {
    console.warn('document.uploaded payload missing fields');
    return;
  }

  const document = await prisma.projectDocument.create({
    data: {
      projectId: documentData.projectId,
      title: documentData.title ?? 'New document',
      url: documentData.url,
      description: documentData.description ?? null,
      type: documentData.type ?? null,
      size: documentData.size ?? null,
      uploadedBy: 'webhook',
    },
  });

  const project = await prisma.project.findUnique({
    where: { id: document.projectId },
    include: { client: true },
  });

  if (project?.client?.email) {
    await sendDocumentNotification(
      project.client.email,
      project.title,
      document.title,
      document.url,
      document.description
    );
  }

  await enqueueDigestJob({ type: 'document-digest', projectId: document.projectId, documentId: document.id });
  await trackPosthogEvent('document.uploaded', {
    projectId: document.projectId,
    documentId: document.id,
    source: 'webhook',
  });
}
