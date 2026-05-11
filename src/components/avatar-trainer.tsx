'use client';

import { useState, useRef } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader } from '@/components/ui/card';
import { Label } from '@/components/ui/input';
import { Upload, Loader2, Check, AlertCircle } from 'lucide-react';

interface AvatarTrainerProps {
  avatarId: string;
  onSuccess?: () => void;
}

export function AvatarTrainer({ avatarId, onSuccess }: AvatarTrainerProps) {
  const [files, setFiles] = useState<File[]>([]);
  const [uploading, setUploading] = useState(false);
  const [status, setStatus] = useState<'idle' | 'uploading' | 'training' | 'done' | 'error'>(
    'idle'
  );
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    const selectedFiles = Array.from(e.target.files || []);
    setFiles(selectedFiles);
  };

  const handleUpload = async () => {
    if (files.length === 0) {
      alert('Please select at least 5 photos');
      return;
    }

    setUploading(true);
    setStatus('uploading');

    try {
      const formData = new FormData();
      files.forEach((file) => {
        formData.append('photos', file);
      });

      const response = await fetch(`/api/avatars/${avatarId}/upload`, {
        method: 'POST',
        body: formData,
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(error.error);
      }

      setStatus('training');

      // Simulate polling for training completion
      setTimeout(() => {
        setStatus('done');
        onSuccess?.();
      }, 3000);
    } catch (error: any) {
      setStatus('error');
      alert(error.message || 'Upload failed');
    } finally {
      setUploading(false);
    }
  };

  return (
    <Card>
      <CardHeader>
        <h3 className="font-semibold text-slate-900">Train Your Avatar</h3>
        <p className="mt-1 text-sm text-slate-600">Upload 5-20 clear photos of yourself</p>
      </CardHeader>
      <CardContent className="space-y-4">
        <div className="rounded-lg border-2 border-dashed border-slate-300 p-8 text-center">
          <Upload className="mx-auto h-8 w-8 text-slate-400" />
          <p className="mt-2 text-sm text-slate-600">
            {files.length > 0 ? `${files.length} photos selected` : 'Click to select photos'}
          </p>
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileChange}
            className="hidden"
          />
          <Button
            variant="secondary"
            onClick={() => fileInputRef.current?.click()}
            className="mt-4"
          >
            Choose Photos
          </Button>
        </div>

        {files.length > 0 && (
          <div className="grid grid-cols-4 gap-2">
            {files.map((file, idx) => (
              <div key={idx} className="aspect-square overflow-hidden rounded-lg bg-slate-100">
                <img
                  src={URL.createObjectURL(file)}
                  alt={`Preview ${idx}`}
                  className="h-full w-full object-cover"
                />
              </div>
            ))}
          </div>
        )}

        <div className="rounded-lg border border-blue-200 bg-blue-50 p-3 text-sm text-blue-800">
          📸 Best results with clear face photos, different angles, various lighting
        </div>

        <Button
          onClick={handleUpload}
          disabled={uploading || files.length === 0}
          className="w-full flex items-center justify-center gap-2"
        >
          {status === 'uploading' || status === 'training' ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              {status === 'uploading' ? 'Uploading...' : 'Training avatar...'}
            </>
          ) : status === 'done' ? (
            <>
              <Check className="h-4 w-4" />
              Avatar Ready!
            </>
          ) : status === 'error' ? (
            <>
              <AlertCircle className="h-4 w-4" />
              Try Again
            </>
          ) : (
            'Start Training'
          )}
        </Button>

        {status === 'training' && (
          <div className="text-center text-sm text-slate-600">
            This usually takes 2-4 hours. We'll notify you when it's ready.
          </div>
        )}
      </CardContent>
    </Card>
  );
}
