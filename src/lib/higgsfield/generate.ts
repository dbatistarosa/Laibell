import { db } from '@/lib/db';
import { addCredits } from '@/lib/credits';
import { createHighsfieldClient } from './client';

export async function generateImageAsync(generationId: string, input: any) {
  try {
    const client = createHighsfieldClient();

    const result = await client.generateImage({
      prompt: input.prompt,
      model: input.modelKey,
      width: input.width,
      height: input.height,
    });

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
      await addCredits(
        generation.userId,
        generation.creditsCost,
        'refund_failed_generation',
        generationId
      );
    }
  }
}
