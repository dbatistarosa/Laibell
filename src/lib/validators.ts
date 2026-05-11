import { z } from 'zod';

export const generateImageSchema = z.object({
  prompt: z
    .string()
    .min(5, 'Prompt must be at least 5 characters')
    .max(500, 'Prompt must be less than 500 characters'),
  modelKey: z.enum([
    'flux-pro-1.0',
    'dreamshaper-8',
    'deliberate-v3',
    'stable-diffusion-3-large',
    'juggernaut-xl-v8',
    'proteus-v0.2',
    'kling-v1',
    'seedance-2.0',
  ]),
  width: z.number().int().min(512).max(1024).default(1024),
  height: z.number().int().min(512).max(1024).default(1024),
  guidanceScale: z.number().min(1).max(20).default(7.5),
  quality: z.enum(['low', 'medium', 'high']).default('high'),
});

export const generateVideoSchema = z.object({
  prompt: z
    .string()
    .min(5, 'Prompt must be at least 5 characters')
    .max(500, 'Prompt must be less than 500 characters'),
  modelKey: z.enum(['kling-v1', 'seedance-2.0']),
  duration: z.number().int().min(4).max(10).default(6),
  quality: z.enum(['low', 'medium', 'high']).default('high'),
});

export const createProjectSchema = z.object({
  name: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  isPublic: z.boolean().default(false),
});

export const marketplaceListingSchema = z.object({
  title: z.string().min(1).max(100),
  description: z.string().max(500).optional(),
  price: z.number().int().min(0),
  licenseType: z.enum(['personal', 'commercial', 'exclusive']).default('personal'),
});

export const updateProfileSchema = z.object({
  name: z.string().min(1).max(100).optional(),
  avatar: z.string().url().optional(),
});

export type GenerateImageInput = z.infer<typeof generateImageSchema>;
export type CreateProjectInput = z.infer<typeof createProjectSchema>;
export type MarketplaceListingInput = z.infer<typeof marketplaceListingSchema>;
export type UpdateProfileInput = z.infer<typeof updateProfileSchema>;
