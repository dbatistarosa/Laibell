'use client';

import { Label } from '@/components/ui/input';

interface BatchSelectorProps {
  value: number;
  onChange: (value: number) => void;
  maxCount?: number;
}

export function BatchSelector({ value, onChange, maxCount = 10 }: BatchSelectorProps) {
  return (
    <div className="space-y-2">
      <Label htmlFor="batch-count">Generate Multiple ({value})</Label>
      <div className="flex items-center gap-4">
        <input
          id="batch-count"
          type="range"
          min="1"
          max={maxCount}
          value={value}
          onChange={(e) => onChange(parseInt(e.target.value))}
          className="flex-1"
        />
        <div className="flex gap-1">
          {Array.from({ length: maxCount }).map((_, i) => (
            <button
              key={i + 1}
              onClick={() => onChange(i + 1)}
              className={`h-8 w-8 rounded border text-xs font-medium transition-colors ${
                value === i + 1
                  ? 'border-primary-500 bg-primary-100 text-primary-700'
                  : 'border-slate-300 text-slate-600 hover:border-slate-400'
              }`}
            >
              {i + 1}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
