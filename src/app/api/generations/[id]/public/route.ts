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

  const generation = await db.generation.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!generation) throw new NotFoundError('Generation not found');

  const updated = await db.generation.update({
    where: { id: generation.id },
    data: { isPublic: !generation.isPublic },
  });

  return NextResponse.json({
    id: updated.id,
    isPublic: updated.isPublic,
  });
}

export const PATCH = withErrorHandler(handler);
