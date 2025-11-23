import { randomUUID } from 'node:crypto';

import { NextRequest, NextResponse } from 'next/server';

import { getSession, isAdminEmail } from '@/lib/auth';
import { cloudinary } from '@/lib/cloudinary';

const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
const apiKey = process.env.CLOUDINARY_API_KEY;
const apiSecret = process.env.CLOUDINARY_API_SECRET;

export async function POST(req: NextRequest) {
  const session = await getSession();
  if (!session?.user?.email || !isAdminEmail(session.user.email)) {
    return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });
  }

  if (!cloudName || !apiKey || !apiSecret) {
    return NextResponse.json({ error: 'Cloudinary not configured' }, { status: 500 });
  }

  const body = await req.json().catch(() => ({ projectId: 'general' }));
  const projectId = body.projectId ?? 'general';
  const folder = body.folder ?? `projects/${projectId}`;
  const publicId = body.publicId ?? `project-doc_${randomUUID()}`;
  const timestamp = Math.round(Date.now() / 1000);

  const paramsToSign = {
    folder,
    timestamp,
    public_id: publicId,
  } as Record<string, string | number>;

  const signature = cloudinary.utils.api_sign_request(paramsToSign, apiSecret);

  return NextResponse.json({
    cloudName,
    apiKey,
    folder,
    publicId,
    timestamp,
    signature,
  });
}
