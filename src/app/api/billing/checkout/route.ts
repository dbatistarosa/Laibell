import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';
import { Plan } from '@prisma/client';
import { SUBSCRIPTION_PRICES } from '@/lib/constants';

const STRIPE_PRODUCTS = {
  [Plan.STARTER]: 'price_starter_monthly',
  [Plan.CREATOR]: 'price_creator_monthly',
  [Plan.STUDIO]: 'price_studio_monthly',
  [Plan.ENTERPRISE]: 'price_enterprise_monthly',
};

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const body = await req.json();
  const { plan } = body;

  if (!Object.values(Plan).includes(plan)) {
    return NextResponse.json({ error: 'Invalid plan' }, { status: 400 });
  }

  // In production, create Stripe checkout session
  // For now, return mock session
  const price = SUBSCRIPTION_PRICES[plan as keyof typeof SUBSCRIPTION_PRICES];

  return NextResponse.json({
    sessionId: `mock_session_${Date.now()}`,
    checkoutUrl: `/checkout/${plan}`,
    price,
    plan,
  });
}

export const POST = withErrorHandler(handler);
