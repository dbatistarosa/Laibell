import { Plan } from '@prisma/client';

export interface AIModel {
  id: string;
  modelKey: string;
  displayName: string;
  defaultCost: number;
  estimatedSeconds?: number;
  tier: 'TIER1' | 'TIER2' | 'TIER3' | 'TIER4';
}

export interface UserWithSubscription {
  id: string;
  email: string;
  name?: string;
  credits: number;
  subscription?: {
    plan: Plan;
    monthlyCredits: number;
  };
}

export interface GenerationResponse {
  id: string;
  prompt: string;
  imageUrl?: string;
  status: 'PENDING' | 'PROCESSING' | 'COMPLETED' | 'FAILED';
  creditsCost: number;
  createdAt: Date;
}

export interface HighsfieldGenerateResponse {
  status: 'success' | 'error';
  data?: {
    url: string;
    seed: number;
  };
  error?: string;
}

export interface PricingTier {
  plan: Plan;
  name: string;
  price: number;
  credits: number;
  features: string[];
}
