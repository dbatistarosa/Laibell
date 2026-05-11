import { currentUser } from '@clerk/nextjs';
import Link from 'next/link';
import { db } from '@/lib/db';
import { Zap, TrendingUp, Plus } from 'lucide-react';
import { formatCredits, PRICING_TIERS } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { StatsCard } from '@/components/stats-card';

export default async function DashboardPage() {
  const user = await currentUser();
  if (!user) return null;

  const dbUser = await db.user.findUnique({
    where: { clerkId: user.id },
    include: {
      subscription: true,
      generations: {
        take: 6,
        orderBy: { createdAt: 'desc' },
      },
    },
  });

  if (!dbUser) return null;

  const planInfo = dbUser.subscription
    ? PRICING_TIERS[dbUser.subscription.plan]
    : null;

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Welcome back, {user.firstName}</h1>
        <p className="mt-2 text-slate-600">Create stunning content with AI</p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <StatsCard
          icon={Zap}
          label="Available Credits"
          value={formatCredits(dbUser.credits)}
        />
        <StatsCard
          icon={TrendingUp}
          label="Current Plan"
          value={planInfo ? planInfo.name : 'No Plan'}
          subtext={planInfo ? `${formatCredits(planInfo.credits)}/month` : undefined}
        />
        <Card className="flex items-center justify-center">
          <CardContent className="pt-6">
            <Link href="/dashboard/create">
              <Button size="lg" className="flex items-center gap-2">
                <Plus className="h-5 w-5" />
                Create New
              </Button>
            </Link>
          </CardContent>
        </Card>
      </div>

      {/* Recent Creations */}
      <Card>
        <CardHeader>
          <div className="flex items-center justify-between">
            <h2 className="text-xl font-bold text-slate-900">Recent Creations</h2>
            <Link href="/dashboard/history">
              <Button variant="secondary" size="sm">
                View All
              </Button>
            </Link>
          </div>
        </CardHeader>
        <CardContent>
          {dbUser.generations.length > 0 ? (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
              {dbUser.generations.map((gen) => (
                <div
                  key={gen.id}
                  className="overflow-hidden rounded-lg border border-slate-200 transition-shadow hover:shadow-md"
                >
                  {gen.imageUrl && (
                    <img
                      src={gen.imageUrl}
                      alt={gen.prompt}
                      className="h-32 w-full object-cover"
                    />
                  )}
                  <div className="p-3">
                    <p className="truncate text-sm font-medium text-slate-900">
                      {gen.prompt}
                    </p>
                    <p className="mt-1 text-xs text-slate-500">
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="py-12 text-center">
              <TrendingUp className="mx-auto h-12 w-12 text-slate-300" />
              <p className="mt-2 text-slate-600">No creations yet. Start creating!</p>
              <Link href="/dashboard/create">
                <Button className="mt-4">Create Your First Image</Button>
              </Link>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}
