'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Loader2, TrendingUp, Image, Video, Heart } from 'lucide-react';

export default function AnalyticsPage() {
  const { data: stats, isLoading } = useQuery({
    queryKey: ['analytics', 'stats'],
    queryFn: async () => {
      const response = await axios.get('/api/analytics/stats');
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  const statCards = [
    {
      label: 'Total Generations',
      value: stats?.totalGenerations || 0,
      icon: Image,
      color: 'bg-blue-100',
      textColor: 'text-blue-600',
    },
    {
      label: 'Videos Created',
      value: stats?.totalVideos || 0,
      icon: Video,
      color: 'bg-purple-100',
      textColor: 'text-purple-600',
    },
    {
      label: 'Public Shares',
      value: stats?.publicGenerations || 0,
      icon: TrendingUp,
      color: 'bg-green-100',
      textColor: 'text-green-600',
    },
    {
      label: 'Total Likes',
      value: stats?.totalLikes || 0,
      icon: Heart,
      color: 'bg-red-100',
      textColor: 'text-red-600',
    },
  ];

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Creator Analytics</h1>
        <p className="mt-2 text-slate-600">Track your performance and growth</p>
      </div>

      {/* Stats Grid */}
      <div className="mb-8 grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-4">
        {statCards.map((card, idx) => {
          const Icon = card.icon;
          return (
            <Card key={idx}>
              <CardContent className="flex items-center justify-between pt-6">
                <div>
                  <p className="text-sm font-medium text-slate-600">{card.label}</p>
                  <p className="mt-2 text-3xl font-bold text-slate-900">{card.value}</p>
                </div>
                <div className={`rounded-lg ${card.color} p-3`}>
                  <Icon className={`h-6 w-6 ${card.textColor}`} />
                </div>
              </CardContent>
            </Card>
          );
        })}
      </div>

      {/* Insights */}
      <div className="grid grid-cols-1 gap-8 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-slate-900">Activity</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Completed Generations</span>
              <span className="font-semibold text-slate-900">
                {stats?.completedGenerations || 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Success Rate</span>
              <span className="font-semibold text-slate-900">
                {stats?.totalGenerations > 0
                  ? Math.round(
                      (stats?.completedGenerations / stats?.totalGenerations) * 100
                    )
                  : 0}
                %
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Days Active</span>
              <span className="font-semibold text-slate-900">{stats?.daysActive || 0}</span>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <h2 className="text-xl font-bold text-slate-900">Engagement</h2>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Avg Likes per Generation</span>
              <span className="font-semibold text-slate-900">
                {stats?.totalGenerations > 0
                  ? Math.round(stats?.totalLikes / stats?.totalGenerations)
                  : 0}
              </span>
            </div>
            <div className="flex items-center justify-between">
              <span className="text-sm text-slate-600">Public Content</span>
              <span className="font-semibold text-slate-900">
                {stats?.publicGenerations || 0}
              </span>
            </div>
            <div className="rounded-lg bg-blue-50 p-3 text-sm text-blue-800">
              📈 Make your content public to increase visibility and earn through the
              marketplace!
            </div>
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
