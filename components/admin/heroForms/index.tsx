'use client';

import { useState, FormEvent } from 'react';
import { HeroContent, CarouselItem, SectionContent } from '@/models/Section';
import DisplayTypeSelector from './DisplayTypeSelector';
import ImageUpload from './ImageUpload';
import CarouselSlide from './CarouselSlide';

interface HeroFormProps {
  initialContent: HeroContent;
  onSubmit: (content: SectionContent) => void;
  loading: boolean;
}

export default function HeroForm({ initialContent, onSubmit, loading }: HeroFormProps) {
  const [content, setContent] = useState<HeroContent>({
    displayType: initialContent.displayType || 'image',
    page: initialContent.page || 'home',
    title: initialContent.title || '',
    subtitle: initialContent.subtitle || '',
    ctaText: initialContent.ctaText || '',
    ctaLink: initialContent.ctaLink || '',
    backgroundImage: initialContent.backgroundImage || '',
    videoUrl: initialContent.videoUrl || '',
    carouselData: initialContent.carouselData || [],
  });

  console.log(content,"formcontent");


  function handleSubmit(e: FormEvent) {
    e.preventDefault();
    onSubmit(content);
  }

  function updateField<K extends keyof HeroContent>(field: K, value: HeroContent[K]) {
    setContent({ ...content, [field]: value });
  }

  function addCarouselItem() {
    setContent({
      ...content,
      carouselData: [...(content.carouselData || []), { image: '', title: '', description: '' }],
    });
  }

  function updateCarouselItem(index: number, field: keyof CarouselItem, value: string) {
    const updated = [...(content.carouselData || [])];
    updated[index] = { ...updated[index], [field]: value };
    setContent({ ...content, carouselData: updated });
  }

  function removeCarouselItem(index: number) {
    const updated = (content.carouselData || []).filter((_, i) => i !== index);
    setContent({ ...content, carouselData: updated });
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-6 bg-zinc-800/50 p-6 rounded-xl border border-zinc-700">
      {/* Display Type */}
      <DisplayTypeSelector
        value={content.displayType}
        onChange={(type) => updateField('displayType', type)}
      />

      {/* Text Fields - For Image/Video modes */}
      {content.displayType !== 'carousel' && (
        <>
          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Title</label>
            <input
              type="text"
              value={content.title}
              onChange={(e) => updateField('title', e.target.value)}
              className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
              placeholder="Main headline"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-zinc-300 mb-2">Subtitle</label>
            <textarea
              value={content.subtitle}
              onChange={(e) => updateField('subtitle', e.target.value)}
              rows={2}
              className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500 resize-none"
              placeholder="Supporting text"
            />
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">CTA Text</label>
              <input
                type="text"
                value={content.ctaText}
                onChange={(e) => updateField('ctaText', e.target.value)}
                className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="Get Started"
              />
            </div>
            <div>
              <label className="block text-sm font-medium text-zinc-300 mb-2">CTA Link</label>
              <input
                type="text"
                value={content.ctaLink}
                onChange={(e) => updateField('ctaLink', e.target.value)}
                className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
                placeholder="/contact"
              />
            </div>
          </div>
        </>
      )}

      {/* Image Input */}
      {content.displayType === 'image' && (
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">Background Image</label>
          <ImageUpload
            value={content.backgroundImage || ''}
            onChange={(url) => updateField('backgroundImage', url)}
          />
        </div>
      )}

      {/* Video Input */}
      {content.displayType === 'video' && (
        <div>
          <label className="block text-sm font-medium text-zinc-300 mb-2">Video URL</label>
          <input
            type="url"
            value={content.videoUrl}
            onChange={(e) => updateField('videoUrl', e.target.value)}
            className="w-full px-4 py-3 bg-zinc-700/50 border border-zinc-600 rounded-lg text-white placeholder-zinc-400 focus:outline-none focus:ring-2 focus:ring-purple-500"
            placeholder="https://youtube.com/... or video file URL"
          />
          <p className="mt-2 text-xs text-zinc-500">Supports YouTube, Vimeo, or direct video URLs</p>
        </div>
      )}

      {/* Carousel */}
      {content.displayType === 'carousel' && (
        <div>
          <div className="flex items-center justify-between mb-3">
            <label className="block text-sm font-medium text-zinc-300">Carousel Slides</label>
            <button
              type="button"
              onClick={addCarouselItem}
              className="px-3 py-1.5 text-sm bg-purple-600 text-white rounded-lg hover:bg-purple-700 transition-colors"
            >
              + Add Slide
            </button>
          </div>

          {(content.carouselData || []).length === 0 && (
            <p className="text-zinc-500 text-sm py-6 text-center border border-dashed border-zinc-600 rounded-lg">
              No slides yet. Click &quot;Add Slide&quot; to start.
            </p>
          )}

          <div className="space-y-4">
            {(content.carouselData || []).map((item, index) => (
              <CarouselSlide
                key={index}
                item={item}
                index={index}
                onUpdate={(field, value) => updateCarouselItem(index, field, value)}
                onRemove={() => removeCarouselItem(index)}
              />
            ))}
          </div>
        </div>
      )}

      {/* Submit */}
      <button
        type="submit"
        disabled={loading}
        className="w-full py-3 px-4 bg-gradient-to-r from-purple-600 to-pink-600 text-white font-semibold rounded-lg hover:from-purple-700 hover:to-pink-700 disabled:opacity-50 disabled:cursor-not-allowed transition-all"
      >
        {loading ? 'Saving...' : 'Save Section'}
      </button>
    </form>
  );
}
