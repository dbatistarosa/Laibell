import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { createProjectSchema } from '@/lib/validators';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function getHandler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const projects = await db.project.findMany({
    where: { userId: user.id },
    include: { items: { include: { generation: true, generation: true } } },
    orderBy: { createdAt: 'desc' },
  });

  return NextResponse.json(projects);
}

async function postHandler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const body = await req.json();
  const input = createProjectSchema.parse(body);

  const project = await db.project.create({
    data: {
      userId: user.id,
      name: input.name,
      description: input.description,
      isPublic: input.isPublic,
    },
  });

  return NextResponse.json(project, { status: 201 });
}

export const GET = withErrorHandler(getHandler);
export const POST = withErrorHandler(postHandler);
