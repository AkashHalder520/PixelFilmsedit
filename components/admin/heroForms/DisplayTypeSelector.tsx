'use client';

import { HeroDisplayType } from '@/models/Section';

interface DisplayTypeSelectorProps {
  value: HeroDisplayType;
  onChange: (type: HeroDisplayType) => void;
}

const DISPLAY_TYPES: { value: HeroDisplayType; label: string; icon: string }[] = [
  { value: 'image', label: 'Single Image', icon: '🖼️' },
  { value: 'video', label: 'Video URL', icon: '🎬' },
  { value: 'carousel', label: 'Carousel', icon: '🎠' },
];

export default function DisplayTypeSelector({ value, onChange }: DisplayTypeSelectorProps) {
  return (
    <div>
      <label className="block text-sm font-medium text-zinc-300 mb-3">Display Type</label>
      <div className="flex gap-3">
        {DISPLAY_TYPES.map((type) => (
          <button
            key={type.value}
            type="button"
            onClick={() => onChange(type.value)}
            className={`flex-1 flex items-center justify-center gap-2 px-4 py-3 rounded-lg border transition-all ${
              value === type.value
                ? 'bg-purple-600 border-purple-500 text-white'
                : 'bg-zinc-700/50 border-zinc-600 text-zinc-300 hover:border-zinc-500'
            }`}
          >
            <span>{type.icon}</span>
            <span>{type.label}</span>
          </button>
        ))}
      </div>
    </div>
  );
}
