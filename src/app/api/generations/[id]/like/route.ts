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

  const generation = await db.generation.findUnique({
    where: { id: params.id },
  });

  if (!generation) throw new NotFoundError('Generation not found');

  const existingLike = await db.generationLike.findUnique({
    where: {
      userId_generationId: {
        userId: user.id,
        generationId: generation.id,
      },
    },
  });

  if (existingLike) {
    await db.generationLike.delete({
      where: {
        userId_generationId: {
          userId: user.id,
          generationId: generation.id,
        },
      },
    });

    await db.generation.update({
      where: { id: generation.id },
      data: { likes: { decrement: 1 } },
    });

    return NextResponse.json({ liked: false });
  } else {
    await db.generationLike.create({
      data: {
        userId: user.id,
        generationId: generation.id,
      },
    });

    await db.generation.update({
      where: { id: generation.id },
      data: { likes: { increment: 1 } },
    });

    return NextResponse.json({ liked: true });
  }
}

export const POST = withErrorHandler(handler);
