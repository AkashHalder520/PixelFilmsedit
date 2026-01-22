'use client';

import { CarouselItem } from '@/models/Section';
import ImageUpload from './ImageUpload';

interface CarouselSlideProps {
  item: CarouselItem;
  index: number;
  onUpdate: (field: keyof CarouselItem, value: string) => void;
  onRemove: () => void;
}

export default function CarouselSlide({ item, index, onUpdate, onRemove }: CarouselSlideProps) {
  return (
    <div className="p-4 bg-zinc-700/30 rounded-lg border border-zinc-600">
      <div className="flex items-center justify-between mb-3">
        <span className="text-sm font-medium text-zinc-400">Slide {index + 1}</span>
        <button
          type="button"
          onClick={onRemove}
          className="text-red-400 hover:text-red-300 text-sm"
        >
          Remove
        </button>
      </div>
      
      <div className="space-y-3">
        <ImageUpload
          value={item.image}
          onChange={(url) => onUpdate('image', url)}
          placeholder="Image URL"
        />
        
        <input
          type="text"
          value={item.title}
          onChange={(e) => onUpdate('title', e.target.value)}
          className="w-full px-3 py-2 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm"
          placeholder="Slide title"
        />
        
        <textarea
          value={item.description}
          onChange={(e) => onUpdate('description', e.target.value)}
          rows={2}
          className="w-full px-3 py-2 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 text-sm resize-none"
          placeholder="Slide description"
        />
        
        {item.image && (
          <div className="rounded-lg overflow-hidden border border-zinc-600">
            <img src={item.image} alt={`Slide ${index + 1}`} className="w-full h-24 object-cover" />
          </div>
        )}
      </div>
    </div>
  );
}
