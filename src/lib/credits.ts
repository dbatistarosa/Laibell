import { db } from './db';
import { AI_MODELS } from './utils';

export async function deductCredits(
  userId: string,
  modelKey: string,
  reason: string
): Promise<boolean> {
  const cost = getCreditCost(modelKey);

  const user = await db.user.findUnique({
    where: { id: userId },
  });

  if (!user || user.credits < cost) {
    return false;
  }

  await db.user.update({
    where: { id: userId },
    data: { credits: { decrement: cost } },
  });

  await db.creditTransaction.create({
    data: {
      userId,
      amount: -cost,
      reason,
    },
  });

  return true;
}

export async function addCredits(
  userId: string,
  amount: number,
  reason: string,
  referenceId?: string
): Promise<void> {
  await db.user.update({
    where: { id: userId },
    data: { credits: { increment: amount } },
  });

  await db.creditTransaction.create({
    data: {
      userId,
      amount,
      reason,
      referenceId,
    },
  });
}

export function getCreditCost(modelKey: string): number {
  const model = Object.values(AI_MODELS).find((m) => m.key === modelKey);
  return model?.cost || 1;
}

export async function getUserCredits(userId: string): Promise<number> {
  const user = await db.user.findUnique({
    where: { id: userId },
    select: { credits: true },
  });

  return user?.credits || 0;
}

export async function refundCredits(
  userId: string,
  amount: number,
  reason: string
): Promise<void> {
  await addCredits(userId, amount, `refund - ${reason}`);
}
