'use client';

import { useState } from 'react';
import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import axios from 'axios';
import { AvatarTrainer } from '@/components/avatar-trainer';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Loader2, Plus, Trash2, CheckCircle, Clock, AlertCircle } from 'lucide-react';

export default function AvatarsPage() {
  const [showTrainer, setShowTrainer] = useState(false);
  const [selectedAvatar, setSelectedAvatar] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const { data: avatars, isLoading } = useQuery({
    queryKey: ['avatars'],
    queryFn: async () => {
      const response = await axios.get('/api/avatars');
      return response.data;
    },
  });

  const createMutation = useMutation({
    mutationFn: async () => {
      const response = await axios.post('/api/avatars', {
        displayName: `My Avatar ${Date.now()}`,
      });
      return response.data;
    },
    onSuccess: (data) => {
      setSelectedAvatar(data.id);
      setShowTrainer(true);
      queryClient.invalidateQueries({ queryKey: ['avatars'] });
    },
  });

  const deleteMutation = useMutation({
    mutationFn: async (id: string) => {
      await axios.delete(`/api/avatars/${id}`);
    },
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ['avatars'] });
    },
  });

  const getStatusIcon = (status: string) => {
    switch (status) {
      case 'READY':
        return <CheckCircle className="h-5 w-5 text-green-500" />;
      case 'TRAINING':
        return <Clock className="h-5 w-5 text-blue-500" />;
      case 'ERROR':
        return <AlertCircle className="h-5 w-5 text-red-500" />;
      default:
        return null;
    }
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
          <h1 className="text-3xl font-bold text-slate-900">Digital Avatars</h1>
          <p className="mt-2 text-slate-600">Train custom avatars from your photos</p>
        </div>
        {!showTrainer && (
          <Button
            onClick={() => createMutation.mutate()}
            className="flex items-center gap-2"
          >
            <Plus className="h-5 w-5" />
            New Avatar
          </Button>
        )}
      </div>

      {showTrainer && selectedAvatar && (
        <div className="mb-8 grid grid-cols-1 gap-8 lg:grid-cols-2">
          <AvatarTrainer
            avatarId={selectedAvatar}
            onSuccess={() => {
              setShowTrainer(false);
              setSelectedAvatar(null);
              queryClient.invalidateQueries({ queryKey: ['avatars'] });
            }}
          />
          <Card>
            <CardHeader>
              <h3 className="font-semibold text-slate-900">Tips for Best Results</h3>
            </CardHeader>
            <CardContent className="space-y-3 text-sm text-slate-600">
              <p>✓ Use clear, well-lit photos of your face</p>
              <p>✓ Include various angles (front, side, 3/4)</p>
              <p>✓ Show different expressions if possible</p>
              <p>✓ Avoid sunglasses or excessive makeup</p>
              <p>✓ Use consistent clothing/background</p>
              <p>✓ Minimum 5 photos, maximum 20</p>
            </CardContent>
          </Card>
        </div>
      )}

      {/* Avatars Grid */}
      {avatars && avatars.length > 0 && (
        <div>
          <h2 className="mb-4 text-xl font-bold text-slate-900">Your Avatars</h2>
          <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
            {avatars.map((avatar: any) => (
              <Card key={avatar.id} className="relative">
                <CardContent className="pt-6">
                  <div className="flex items-start justify-between">
                    <div className="flex-1">
                      <h3 className="font-semibold text-slate-900">{avatar.displayName}</h3>
                      <div className="mt-2 flex items-center gap-2">
                        {getStatusIcon(avatar.status)}
                        <span className="text-xs text-slate-600 capitalize">{avatar.status}</span>
                      </div>
                      {avatar.photoCount > 0 && (
                        <p className="mt-2 text-xs text-slate-600">
                          {avatar.photoCount} photos
                        </p>
                      )}
                    </div>
                    <Button
                      variant="secondary"
                      size="sm"
                      onClick={() => deleteMutation.mutate(avatar.id)}
                      className="flex items-center gap-1"
                    >
                      <Trash2 className="h-4 w-4" />
                    </Button>
                  </div>
                </CardContent>
              </Card>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
