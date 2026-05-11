import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { z } from 'zod';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError, InsufficientCreditsError } from '@/lib/errors';
import { deductCredits, getCreditCost } from '@/lib/credits';
import { generateImageAsync } from '@/lib/higgsfield/generate';

const batchSchema = z.object({
  prompt: z.string().min(5).max(500),
  modelKey: z.string(),
  count: z.number().int().min(1).max(10),
  width: z.number().int().default(1024),
  height: z.number().int().default(1024),
  quality: z.string().default('high'),
});

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const body = await req.json();
  const input = batchSchema.parse(body);

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const creditCost = getCreditCost(input.modelKey) * input.count;

  if (user.credits < creditCost) {
    throw new InsufficientCreditsError(
      `Need ${creditCost} credits for ${input.count} generations`
    );
  }

  const model = await db.aIModel.findUnique({
    where: { modelKey: input.modelKey },
  });

  if (!model) throw new NotFoundError('Model not found');

  // Deduct credits upfront
  await deductCredits(user.id, creditCost, `batch_${input.count}_generations`);

  // Create all generations
  const generations = await Promise.all(
    Array.from({ length: input.count }).map(() =>
      db.generation.create({
        data: {
          userId: user.id,
          modelId: model.id,
          prompt: input.prompt,
          width: input.width,
          height: input.height,
          quality: input.quality,
          creditsCost: getCreditCost(input.modelKey),
          status: 'PENDING',
        },
      })
    )
  );

  // Start async generation for each
  generations.forEach((gen) => {
    generateImageAsync(gen.id, {
      prompt: input.prompt,
      modelKey: input.modelKey,
      width: input.width,
      height: input.height,
    });
  });

  return NextResponse.json({
    ids: generations.map((g) => g.id),
    count: input.count,
    totalCost: creditCost,
    status: 'PENDING',
  });
}

export const POST = withErrorHandler(handler);
