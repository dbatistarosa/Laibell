import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';

export async function GET(req: NextRequest) {
  try {
    const { userId } = await auth();
    if (!userId) return NextResponse.json({ error: 'Unauthorized' }, { status: 401 });

    const user = await db.user.findUnique({
      where: { clerkId: userId },
    });

    if (!user) return NextResponse.json({ error: 'User not found' }, { status: 404 });

    const generations = await db.generation.findMany({
      where: { userId: user.id },
      orderBy: { createdAt: 'desc' },
      include: { model: true },
      take: 20,
    });

    return NextResponse.json(generations);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 400 });
  }
}
