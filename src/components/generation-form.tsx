'use client';

import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { generateImageSchema, type GenerateImageInput } from '@/lib/validators';
import { AI_MODELS } from '@/lib/utils';
import { Button } from '@/components/ui/button';
import { Input, Textarea, Select, Label } from '@/components/ui/input';
import { Card, CardContent } from '@/components/ui/card';
import { Sparkles, Loader2 } from 'lucide-react';

interface GenerationFormProps {
  isLoading?: boolean;
  onSubmit: (data: GenerateImageInput) => Promise<void>;
}

export function GenerationForm({ isLoading = false, onSubmit }: GenerationFormProps) {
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
      guidanceScale: 7.5,
    },
  });

  const modelKey = watch('modelKey');
  const selectedModel = Object.values(AI_MODELS).find((m) => m.key === modelKey);

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-6">
      <Card>
        <CardContent className="pt-6">
          {/* Model Selection */}
          <div className="mb-6">
            <Label htmlFor="model">AI Model</Label>
            <Select {...register('modelKey')} id="model" className="mt-2 w-full">
              {Object.entries(AI_MODELS).map(([key, model]) => (
                <option key={key} value={model.key}>
                  {model.name} ({model.cost} credits)
                </option>
              ))}
            </Select>
            {selectedModel && <p className="mt-2 text-sm text-slate-600">{selectedModel.description}</p>}
          </div>

          {/* Prompt */}
          <div className="mb-6">
            <Label htmlFor="prompt">Prompt</Label>
            <Textarea
              {...register('prompt')}
              id="prompt"
              placeholder="Describe what you want to create in detail..."
              className="mt-2 min-h-24"
            />
            {errors.prompt && <p className="mt-1 text-sm text-red-600">{errors.prompt.message}</p>}
          </div>

          {/* Size */}
          <div className="mb-6 grid grid-cols-2 gap-4">
            <div>
              <Label htmlFor="width">Size</Label>
              <Select {...register('width', { valueAsNumber: true })} id="width" className="mt-2 w-full">
                <option value={512}>512 x 512</option>
                <option value={768}>768 x 768</option>
                <option value={1024}>1024 x 1024</option>
              </Select>
            </div>

            {/* Quality */}
            <div>
              <Label htmlFor="quality">Quality</Label>
              <Select {...register('quality')} id="quality" className="mt-2 w-full">
                <option value="low">Low (Fast)</option>
                <option value="medium">Medium</option>
                <option value="high">High (Slow)</option>
              </Select>
            </div>
          </div>

          {/* Submit */}
          <Button type="submit" disabled={isLoading} className="w-full" size="lg">
            {isLoading ? (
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
          </Button>
        </CardContent>
      </Card>
    </form>
  );
}
