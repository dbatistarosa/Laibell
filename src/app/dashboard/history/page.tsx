import { currentUser } from '@clerk/nextjs';
import { db } from '@/lib/db';
import { formatCredits } from '@/lib/utils';
import { Calendar, Zap } from 'lucide-react';

export default async function HistoryPage() {
  const user = await currentUser();
  if (!user) return null;

  const dbUser = await db.user.findUnique({
    where: { clerkId: user.id },
  });

  if (!dbUser) return null;

  const generations = await db.generation.findMany({
    where: { userId: dbUser.id },
    orderBy: { createdAt: 'desc' },
    include: { model: true },
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Generation History</h1>
        <p className="mt-2 text-slate-600">View all your creations</p>
      </div>

      {generations.length > 0 ? (
        <div className="card overflow-hidden">
          <table className="w-full">
            <thead className="border-b border-slate-200 bg-slate-50">
              <tr>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Prompt
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Model
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Cost
                </th>
                <th className="px-6 py-3 text-left text-sm font-semibold text-slate-900">
                  Date
                </th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {generations.map((gen) => (
                <tr key={gen.id} className="hover:bg-slate-50">
                  <td className="px-6 py-4">
                    <div className="flex items-start gap-4">
                      {gen.imageUrl && (
                        <img
                          src={gen.imageUrl}
                          alt={gen.prompt}
                          className="h-12 w-12 rounded object-cover"
                        />
                      )}
                      <div>
                        <p className="max-w-xs truncate font-medium text-slate-900">
                          {gen.prompt}
                        </p>
                        <p className="mt-1 text-sm text-slate-500">
                          {gen.width} x {gen.height}
                        </p>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">{gen.model?.displayName}</td>
                  <td className="px-6 py-4">
                    <span
                      className={`inline-block rounded px-2 py-1 text-xs font-medium ${
                        gen.status === 'COMPLETED'
                          ? 'bg-green-100 text-green-800'
                          : gen.status === 'FAILED'
                            ? 'bg-red-100 text-red-800'
                            : 'bg-blue-100 text-blue-800'
                      }`}
                    >
                      {gen.status}
                    </span>
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center gap-1 text-sm text-slate-600">
                      <Zap className="h-4 w-4" />
                      {gen.creditsCost}
                    </div>
                  </td>
                  <td className="px-6 py-4 text-sm text-slate-600">
                    <div className="flex items-center gap-1">
                      <Calendar className="h-4 w-4" />
                      {new Date(gen.createdAt).toLocaleDateString()}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      ) : (
        <div className="card py-12 text-center">
          <p className="text-slate-600">No generations yet</p>
        </div>
      )}
    </div>
  );
}
