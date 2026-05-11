import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { generateImageSchema } from '@/lib/validators';
import { deductCredits, getCreditCost } from '@/lib/credits';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError, InsufficientCreditsError } from '@/lib/errors';
import { generateImageAsync } from '@/lib/higgsfield/generate';

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const body = await req.json();
  const input = generateImageSchema.parse(body);

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const creditCost = getCreditCost(input.modelKey);

  if (user.credits < creditCost) {
    throw new InsufficientCreditsError(
      `Need ${creditCost} credits, but you only have ${user.credits}`
    );
  }

  const model = await db.aIModel.findUnique({
    where: { modelKey: input.modelKey },
  });

  if (!model) throw new NotFoundError('Model not found');

  const generation = await db.generation.create({
    data: {
      userId: user.id,
      modelId: model.id,
      prompt: input.prompt,
      width: input.width,
      height: input.height,
      guidanceScale: input.guidanceScale,
      quality: input.quality,
      creditsCost: creditCost,
      status: 'PENDING',
    },
  });

  await deductCredits(user.id, creditCost, `generation_${generation.id}`);
  generateImageAsync(generation.id, input);

  return NextResponse.json({
    id: generation.id,
    status: 'PENDING',
    creditsCost,
  });
}

export const POST = withErrorHandler(handler);
