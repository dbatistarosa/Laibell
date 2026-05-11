import { NextRequest, NextResponse } from 'next/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';

async function handler(req: NextRequest) {
  const models = await db.aIModel.findMany({
    where: { active: true },
    orderBy: { defaultCost: 'asc' },
  });

  return NextResponse.json(models);
}

export const GET = withErrorHandler(handler);
