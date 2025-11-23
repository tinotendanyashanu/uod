import { ProjectStatus, QuoteStatus } from '@prisma/client';
import { prisma } from './prisma';

export async function getClientDashboardData(email: string | null | undefined) {
  if (!email) {
    return null;
  }

  const client = await prisma.client.findUnique({
    where: { email },
    select: {
      id: true,
      name: true,
      email: true,
      projects: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          status: true,
          budget: true,
          documents: {
            orderBy: { createdAt: 'desc' },
            take: 2,
            select: {
              id: true,
              title: true,
              createdAt: true,
            },
          },
          updates: {
            orderBy: { createdAt: 'desc' },
            take: 3,
            select: {
              id: true,
              title: true,
              createdAt: true,
              acknowledgements: {
                where: { userEmail: email },
                select: { acknowledgedAt: true },
              },
            },
          },
        },
      },
    },
  });

  if (!client) {
    return null;
  }

  return {
    client: { id: client.id, name: client.name, email: client.email },
    projects: client.projects.map((project) => ({
      ...project,
      updates: project.updates.map((update) => ({
        id: update.id,
        title: update.title,
        createdAt: update.createdAt,
        acknowledgedAt: update.acknowledgements[0]?.acknowledgedAt ?? null,
      })),
    })),
  };
}

export async function getClientDocuments(email: string | null | undefined) {
  if (!email) {
    return [];
  }

  const client = await prisma.client.findUnique({
    where: { email },
    select: {
      projects: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          status: true,
          documents: {
            orderBy: { createdAt: 'desc' },
            select: {
              id: true,
              title: true,
              url: true,
              description: true,
              type: true,
              size: true,
              createdAt: true,
            },
          },
        },
      },
    },
  });

  return client?.projects ?? [];
}

export async function getClientProjectDetail(email: string | null | undefined, projectId: string | undefined) {
  if (!email || !projectId) {
    return null;
  }

  const project = await prisma.project.findFirst({
    where: {
      id: projectId,
      client: { email },
    },
    include: {
      client: { select: { name: true } },
      documents: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          url: true,
          description: true,
          type: true,
          size: true,
          createdAt: true,
        },
      },
      updates: {
        orderBy: { createdAt: 'desc' },
        select: {
          id: true,
          title: true,
          body: true,
          createdAt: true,
          acknowledgements: {
            where: { userEmail: email },
            select: { acknowledgedAt: true },
          },
        },
      },
    },
  });

  if (!project) {
    return null;
  }

  return {
    ...project,
    updates: project.updates.map((update) => ({
      id: update.id,
      title: update.title,
      body: update.body,
      createdAt: update.createdAt,
      acknowledgedAt: update.acknowledgements[0]?.acknowledgedAt ?? null,
    })),
  };
}

export async function getAdminDashboardSummary() {
  const [[totalProjects, planning, inProgress, completed], [totalQuotes, contacted, won, lost], recentProjects, recentQuotes] =
    await Promise.all([
      Promise.all([
        prisma.project.count(),
        prisma.project.count({ where: { status: ProjectStatus.PLANNING } }),
        prisma.project.count({ where: { status: ProjectStatus.IN_PROGRESS } }),
        prisma.project.count({ where: { status: ProjectStatus.COMPLETED } }),
      ]),
      Promise.all([
        prisma.quoteRequest.count(),
        prisma.quoteRequest.count({ where: { status: QuoteStatus.CONTACTED } }),
        prisma.quoteRequest.count({ where: { status: QuoteStatus.WON } }),
        prisma.quoteRequest.count({ where: { status: QuoteStatus.LOST } }),
      ]),
      prisma.project.findMany({
        include: { client: true },
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
      prisma.quoteRequest.findMany({
        orderBy: { createdAt: 'desc' },
        take: 5,
      }),
    ]);

  return {
    projectStats: { total: totalProjects, planning, inProgress, completed },
    quoteStats: { total: totalQuotes, contacted, won, lost },
    recentProjects,
    recentQuotes,
  };
}
