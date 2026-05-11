import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/db';
import { marketplaceListingSchema } from '@/lib/validators';
import { withErrorHandler } from '@/lib/api-handler';
import { AuthError, NotFoundError } from '@/lib/errors';

async function getHandler(req: NextRequest) {
  const listings = await db.marketplaceListing.findMany({
    include: { user: true, generation: true },
    orderBy: { salesCount: 'desc' },
    take: 100,
  });

  return NextResponse.json(listings);
}

async function postHandler(req: NextRequest) {
  const { userId } = await auth();
  if (!userId) throw new AuthError();

  const user = await db.user.findUnique({
    where: { clerkId: userId },
  });

  if (!user) throw new NotFoundError('User not found');

  const body = await req.json();
  const input = marketplaceListingSchema.parse(body);
  const { generationId } = body;

  // Verify user owns the generation
  if (generationId) {
    const generation = await db.generation.findFirst({
      where: {
        id: generationId,
        userId: user.id,
      },
    });

    if (!generation) throw new NotFoundError('Generation not found');
  }

  const listing = await db.marketplaceListing.create({
    data: {
      userId: user.id,
      generationId: generationId || undefined,
      title: input.title,
      description: input.description,
      price: input.price,
      licenseType: input.licenseType,
    },
  });

  return NextResponse.json(listing, { status: 201 });
}

export const GET = withErrorHandler(getHandler);
export const POST = withErrorHandler(postHandler);
