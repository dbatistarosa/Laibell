import { PrismaClient, ModelTier } from '@prisma/client';

const db = new PrismaClient();

async function main() {
  await db.aIModel.deleteMany({});

  const models = [
    {
      provider: 'higgsfield',
      modelKey: 'flux-pro-1.0',
      displayName: 'Flux Pro',
      description: 'Fast & reliable image generation',
      defaultCost: 1,
      estimatedSeconds: 10,
      modelTier: ModelTier.TIER1,
    },
    {
      provider: 'higgsfield',
      modelKey: 'dreamshaper-8',
      displayName: 'Dreamshaper',
      description: 'Creative dream-like images',
      defaultCost: 1,
      estimatedSeconds: 10,
      modelTier: ModelTier.TIER1,
    },
    {
      provider: 'higgsfield',
      modelKey: 'deliberate-v3',
      displayName: 'Deliberate',
      description: 'Detailed realistic images',
      defaultCost: 1,
      estimatedSeconds: 10,
      modelTier: ModelTier.TIER1,
    },
    {
      provider: 'higgsfield',
      modelKey: 'stable-diffusion-3-large',
      displayName: 'SDXL Ultra',
      description: 'High-quality detailed images',
      defaultCost: 3,
      estimatedSeconds: 20,
      modelTier: ModelTier.TIER2,
    },
    {
      provider: 'higgsfield',
      modelKey: 'juggernaut-xl-v8',
      displayName: 'Juggernaut XL',
      description: 'Ultra-detailed photorealistic images',
      defaultCost: 3,
      estimatedSeconds: 20,
      modelTier: ModelTier.TIER2,
    },
    {
      provider: 'higgsfield',
      modelKey: 'proteus-v0.2',
      displayName: 'Proteus',
      description: 'Versatile high-quality generation',
      defaultCost: 3,
      estimatedSeconds: 20,
      modelTier: ModelTier.TIER2,
    },
    {
      provider: 'higgsfield',
      modelKey: 'kling-v1',
      displayName: 'Kling Video',
      description: 'Short form cinematic videos',
      defaultCost: 6,
      estimatedSeconds: 30,
      modelTier: ModelTier.TIER3,
    },
    {
      provider: 'higgsfield',
      modelKey: 'seedance-2.0',
      displayName: 'Seedance 2.0',
      description: 'Ultra-realistic 4K videos with audio',
      defaultCost: 90,
      estimatedSeconds: 120,
      modelTier: ModelTier.TIER4,
    },
  ];

  for (const model of models) {
    await db.aIModel.create({ data: model });
  }

  console.log('Seeded AI models');
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await db.$disconnect();
  });
