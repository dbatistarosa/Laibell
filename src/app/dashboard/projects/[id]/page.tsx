'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { useRouter } from 'next/navigation';
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Trash2, Download } from 'lucide-react';
import { Card, CardContent } from '@/components/ui/card';

export default function ProjectDetailPage({ params }: { params: { id: string } }) {
  const router = useRouter();
  const queryClient = useQueryClient();
  const [showAddModal, setShowAddModal] = useState(false);

  const { data: project, isLoading } = useQuery({
    queryKey: ['projects', params.id],
    queryFn: async () => {
      const response = await axios.get(`/api/projects/${params.id}`);
      return response.data;
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async () => {
      await axios.delete(`/api/projects/${params.id}`);
    },
    onSuccess: () => {
      router.push('/dashboard/projects');
    },
  });

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  if (!project) {
    return (
      <div className="p-8">
        <p className="text-slate-600">Project not found</p>
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">{project.name}</h1>
          {project.description && (
            <p className="mt-2 text-slate-600">{project.description}</p>
          )}
        </div>
        <div className="flex gap-2">
          <Button
            onClick={() => setShowAddModal(true)}
            className="flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            Add Item
          </Button>
          <Button
            variant="secondary"
            onClick={() => deleteMutation.mutate()}
            className="flex items-center gap-2"
          >
            <Trash2 className="h-5 w-5" />
            Delete
          </Button>
        </div>
      </div>

      {/* Items */}
      {project.items && project.items.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {project.items.map((item: any, idx: number) => (
            <Card key={item.id} className="overflow-hidden">
              {item.generation?.imageUrl && (
                <img
                  src={item.generation.imageUrl}
                  alt="Generation"
                  className="h-40 w-full object-cover"
                />
              )}
              <CardContent className="pt-4">
                <p className="text-sm font-medium text-slate-900">
                  {item.generation?.prompt || item.generation?.prompt || 'Untitled'}
                </p>
                <div className="mt-2 flex gap-2">
                  {item.generation?.imageUrl && (
                    <a href={item.generation.imageUrl} download>
                      <Button size="sm" variant="secondary" className="flex items-center gap-1">
                        <Download className="h-4 w-4" />
                        Download
                      </Button>
                    </a>
                  )}
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <p className="text-slate-600">No items in this project yet</p>
        </div>
      )}
    </div>
  );
}
