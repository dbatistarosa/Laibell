import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function handler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const buyer = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!buyer) throw new NotFoundError('User not found');

  const body = await req.json();
  const { listingId } = body;

  const listing = await db.marketplaceListing.findUnique({
    where: { id: listingId },
    include: { user: true },
  });

  if (!listing) throw new NotFoundError('Listing not found');

  if (listing.userId === buyer.id) {
    return NextResponse.json(
      { error: 'Cannot buy your own listing' },
      { status: 400 }
    );
  }

  // Calculate split (70% to seller, 30% to Laibell)
  const amount = listing.price;
  const laibellFee = Math.floor(amount * 0.3);
  const sellerPayout = amount - laibellFee;

  const purchase = await db.marketplacePurchase.create({
    data: {
      buyerId: buyer.id,
      sellerId: listing.userId,
      listingId: listing.id,
      amount,
      laibellFee,
      sellerPayout,
      status: 'completed',
    },
  });

  // Update sales count
  await db.marketplaceListing.update({
    where: { id: listing.id },
    data: { salesCount: { increment: 1 } },
  });

  return NextResponse.json(purchase, { status: 201 });
}

export const POST = withErrorHandler(handler);
