import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';

async function handler(req: NextRequest) {
  const generations = await db.generation.findMany({
    where: {
      isPublic: true,
      status: 'COMPLETED',
      imageUrl: { not: null },
    },
    include: { user: true, model: true },
    orderBy: [{ likes: 'desc' }, { createdAt: 'desc' }],
    take: 50,
  });

  return NextResponse.json(generations);
}

export const GET = withErrorHandler(handler);
