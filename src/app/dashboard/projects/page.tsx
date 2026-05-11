'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import Link from 'next/link';
import { Card, CardHeader, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Input, Label } from '@/components/ui/input';
import { Loader2, Plus, Folder, Trash2 } from 'lucide-react';

export default function ProjectsPage() {
  const [isCreating, setIsCreating] = useState(false);
  const [name, setName] = useState('');
  const queryClient = useQueryClient();

  const { data: projects, isLoading } = useQuery({
    queryKey: ['projects'],
    queryFn: async () => {
      const response = await axios.get('/api/projects');
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async (projectData: { name: string; description?: string }) => {
      const response = await axios.post('/api/projects', projectData);
      return response.data;
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['projects'] });
      setName('');
      setIsCreating(false);
    },
  });

  const handleCreate = async () => {
    if (!name.trim()) return;
    await createMutation.mutateAsync({ name, description: '' });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center">
        <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
      </div>
    );
  }

  return (
    <div className="p-8">
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className="text-3xl font-bold text-slate-900">Projects</h1>
          <p className="mt-2 text-slate-600">Organize your generations into projects</p>
        </div>
        {!isCreating && (
          <Button onClick={() => setIsCreating(true)} className="flex items-center gap-2">
            <Plus className="h-5 w-5" />
            New Project
          </Button>
        )}
      </div>

      {isCreating && (
        <Card className="mb-8">
          <CardContent className="space-y-4 pt-6">
            <div>
              <Label htmlFor="project-name">Project Name</Label>
              <Input
                id="project-name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="My awesome project"
                className="mt-2"
              />
            </div>
            <div className="flex gap-2">
              <Button
                onClick={handleCreate}
                disabled={!name.trim() || createMutation.isPending}
              >
                Create
              </Button>
              <Button variant="secondary" onClick={() => setIsCreating(false)}>
                Cancel
              </Button>
            </div>
          </CardContent>
        </Card>
      )}

      {projects && projects.length > 0 ? (
        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
          {projects.map((project: any) => (
            <Link key={project.id} href={`/dashboard/projects/${project.id}`}>
              <Card className="cursor-pointer transition-shadow hover:shadow-md h-full">
                <CardContent className="pt-6">
                  <div className="flex items-start gap-4">
                    <Folder className="h-10 w-10 text-primary-400 flex-shrink-0 mt-1" />
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{project.name}</h3>
                      <p className="mt-1 text-sm text-slate-600">
                        {project.items?.length || 0} items
                      </p>
                      <p className="mt-2 text-xs text-slate-500">
                        Created {new Date(project.createdAt).toLocaleDateString()}
                      </p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </Link>
          ))}
        </div>
      ) : (
        <div className="py-12 text-center">
          <Folder className="mx-auto h-12 w-12 text-slate-300" />
          <p className="mt-4 text-slate-600">No projects yet. Create your first one!</p>
        </div>
      )}
    </div>
  );
}
