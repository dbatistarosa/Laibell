export const APP_NAME = 'Laibell';
export const APP_DESCRIPTION = 'AI Content Creation for Creators';
export const SUPPORT_EMAIL = 'support@laibell.com';

export const GENERATION_TIMEOUT = 5 * 60 * 1000; // 5 minutes
export const POLLING_INTERVAL = 1000; // 1 second

export const CREDIT_COSTS = {
  TIER1: 1,
  TIER2: 3,
  TIER3: 6,
  TIER4: 90,
} as const;

export const SUBSCRIPTION_PRICES = {
  STARTER: 14,
  CREATOR: 29,
  STUDIO: 59,
  ENTERPRISE: 99,
} as const;

export const SUBSCRIPTION_CREDITS = {
  STARTER: 500,
  CREATOR: 2000,
  STUDIO: 8000,
  ENTERPRISE: 20000,
} as const;
