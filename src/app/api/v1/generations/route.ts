import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';

async function handler(req: NextRequest) {
  // Get API key from header
  const apiKey = req.headers.get('x-api-key');

  if (!apiKey) {
    return NextResponse.json({ error: 'Missing API key' }, { status: 401 });
  }

  // Verify API key (mock)
  // In production: verify against database

  const generations = await db.generation.findMany({
    where: { status: 'COMPLETED', isPublic: true },
    include: { user: { select: { name: true } }, model: true },
    orderBy: { createdAt: 'desc' },
    take: 50,
  });

  return NextResponse.json({
    data: generations,
    total: generations.length,
    apiVersion: 'v1',
  });
}

export const GET = withErrorHandler(handler);
