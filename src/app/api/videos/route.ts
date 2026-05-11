import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { generateVideoSchema } from '@/lib/validators';
import { deductCredits, getCreditCost } from '@/lib/credits';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError, InsufficientCreditsError } from '@/lib/errors';

const VIDEO_COSTS = {
  'kling-v1': 6,
  'seedance-2.0': 90,
};

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const body = await req.json();
  const input = generateVideoSchema.parse(body);

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const creditCost = VIDEO_COSTS[input.modelKey as keyof typeof VIDEO_COSTS] || 6;

  if (user.credits < creditCost) {
    throw new InsufficientCreditsError(
      `Need ${creditCost} credits, but you only have ${user.credits}`
    );
  }

  const video = await db.video.create({
    data: {
      userId: user.id,
      prompt: input.prompt,
      modelKey: input.modelKey,
      duration: input.duration,
      creditsCost: creditCost,
      status: 'PENDING',
    },
  });

  await deductCredits(user.id, creditCost, `video_${video.id}`);

  // Start async video generation
  generateVideoAsync(video.id, input);

  return NextResponse.json({
    id: video.id,
    status: 'PENDING',
    creditsCost,
  });
}

async function generateVideoAsync(videoId: string, input: any) {
  try {
    // For now, mock the video generation
    // In production, this would call Higgsfield video API
    await db.video.update({
      where: { id: videoId },
      data: {
        status: 'COMPLETED',
        videoUrl: `https://placeholder-video.example.com/${videoId}`,
      },
    });
  } catch (error: any) {
    console.error('[Video Generation Error]', error);

    await db.video.update({
      where: { id: videoId },
      data: { status: 'FAILED' },
    });

    const video = await db.video.findUnique({
      where: { id: videoId },
    });

    if (video?.userId) {
      const { addCredits } = await import('@/lib/credits');
      await addCredits(
        video.userId,
        video.creditsCost,
        'refund_failed_video',
        videoId
      );
    }
  }
}

export const POST = withErrorHandler(handler);
