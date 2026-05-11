'use client';

import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { Card } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Download } from 'lucide-react';

export function GenerationGallery() {
  const { data: generations, isLoading } = useQuery({
    queryKey: ['generations'],
    queryFn: async () => {
      const response = await axios.get('/api/generations/list');
      return response.data;
    },
  });

  if (isLoading) {
    return (
      <div className="flex justify-center py-8">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!generations || generations.length === 0) {
    return (
      <div className="py-12 text-center">
        <p className="text-slate-600">No generations yet</p>
      </div>
    );
  }

  return (
    <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
      {generations.map((gen: any) => (
        <Card key={gen.id} className="overflow-hidden">
          {gen.imageUrl && (
            <div className="relative h-48 overflow-hidden bg-slate-100">
              <img
                src={gen.imageUrl}
                alt={gen.prompt}
                className="h-full w-full object-cover"
              />
              <div className="absolute inset-0 flex items-center justify-center bg-black/0 transition-colors hover:bg-black/40">
                {gen.imageUrl && (
                  <a href={gen.imageUrl} download className="opacity-0 hover:opacity-100">
                    <Button
                      size="sm"
                      variant="primary"
                      className="flex items-center gap-2"
                    >
                      <Download className="h-4 w-4" />
                      Download
                    </Button>
                  </a>
                )}
              </div>
            </div>
          )}
          <div className="p-3">
            <p className="truncate text-sm font-medium text-slate-900">
              {gen.prompt}
            </p>
            <div className="mt-2 flex items-center justify-between">
              <span className="text-xs text-slate-500">{gen.model?.displayName}</span>
              <span className="text-xs font-medium text-primary-600">{gen.creditsCost} credits</span>
            </div>
          </div>
        </Card>
      ))}
    </div>
  );
}
