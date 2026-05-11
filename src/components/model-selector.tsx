'use client';

import { Select, Label } from '@/components/ui/input';
import { AI_MODELS } from '@/lib/utils';
import { Zap, Clock } from 'lucide-react';

interface ModelSelectorProps {
  value: string;
  onChange: (value: string) => void;
}

export function ModelSelector({ value, onChange }: ModelSelectorProps) {
  const selectedModel = Object.values(AI_MODELS).find((m) => m.key === value);

  const groupedModels = {
    'Tier 1 - Fast (1 credit)': Object.values(AI_MODELS).filter((m) => m.tier === 'TIER1'),
    'Tier 2 - Quality (3 credits)': Object.values(AI_MODELS).filter((m) => m.tier === 'TIER2'),
    'Tier 3 - Video (6 credits)': Object.values(AI_MODELS).filter((m) => m.tier === 'TIER3'),
    'Tier 4 - Premium (90 credits)': Object.values(AI_MODELS).filter((m) => m.tier === 'TIER4'),
  };

  return (
    <div className="space-y-3">
      <div>
        <Label htmlFor="model">AI Model</Label>
        <Select
          id="model"
          value={value}
          onChange={(e) => onChange(e.target.value)}
          className="mt-2 w-full"
        >
          {Object.entries(groupedModels).map(([group, models]) => (
            <optgroup key={group} label={group}>
              {models.map((model) => (
                <option key={model.key} value={model.key}>
                  {model.name}
                </option>
              ))}
            </optgroup>
          ))}
        </Select>
      </div>

      {selectedModel && (
        <div className="rounded-lg border border-slate-200 bg-slate-50 p-3">
          <p className="font-medium text-slate-900">{selectedModel.name}</p>
          <p className="mt-1 text-sm text-slate-600">{selectedModel.description}</p>
          <div className="mt-3 flex gap-4">
            <div className="flex items-center gap-1 text-sm text-slate-700">
              <Zap className="h-4 w-4 text-yellow-500" />
              {selectedModel.cost} credits
            </div>
            <div className="flex items-center gap-1 text-sm text-slate-700">
              <Clock className="h-4 w-4 text-blue-500" />
              {selectedModel.speed}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
