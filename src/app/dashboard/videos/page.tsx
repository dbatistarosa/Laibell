'use client';

import { useState } from 'react';
import { useQuery } from '@tanstack/react-query';
import axios from 'axios';
import { VideoGenerator } from '@/components/video-generator';
import { Card, CardContent } from '@/components/ui/card';
import { Loader2, Play } from 'lucide-react';

export default function VideosPage() {
  const [generationId, setGenerationId] = useState<string | null>(null);

  const { data: videos, isLoading } = useQuery({
    queryKey: ['videos', 'list'],
    queryFn: async () => {
      const response = await axios.get('/api/videos/list');
      return response.data;
    },
  });

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Generate Videos</h1>
        <p className="mt-2 text-slate-600">Create cinematic videos with AI</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Generator */}
        <div className="lg:col-span-1">
          <VideoGenerator onSuccess={(id) => setGenerationId(id)} />
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          <Card className="flex h-96 items-center justify-center bg-slate-100">
            {generationId ? (
              <div className="text-center">
                <p className="text-slate-600">Video generation started!</p>
                <p className="mt-2 text-sm text-slate-500">ID: {generationId}</p>
              </div>
            ) : (
              <div className="text-center">
                <Play className="mx-auto h-12 w-12 text-slate-300" />
                <p className="mt-4 text-slate-600">Your video will appear here</p>
              </div>
            )}
          </Card>
        </div>
      </div>

      {/* Recent Videos */}
      {videos && videos.length > 0 && (
        <div className="mt-8">
          <h2 className="mb-4 text-xl font-bold text-slate-900">Recent Videos</h2>
          {isLoading ? (
            <div className="flex justify-center">
              <Loader2 className="h-8 w-8 animate-spin text-primary-500" />
            </div>
          ) : (
            <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-3">
              {videos.map((video: any) => (
                <Card key={video.id} className="overflow-hidden">
                  <CardContent className="pt-6">
                    <p className="line-clamp-2 text-sm font-medium text-slate-900">
                      {video.prompt}
                    </p>
                    <div className="mt-2 flex items-center justify-between text-xs text-slate-600">
                      <span>{video.modelKey}</span>
                      <span className="font-medium">{video.creditsCost} credits</span>
                    </div>
                    <div className="mt-2">
                      <span
                        className={`inline-block rounded px-2 py-1 text-xs font-medium ${
                          video.status === 'COMPLETED'
                            ? 'bg-green-100 text-green-800'
                            : video.status === 'FAILED'
                              ? 'bg-red-100 text-red-800'
                              : 'bg-blue-100 text-blue-800'
                        }`}
                      >
                        {video.status}
                      </span>
                    </div>
                  </CardContent>
                </Card>
              ))}
            </div>
          )}
        </div>
      )}
    </div>
  );
}
