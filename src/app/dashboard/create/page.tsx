'use client';

import { useState } from 'react';
import axios from 'axios';
import { GenerationForm } from '@/components/generation-form';
import { Card, CardContent } from '@/components/ui/card';
import { Button } from '@/components/ui/button';
import { Sparkles, Loader2 } from 'lucide-react';
import { GenerateImageInput } from '@/lib/validators';

export default function CreatePage() {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [generationId, setGenerationId] = useState<string | null>(null);

  const handleSubmit = async (data: GenerateImageInput) => {
    setLoading(true);
    setImageUrl(null);

    try {
      const response = await axios.post('/api/generations', data);
      setGenerationId(response.data.id);
      setImageUrl(response.data.imageUrl);
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to generate image');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Create New</h1>
        <p className="mt-2 text-slate-600">Generate stunning images with AI</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        <div className="lg:col-span-1">
          <GenerationForm isLoading={loading} onSubmit={handleSubmit} />
        </div>

        <div className="lg:col-span-2">
          <Card className="flex h-96 items-center justify-center bg-slate-100">
            {loading ? (
              <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary-500" />
                <p className="mt-4 text-slate-600">Generating your image...</p>
              </div>
            ) : imageUrl ? (
              <CardContent className="relative h-full w-full">
                <img
                  src={imageUrl}
                  alt="Generated"
                  className="h-full w-full object-contain"
                />
                <a
                  href={imageUrl}
                  download
                  className="absolute bottom-4 right-4"
                >
                  <Button size="md">Download</Button>
                </a>
              </CardContent>
            ) : (
              <div className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-slate-300" />
                <p className="mt-4 text-slate-600">Your image will appear here</p>
              </div>
            )}
          </Card>
        </div>
      </div>
    </div>
  );
}
