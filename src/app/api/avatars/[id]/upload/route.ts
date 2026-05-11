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

  const avatar = await db.userAvatar.findFirst({
    where: {
      id: params.id,
      userId: user.id,
    },
  });

  if (!avatar) throw new NotFoundError('Avatar not found');

  const formData = await req.formData();
  const files = formData.getAll('photos') as File[];

  if (!files || files.length === 0) {
    return NextResponse.json(
      { error: 'No files provided' },
      { status: 400 }
    );
  }

  // Validate file count (need at least 5-10 photos for good training)
  if (files.length < 5) {
    return NextResponse.json(
      { error: 'Please upload at least 5 photos' },
      { status: 400 }
    );
  }

  if (files.length > 20) {
    return NextResponse.json(
      { error: 'Maximum 20 photos allowed' },
      { status: 400 }
    );
  }

  // In production, would upload to S3 and start training job
  // For now, just track the count
  const updated = await db.userAvatar.update({
    where: { id: avatar.id },
    data: {
      photoCount: files.length,
      status: 'TRAINING',
    },
  });

  // Simulate training start
  simulateTraining(avatar.id);

  return NextResponse.json({
    avatarId: updated.id,
    filesUploaded: files.length,
    status: 'TRAINING',
    estimatedTime: '2-4 hours',
  });
}

function simulateTraining(avatarId: string) {
  // In production, this would be an async job in a queue
  setTimeout(async () => {
    try {
      await db.userAvatar.update({
        where: { id: avatarId },
        data: { status: 'READY' },
      });
    } catch (error) {
      console.error('[Avatar Training Error]', error);
      try {
        await db.userAvatar.update({
          where: { id: avatarId },
          data: { status: 'ERROR' },
        });
      } catch {}
    }
  }, 5000); // Simulate 5 second training for demo
}

export const POST = withErrorHandler(postHandler);
