import { type ClassValue, clsx } from 'clsx';
import { twMerge } from 'tailwind-merge';
import { Plan } from '@prisma/client';

export function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

export const PRICING_TIERS = {
  [Plan.STARTER]: {
    name: 'Starter',
    price: 14,
    credits: 500,
    features: ['Up to 500 Tier 1 generations', 'Email support', 'Personal use'],
  },
  [Plan.CREATOR]: {
    name: 'Creator',
    price: 29,
    credits: 2000,
    features: ['Up to 2,000 credits/month', '2x Generation speed', 'Priority support'],
  },
  [Plan.STUDIO]: {
    name: 'Studio',
    price: 59,
    credits: 8000,
    features: ['Up to 8,000 credits/month', '5x Generation speed', 'Dedicated support'],
  },
  [Plan.ENTERPRISE]: {
    name: 'Enterprise',
    price: 99,
    credits: 20000,
    features: ['Custom credit limits', 'API access', '24/7 support', 'SLA guaranteed'],
  },
};

export const AI_MODELS = {
  FLUX: {
    id: 'tier1-flux',
    key: 'flux-pro-1.0',
    name: 'Flux Pro',
    cost: 1,
    tier: 'TIER1',
    description: 'Fast & reliable image generation',
    speed: 'Fast',
  },
  DREAMSHAPER: {
    id: 'tier1-dreamshaper',
    key: 'dreamshaper-8',
    name: 'Dreamshaper',
    cost: 1,
    tier: 'TIER1',
    description: 'Creative dream-like images',
    speed: 'Fast',
  },
  DELIBERATE: {
    id: 'tier1-deliberate',
    key: 'deliberate-v3',
    name: 'Deliberate',
    cost: 1,
    tier: 'TIER1',
    description: 'Detailed realistic images',
    speed: 'Fast',
  },
  SDXL: {
    id: 'tier2-sdxl',
    key: 'stable-diffusion-3-large',
    name: 'SDXL Ultra',
    cost: 3,
    tier: 'TIER2',
    description: 'High-quality detailed images',
    speed: 'Medium',
  },
  JUGGERNAUT: {
    id: 'tier2-juggernaut',
    key: 'juggernaut-xl-v8',
    name: 'Juggernaut XL',
    cost: 3,
    tier: 'TIER2',
    description: 'Ultra-detailed photorealistic images',
    speed: 'Medium',
  },
  PROTEUS: {
    id: 'tier2-proteus',
    key: 'proteus-v0.2',
    name: 'Proteus',
    cost: 3,
    tier: 'TIER2',
    description: 'Versatile high-quality generation',
    speed: 'Medium',
  },
  KLING: {
    id: 'tier3-kling',
    key: 'kling-v1',
    name: 'Kling Video',
    cost: 6,
    tier: 'TIER3',
    description: 'Short form cinematic videos',
    speed: 'Slow',
  },
  SEEDANCE: {
    id: 'tier4-seedance',
    key: 'seedance-2.0',
    name: 'Seedance 2.0',
    cost: 90,
    tier: 'TIER4',
    description: 'Ultra-realistic 4K videos with audio',
    speed: 'Very Slow',
  },
};

export function formatCredits(credits: number): string {
  return credits.toLocaleString();
}

export function calculateCreditsPerMonth(plan: Plan): number {
  return PRICING_TIERS[plan].credits;
}

export function getModelTierFromKey(
  modelKey: string
): 'TIER1' | 'TIER2' | 'TIER3' | 'TIER4' | null {
  const model = Object.values(AI_MODELS).find((m) => m.key === modelKey);
  return (model?.tier as any) || null;
}
