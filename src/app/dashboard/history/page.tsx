'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Select } from '@/components/ui/input';
import { Globe, Lock, Loader2, Download, Trash2 } from 'lucide-react';

export default function HistoryPage() {
  const [modelFilter, setModelFilter] = useState('all');
  const queryClient = useQueryClient();

  const { data: generations, isLoading } = useQuery({
    queryKey: ['generations', 'list', modelFilter],
    queryFn: async () => {
      const response = await axios.get('/api/generations/list');
      if (modelFilter === 'all') return response.data;
      return response.data.filter((g: any) => g.model?.modelKey === modelFilter);
    },
  });

  const togglePublic = useMutation({
    mutationFn: async (id: string) => {
      const response = await axios.patch(`/api/generations/${id}/public`);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['generations'] });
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
        <h1 className="text-3xl font-bold text-slate-900">History</h1>
        <p className="mt-2 text-slate-600">View and manage all your generations</p>
      </div>

      {/* Filter */}
      <div className="mb-8">
        <Select
          value={modelFilter}
          onChange={(e) => setModelFilter(e.target.value)}
          className="w-48"
        >
          <option value="all">All Models</option>
          <option value="flux-pro-1.0">Flux Pro</option>
          <option value="dreamshaper-8">Dreamshaper</option>
          <option value="deliberate-v3">Deliberate</option>
          <option value="stable-diffusion-3-large">SDXL Ultra</option>
          <option value="juggernaut-xl-v8">Juggernaut XL</option>
          <option value="proteus-v0.2">Proteus</option>
          <option value="kling-v1">Kling Video</option>
          <option value="seedance-2.0">Seedance 2.0</option>
        </Select>
      </div>

      {/* Generations Grid */}
      {generations && generations.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {generations.map((gen: any) => (
            <Card key={gen.id} className="overflow-hidden">
              {gen.imageUrl && (
                <div className="relative h-40 overflow-hidden bg-slate-100">
                  <img
                    src={gen.imageUrl}
                    alt={gen.prompt}
                    className="h-full w-full object-cover"
                  />
                </div>
              )}
              <CardContent className="pt-4">
                <p className="line-clamp-2 text-sm font-medium text-slate-900">
                  {gen.prompt}
                </p>
                <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                  <span>{gen.model?.displayName}</span>
                  <span className="font-medium">{gen.creditsCost} credits</span>
                </div>
                <div className="mt-3 flex gap-2">
                  {gen.imageUrl && (
                    <a href={gen.imageUrl} download className="flex-1">
                      <Button size="sm" variant="secondary" className="w-full flex items-center justify-center gap-2">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </a>
                  )}
                  <Button
                    size="sm"
                    variant="secondary"
                    onClick={() => togglePublic.mutate(gen.id)}
                    className="flex items-center gap-1"
                  >
                    {gen.isPublic ? (
                      <Globe className="h-4 w-4" />
                    ) : (
                      <Lock className="h-4 w-4" />
                    )}
                  </Button>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-slate-600">No generations found</p>
        </div>
      )}
    </div>
  );
}
