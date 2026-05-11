import { currentUser } from '@clerk/nextjs';
import Link from 'next/link';
import { db } from '@/lib/db';
import { Zap, TrendingUp, Plus } from 'lucide-react';
import { formatCredits, PRICING_TIERS } from '@/lib/utils';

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

      {/* Credits Card */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-3">
        <div className="card">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-sm font-medium text-slate-600">Available Credits</p>
              <p className="mt-2 text-3xl font-bold text-primary-500">
                {formatCredits(dbUser.credits)}
              </p>
            </div>
            <Zap className="h-8 w-8 text-primary-400" />
          </div>
        </div>

        <div className="card">
          <div>
            <p className="text-sm font-medium text-slate-600">Current Plan</p>
            <p className="mt-2 text-2xl font-bold text-slate-900">
              {planInfo ? planInfo.name : 'No Plan'}
            </p>
            {planInfo && (
              <p className="mt-1 text-sm text-slate-600">
                {formatCredits(planInfo.credits)}/month
              </p>
            )}
          </div>
        </div>

        <div className="card flex items-center justify-center">
          <Link href="/dashboard/create">
            <button className="btn-primary flex items-center gap-2">
              <Plus className="h-5 w-5" />
              Create New
            </button>
          </Link>
        </div>
      </div>

      {/* Recent Generations */}
      <div className="card">
        <div className="mb-6 flex items-center justify-between">
          <h2 className="text-xl font-bold text-slate-900">Recent Creations</h2>
          <Link href="/dashboard/history">
            <button className="btn-secondary">View All</button>
          </Link>
        </div>

        {dbUser.generations.length > 0 ? (
          <div className="grid grid-cols-1 gap-4 md:grid-cols-3">
            {dbUser.generations.map((gen) => (
              <div key={gen.id} className="overflow-hidden rounded-lg border border-slate-200">
                {gen.imageUrl && (
                  <img
                    src={gen.imageUrl}
                    alt={gen.prompt}
                    className="h-32 w-full object-cover"
                  />
                )}
                <div className="p-3">
                  <p className="truncate text-sm font-medium text-slate-900">{gen.prompt}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {new Date(gen.createdAt).toLocaleDateString()}
                  </p>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="py-8 text-center">
            <TrendingUp className="mx-auto h-12 w-12 text-slate-300" />
            <p className="mt-2 text-slate-600">No creations yet. Start creating!</p>
            <Link href="/dashboard/create">
              <button className="btn-primary mt-4">Create Your First Image</button>
            </Link>
          </div>
        )}
      </div>
    </div>
  );
}
