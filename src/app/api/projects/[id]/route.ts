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

  const project = await db.project.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
    include: {
      items: {
        include: {
          generation: true,
          generation: true,
        },
        orderBy: { position: 'asc' },
      },
    },
  });

  if (!project) throw new NotFoundError('Project not found');

  return NextResponse.json(project);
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

  const project = await db.project.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!project) throw new NotFoundError('Project not found');

  await db.projectItem.deleteMany({
    where: { projectId: project.id },
  });

  await db.project.delete({
    where: { id: project.id },
  });

  return NextResponse.json({ success: true });
}

export const GET = withErrorHandler(getHandler);
export const DELETE = withErrorHandler(deleteHandler);
