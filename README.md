# Laibell - AI Content Creation Platform

Professional AI-generated images and videos for content creators.

## Tech Stack

- **Frontend**: Next.js 15 + TypeScript + Tailwind CSS
- **Backend**: Next.js API Routes
- **Database**: PostgreSQL (Supabase)
- **Auth**: Clerk
- **AI APIs**: Higgsfield
- **Queue**: Bull + Redis
- **Payments**: Stripe (Phase 5)

## Quick Start

### Prerequisites
- Node.js 20+
- PostgreSQL database
- API keys (Clerk, Higgsfield)

### Installation

```bash
pnpm install
cp .env.example .env.local
# Add your API keys to .env.local

pnpm run db:push
pnpm run db:seed
pnpm run dev
```

Open [http://localhost:3000](http://localhost:3000)

## Project Structure

```
src/
├── app/                 # Next.js app directory
│   ├── (marketing)/    # Public pages
│   ├── dashboard/      # Protected user area
│   └── api/            # API routes
├── components/         # React components
├── lib/               # Utilities & services
│   ├── db.ts          # Prisma client
│   ├── credits.ts     # Credit logic
│   ├── validators.ts  # Zod schemas
│   └── higgsfield/    # AI client
└── types/             # TypeScript definitions
```

## Development Phases

**Phase 1 (MVP)**: Auth + Basic image generation
**Phase 2**: Editor + Multiple models
**Phase 3**: Video + Motion capture + Projects
**Phase 4**: Avatar training
**Phase 5**: Payments + Marketplace
**Phase 6+**: APIs + Collaboration + Analytics

## Models & Pricing

| Tier | Model | Cost | 
|------|-------|------|
| 1 | Flux Pro | 1 credit |
| 2 | SDXL Ultra | 3 credits |
| 3 | Kling Video | 6 credits |
| 4 | Seedance 2.0 | 90 credits |

## Support

Email: [support@laibell.com](mailto:support@laibell.com)
