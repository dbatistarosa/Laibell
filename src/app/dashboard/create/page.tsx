'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateImageSchema, type GenerateImageInput } from '@/lib/validators';
import { AI_MODELS } from '@/lib/utils';
import axios from 'axios';
import Image from 'next/image';
import { Sparkles, Loader2 } from 'lucide-react';

type Model = keyof typeof AI_MODELS;

export default function CreatePage() {
  const [loading, setLoading] = useState(false);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [generationId, setGenerationId] = useState<string | null>(null);

  const {
    register,
    handleSubmit,
    formState: { errors },
    watch,
  } = useForm<GenerateImageInput>({
    resolver: zodResolver(generateImageSchema),
    defaultValues: {
      modelKey: 'flux-pro-1.0',
      quality: 'high',
      width: 1024,
      height: 1024,
    },
  });

  const modelKey = watch('modelKey');
  const selectedModel = Object.values(AI_MODELS).find((m) => m.key === modelKey);

  const onSubmit = async (data: GenerateImageInput) => {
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
        {/* Form */}
        <div className="lg:col-span-1">
          <form onSubmit={handleSubmit(onSubmit)} className="card space-y-6">
            {/* Model Selection */}
            <div>
              <label className="block text-sm font-medium text-slate-900">Model</label>
              <select
                {...register('modelKey')}
                className="input-base mt-2 w-full"
              >
                {Object.entries(AI_MODELS).map(([key, model]) => (
                  <option key={key} value={model.key}>
                    {model.name} ({model.cost} credits)
                  </option>
                ))}
              </select>
              {selectedModel && (
                <p className="mt-2 text-sm text-slate-600">{selectedModel.description}</p>
              )}
            </div>

            {/* Prompt */}
            <div>
              <label className="block text-sm font-medium text-slate-900">Prompt</label>
              <textarea
                {...register('prompt')}
                placeholder="Describe what you want to create..."
                className="input-base mt-2 min-h-24 w-full resize-none"
              />
              {errors.prompt && (
                <p className="mt-1 text-sm text-red-600">{errors.prompt.message}</p>
              )}
            </div>

            {/* Size */}
            <div>
              <label className="block text-sm font-medium text-slate-900">Size</label>
              <select
                {...register('width', { valueAsNumber: true })}
                className="input-base mt-2 w-full"
              >
                <option value={512}>512 x 512</option>
                <option value={768}>768 x 768</option>
                <option value={1024}>1024 x 1024</option>
              </select>
            </div>

            {/* Quality */}
            <div>
              <label className="block text-sm font-medium text-slate-900">Quality</label>
              <select {...register('quality')} className="input-base mt-2 w-full">
                <option value="low">Low (Fast)</option>
                <option value="medium">Medium</option>
                <option value="high">High (Slow)</option>
              </select>
            </div>

            {/* Submit */}
            <button
              type="submit"
              disabled={loading}
              className="btn-primary w-full disabled:opacity-50"
            >
              {loading ? (
                <>
                  <Loader2 className="mr-2 h-5 w-5 animate-spin" />
                  Generating...
                </>
              ) : (
                <>
                  <Sparkles className="mr-2 h-5 w-5" />
                  Generate Image
                </>
              )}
            </button>

            {generationId && (
              <div className="rounded-lg bg-green-50 p-3 text-sm text-green-700">
                ✓ Generation ID: {generationId}
              </div>
            )}
          </form>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          <div className="card flex h-96 items-center justify-center bg-slate-100">
            {loading ? (
              <div className="text-center">
                <Loader2 className="mx-auto h-12 w-12 animate-spin text-primary-500" />
                <p className="mt-4 text-slate-600">Generating your image...</p>
              </div>
            ) : imageUrl ? (
              <div className="relative h-full w-full">
                <img
                  src={imageUrl}
                  alt="Generated"
                  className="h-full w-full object-contain"
                />
                <a
                  href={imageUrl}
                  download
                  className="absolute bottom-4 right-4 btn-primary"
                >
                  Download
                </a>
              </div>
            ) : (
              <div className="text-center">
                <Sparkles className="mx-auto h-12 w-12 text-slate-300" />
                <p className="mt-4 text-slate-600">Your image will appear here</p>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
