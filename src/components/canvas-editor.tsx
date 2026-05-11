'use client';

import { useRef, useState } from 'react';
import { Stage, Layer, Image as KonvaImage } from 'react-konva';
import Konva from 'konva';
import { Button } from '@/components/ui/button';
import { Download, RotateCcw } from 'lucide-react';

interface CanvasEditorProps {
  imageUrl?: string;
  onImageUpdate?: (dataUrl: string) => void;
}

export function CanvasEditor({ imageUrl, onImageUpdate }: CanvasEditorProps) {
  const stageRef = useRef<Konva.Stage>(null);
  const imageRef = useRef<Konva.Image>(null);
  const [image, setImage] = useState<HTMLImageElement | null>(null);
  const [rotation, setRotation] = useState(0);
  const [scale, setScale] = useState(1);

  const handleImageLoad = (url: string) => {
    const img = new window.Image();
    img.onload = () => setImage(img);
    img.crossOrigin = 'anonymous';
    img.src = url;
  };

  const handleDownload = () => {
    if (stageRef.current) {
      const dataUrl = stageRef.current.toDataURL();
      const link = document.createElement('a');
      link.href = dataUrl;
      link.download = 'edited-image.png';
      link.click();
      onImageUpdate?.(dataUrl);
    }
  };

  const handleReset = () => {
    setRotation(0);
    setScale(1);
    if (imageRef.current) {
      imageRef.current.rotation(0);
      imageRef.current.scale({ x: 1, y: 1 });
    }
  };

  if (!imageUrl) {
    return (
      <div className="flex h-96 items-center justify-center rounded-lg border-2 border-dashed border-slate-300 bg-slate-50">
        <p className="text-slate-500">No image to edit yet</p>
      </div>
    );
  }

  if (!image) {
    handleImageLoad(imageUrl);
    return (
      <div className="flex h-96 items-center justify-center">
        <p className="text-slate-500">Loading...</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="rounded-lg border border-slate-200 bg-slate-50 p-4">
        <Stage
          ref={stageRef}
          width={800}
          height={600}
          style={{ border: '1px solid #e2e8f0', borderRadius: '0.5rem' }}
        >
          <Layer>
            {image && (
              <KonvaImage
                ref={imageRef}
                image={image}
                x={400}
                y={300}
                offsetX={image.width / 2}
                offsetY={image.height / 2}
                rotation={rotation}
                scaleX={scale}
                scaleY={scale}
                draggable
              />
            )}
          </Layer>
        </Stage>
      </div>

      {/* Controls */}
      <div className="space-y-4 rounded-lg border border-slate-200 bg-white p-4">
        <div>
          <label className="text-sm font-medium text-slate-900">
            Rotation: {rotation}°
          </label>
          <input
            type="range"
            min="-180"
            max="180"
            value={rotation}
            onChange={(e) => {
              const newRotation = parseInt(e.target.value);
              setRotation(newRotation);
              if (imageRef.current) imageRef.current.rotation(newRotation);
            }}
            className="mt-2 w-full"
          />
        </div>

        <div>
          <label className="text-sm font-medium text-slate-900">
            Scale: {(scale * 100).toFixed(0)}%
          </label>
          <input
            type="range"
            min="0.5"
            max="2"
            step="0.1"
            value={scale}
            onChange={(e) => {
              const newScale = parseFloat(e.target.value);
              setScale(newScale);
              if (imageRef.current) {
                imageRef.current.scale({ x: newScale, y: newScale });
              }
            }}
            className="mt-2 w-full"
          />
        </div>

        <div className="flex gap-2">
          <Button
            variant="secondary"
            onClick={handleReset}
            className="flex items-center gap-2"
          >
            <RotateCcw className="h-4 w-4" />
            Reset
          </Button>
          <Button
            onClick={handleDownload}
            className="flex-1 flex items-center justify-center gap-2"
          >
            <Download className="h-4 w-4" />
            Download
          </Button>
        </div>
      </div>
    </div>
  );
}
