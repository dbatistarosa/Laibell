import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function handler(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const project = await db.project.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!project) throw new NotFoundError('Project not found');

  // Toggle public status
  const updated = await db.project.update({
    where: { id: project.id },
    data: { isPublic: !project.isPublic },
  });

  const shareUrl = updated.isPublic
    ? `${process.env.NEXT_PUBLIC_APP_URL}/projects/${updated.id}`
    : null;

  return NextResponse.json({
    id: updated.id,
    isPublic: updated.isPublic,
    shareUrl,
  });
}

export const PATCH = withErrorHandler(handler);
