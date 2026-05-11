'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateImageSchema, type GenerateImageInput } from '@/lib/validators';
import axios from 'axios';
import { ModelSelector } from '@/components/model-selector';
import { BatchSelector } from '@/components/batch-selector';
import { CanvasEditor } from '@/components/canvas-editor';
import { Button } from '@/components/ui/button';
import { Textarea, Label, Select } from '@/components/ui/input';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

export default function EditorPage() {
  const [loading, setLoading] = useState(false);
  const [images, setImages] = useState<string[]>([]);
  const [batchCount, setBatchCount] = useState(1);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
    setValue,
  } = useForm<GenerateImageInput>({
    resolver: zodResolver(generateImageSchema),
    defaultValues: {
      modelKey: 'flux-pro-1.0',
      quality: 'high',
      width: 1024,
      height: 1024,
      guidanceScale: 7.5,
    },
  });

  const onSubmit = async (data: GenerateImageInput) => {
    setLoading(true);
    setImages([]);

    try {
      if (batchCount > 1) {
        const response = await axios.post('/api/generations/batch', {
          ...data,
          count: batchCount,
        });
        // For demo purposes, we'll show empty state
        setImages(Array(batchCount).fill(''));
      } else {
        const response = await axios.post('/api/generations', data);
        setImages([response.data.id]);
      }
    } catch (error: any) {
      alert(error.response?.data?.error || 'Failed to generate images');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-8">
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-slate-900">Advanced Editor</h1>
        <p className="mt-2 text-slate-600">Professional image generation with full control</p>
      </div>

      <div className="grid grid-cols-1 gap-8 lg:grid-cols-3">
        {/* Controls */}
        <div className="lg:col-span-1 space-y-6">
          <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
            <Card>
              <CardContent className="pt-6 space-y-6">
                <ModelSelector
                  value={watch('modelKey')}
                  onChange={(value) => setValue('modelKey', value as any)}
                />

                <div>
                  <Label htmlFor="prompt">Prompt</Label>
                  <Textarea
                    {...register('prompt')}
                    id="prompt"
                    placeholder="Detailed description of what you want to create..."
                    className="mt-2 min-h-24"
                  />
                  {errors.prompt && (
                    <p className="mt-1 text-sm text-red-600">{errors.prompt.message}</p>
                  )}
                </div>

                <BatchSelector value={batchCount} onChange={setBatchCount} maxCount={10} />

                <div>
                  <Label htmlFor="width">Size</Label>
                  <Select
                    {...register('width', { valueAsNumber: true })}
                    id="width"
                    className="mt-2 w-full"
                  >
                    <option value={512}>512 x 512</option>
                    <option value={768}>768 x 768</option>
                    <option value={1024}>1024 x 1024</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="quality">Quality</Label>
                  <Select
                    {...register('quality')}
                    id="quality"
                    className="mt-2 w-full"
                  >
                    <option value="low">Low (Fast)</option>
                    <option value="medium">Medium</option>
                    <option value="high">High (Slow)</option>
                  </Select>
                </div>

                <div>
                  <Label htmlFor="guidance">Guidance Scale: {watch('guidanceScale')}</Label>
                  <input
                    {...register('guidanceScale', { valueAsNumber: true })}
                    id="guidance"
                    type="range"
                    min="1"
                    max="20"
                    step="0.5"
                    className="mt-2 w-full"
                  />
                </div>

                <Button
                  type="submit"
                  disabled={loading}
                  className="w-full flex items-center justify-center gap-2"
                >
                  {loading ? (
                    <>
                      <Loader2 className="h-5 w-5 animate-spin" />
                      Generating...
                    </>
                  ) : (
                    <>
                      <Sparkles className="h-5 w-5" />
                      Generate {batchCount > 1 ? `${batchCount} Images` : 'Image'}
                    </>
                  )}
                </Button>
              </CardContent>
            </Card>
          </form>
        </div>

        {/* Canvas */}
        <div className="lg:col-span-2">
          {images.length > 0 ? (
            <div className="space-y-4">
              {images.map((img, idx) => (
                <div key={idx}>
                  <p className="mb-2 text-sm font-medium text-slate-700">Image {idx + 1}</p>
                  <CanvasEditor imageUrl={img} />
                </div>
              ))}
            </div>
          ) : (
            <Card className="flex h-96 items-center justify-center bg-slate-50">
              <div className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-slate-300" />
                <p className="mt-4 text-slate-600">Your images will appear here</p>
              </div>
            </Card>
          )}
        </div>
      </div>
    </div>
  );
}
