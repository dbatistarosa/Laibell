import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  // Get user stats
  const totalGenerations = await db.generation.count({
    where: { userId: user.id },
  });

  const totalVideos = await db.video.count({
    where: { userId: user.id },
  });

  const completedGenerations = await db.generation.count({
    where: {
      userId: user.id,
      status: 'COMPLETED',
    },
  });

  const publicGenerations = await db.generation.count({
    where: {
      userId: user.id,
      isPublic: true,
    },
  });

  const totalLikes = await db.generation.aggregate({
    where: { userId: user.id },
    _sum: { likes: true },
  });

  const createdAt = user.createdAt;
  const daysActive = Math.floor(
    (new Date().getTime() - createdAt.getTime()) / (1000 * 60 * 60 * 24)
  );

  return NextResponse.json({
    totalGenerations,
    completedGenerations,
    totalVideos,
    publicGenerations,
    totalLikes: totalLikes._sum.likes || 0,
    daysActive,
    creditsUsed: 0, // Would calculate from credit_transactions
  });
}

export const GET = withErrorHandler(handler);
