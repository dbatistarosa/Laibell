import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function postHandler(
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

  const body = await req.json();
  const { generationId, videoId } = body;

  const position =
    (await db.projectItem.count({
      where: { projectId: project.id },
    })) + 1;

  const item = await db.projectItem.create({
    data: {
      projectId: project.id,
      generationId: generationId || undefined,
      videoId: videoId || undefined,
      position,
    },
  });

  return NextResponse.json(item, { status: 201 });
}

export const POST = withErrorHandler(postHandler);
