'use client';

import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Heart, Download } from 'lucide-react';

export default function DiscoverPage() {
  const { data: generations, isLoading } = useQuery({
    queryKey: ['discover', 'trending'],
    queryFn: async () => {
      const response = await axios.get('/api/discover/trending');
      return response.data;
    },
  });

  const queryClient = useQueryClient();

  const likeMutation = useMutation({
    mutationFn: async (generationId: string) => {
      const response = await axios.post(`/api/generations/${generationId}/like`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['discover', 'trending'] });
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Discover</h1>
        <p className="mt-2 text-slate-600">Explore trending creations from the community</p>
      </div>

      {generations && generations.length > 0 ? (
        <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {generations.map((gen: any) => (
            <Card key={gen.id} className="overflow-hidden">
              {gen.imageUrl && (
                <div className="relative h-64 overflow-hidden bg-slate-100">
                  <img
                    src={gen.imageUrl}
                    alt={gen.prompt}
                    className="h-full w-full object-cover transition-transform hover:scale-105"
                  />
                  <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/30">
                    <div className="flex gap-2 opacity-0 hover:opacity-100">
                      {gen.imageUrl && (
                        <a href={gen.imageUrl} download>
                          <Button size="sm" variant="primary" className="flex items-center gap-2">
                            <Download className="h-4 w-4" />
                            Download
                          </Button>
                        </a>
                      )}
                    </div>
                  </div>
                </div>
              )}
              <div className="p-4">
                <p className="line-clamp-2 text-sm font-medium text-slate-900">
                  {gen.prompt}
                </p>
                <div className="mt-3 flex items-center justify-between">
                  <div className="flex items-center gap-2">
                    <div className="h-8 w-8 rounded-full bg-primary-100 text-center text-xs text-primary-700">
                      {gen.user?.name?.charAt(0) || 'U'}
                    </div>
                    <span className="text-xs text-slate-600">{gen.user?.name}</span>
                  </div>
                  <button
                    onClick={() => likeMutation.mutate(gen.id)}
                    className="flex items-center gap-1 text-sm text-slate-600 hover:text-red-500"
                  >
                    <Heart className="h-4 w-4" fill="currentColor" />
                    {gen.likes}
                  </button>
                </div>
              </div>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-slate-600">No trending content yet. Be the first to create!</p>
        </div>
      )}
    </div>
  );
}
