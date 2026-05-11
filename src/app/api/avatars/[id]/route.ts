import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function getHandler(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const avatar = await db.userAvatar.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!avatar) throw new NotFoundError('Avatar not found');

  return NextResponse.json(avatar);
}

async function deleteHandler(
  req: NextRequest,
  { params }: { params: { id: string } }
) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const avatar = await db.userAvatar.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!avatar) throw new NotFoundError('Avatar not found');

  await db.userAvatar.delete({
    where: { id: avatar.id },
  });

  return NextResponse.json({ success: true });
}

export const GET = withErrorHandler(getHandler);
export const DELETE = withErrorHandler(deleteHandler);
