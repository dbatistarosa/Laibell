import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { generateImageSchema } from '@/lib/validators';
import { deductCredits } from '@/lib/credits';
import { getCreditCost } from '@/lib/credits';
import { createHighsfieldClient } from '@/lib/higgsfield/client';

export async function POST(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const body = await req.json();
    const input = generateImageSchema.parse(body);

    const user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const creditCost = getCreditCost(input.modelKey);

    if (user.credits < creditCost) {
      return NextResponse.json({ error: 'Insufficient credits' }, { status: 400 });
    }

    const model = await db.aIModel.findUnique({
      where: { modelKey: input.modelKey },
    });

    if (!model) return NextResponse.json({ error: 'Model not found' }, { status: 404 });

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

    // Deduct credits
    await deductCredits(user.id, creditCost, `generation_${generation.id}`);

    // Start generation async (mock for now)
    generateImageAsync(generation.id, input);

    return NextResponse.json({
      id: generation.id,
      status: 'PENDING',
      creditsCost,
    });
  } catch (error: any) {
    console.error('[Generation Error]', error);
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}

async function generateImageAsync(generationId: string, input: any) {
  try {
    const client = createHighsfieldClient();

    const result = await client.generateImage({
      prompt: input.prompt,
      model: input.modelKey,
      width: input.width,
      height: input.height,
      guidance_scale: input.guidanceScale,
    });

    // Poll for completion
    const imageUrl = await client.pollGenerationComplete(result.id);

    await db.generation.update({
      where: { id: generationId },
      data: {
        status: 'COMPLETED',
        imageUrl,
      },
    });
  } catch (error: any) {
    console.error('[Async Generation Error]', error);

    await db.generation.update({
      where: { id: generationId },
      data: { status: 'FAILED' },
    });

    const generation = await db.generation.findUnique({
      where: { id: generationId },
    });

    if (generation?.userId) {
      // Refund credits on failure
      const { addCredits } = await import('@/lib/credits');
      await addCredits(
        generation.userId,
        generation.creditsCost,
        'refund_failed_generation',
        generationId
      );
    }
  }
}
