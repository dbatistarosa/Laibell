'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateVideoSchema, type GenerateImageInput } from '@/lib/validators';
import axios from 'axios';
import { Button } from '@/components/ui/button';
import { Textarea, Select, Label } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

interface VideoGeneratorProps {
  onSuccess?: (videoId: string) => void;
}

export function VideoGenerator({ onSuccess }: VideoGeneratorProps) {
  const [loading, setLoading] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<any>({
    resolver: zodResolver(generateVideoSchema),
    defaultValues: {
      modelKey: 'kling-v1',
      quality: 'high',
      duration: 6,
    },
  });

  const onSubmit = async (data: any) => {
    setLoading(true);

    try {
      const response = await axios.post('/api/videos', data);
      onSuccess?.(response.data.id);
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to generate video');
    } finally {
      setLoading(false);
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardContent className="pt-6 space-y-6">
          <div>
            <Label htmlFor="model">Video Model</Label>
            <Select {...register('modelKey')} id="model" className="mt-2 w-full">
              <option value="kling-v1">Kling Video (6 credits)</option>
              <option value="seedance-2.0">Seedance 2.0 (90 credits)</option>
            </Select>
          </div>

          <div>
            <Label htmlFor="prompt">Video Description</Label>
            <Textarea
              {...register('prompt')}
              id="prompt"
              placeholder="Describe your video in detail. Include scene, movement, style, mood..."
              className="mt-2 min-h-24"
            />
            {errors.prompt && (
              <p className="mt-1 text-sm text-red-600">{errors.prompt.message as string}</p>
            )}
          </div>

          <div>
            <Label htmlFor="duration">Duration: {4}-{10} seconds</Label>
            <Select {...register('duration', { valueAsNumber: true })} id="duration" className="mt-2 w-full">
              {[4, 5, 6, 7, 8, 9, 10].map((sec) => (
                <option key={sec} value={sec}>
                  {sec} seconds
                </option>
              ))}
            </Select>
          </div>

          <div>
            <Label htmlFor="quality">Quality</Label>
            <Select {...register('quality')} id="quality" className="mt-2 w-full">
              <option value="low">Low Quality (Fast)</option>
              <option value="medium">Medium Quality</option>
              <option value="high">High Quality (Slow)</option>
            </Select>
          </div>

          <Button type="submit" disabled={loading} className="w-full flex items-center justify-center gap-2">
            {loading ? (
              <>
                <Loader2 className="h-5 w-5 animate-spin" />
                Generating...
              </>
            ) : (
              <>
                <Sparkles className="h-5 w-5" />
                Generate Video
              </>
            )}
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
