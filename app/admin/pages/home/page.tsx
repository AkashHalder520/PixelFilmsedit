'use client';

import { useState } from 'react';
import HeroForm from '@/components/admin/heroForms';
import { HeroContent, SectionContent } from '@/models/Section';

// Section types for home page
const HOME_SECTIONS = [
  { id: 'hero', label: 'Hero Section', icon: '🎬', description: 'Main banner with image/video/carousel' },
  { id: 'welcome', label: 'Welcome Section', icon: '👋', description: 'Main banner with welcome text/text carousel' },
  { id: 'services', label: 'Services', icon: '⚙️', description: 'Showcase your services (Coming soon)' },
  { id: 'portfolio', label: 'Portfolio', icon: '🎥', description: 'Display your work (Coming soon)' },
  { id: 'testimonials', label: 'Testimonials', icon: '💬', description: 'Client reviews (Coming soon)' },
  { id: 'cta', label: 'Call to Action', icon: '📢', description: 'CTA banner (Coming soon)' },
];

// Default hero content
const defaultHeroContent: HeroContent = {
  displayType: 'image',
  page: 'home',
  title: '',
  subtitle: '',
  ctaText: '',
  ctaLink: '',
  backgroundImage: '',
  videoUrl: '',
  carouselData: [],
};
const defaultWelcomeContent: HeroContent = {
  displayType: 'image',
  page: 'home',
  title: '',
  subtitle: '',
  ctaText: '',
  ctaLink: '',
  backgroundImage: '',
  videoUrl: '',
  carouselData: [],
};

export default function HomePageAdmin() {
  const [activeSection, setActiveSection] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error'; text: string } | null>(null);
  const [heroContent, setHeroContent] = useState<HeroContent>(defaultHeroContent);
  const [heroLoaded, setHeroLoaded] = useState(false);

  // Load hero section data when selected
  async function loadHeroSection() {
    if (heroLoaded) return;
    try {
      const res = await fetch('/api/pages/home/hero');
      if (res.ok) {
        const data = await res.json();
        if (data.content) {
          console.log(data.content);
          setHeroContent(data.content);
        }
      }
    } catch (error) {
      console.error('Failed to load hero section:', error);
    } finally {
      setHeroLoaded(true);
    }
  }

  function handleSectionClick(sectionId: string) {
    if (sectionId === 'hero') {
      setActiveSection('hero');
      loadHeroSection();
    }
    // Other sections are coming soon
  }

  async function handleHeroSubmit(content: SectionContent) {
    setLoading(true);
    setMessage(null);
    
    try {
      const res = await fetch('/api/pages/home/hero', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ content }),
      });
      
      if (res.ok) {
        setMessage({ type: 'success', text: 'Hero section saved successfully!' });
        setHeroContent(content as HeroContent);
      } else {
        setMessage({ type: 'error', text: 'Failed to save hero section' });
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'An error occurred' });
    } finally {
      setLoading(false);
    }
  }

  return (
    <div>
      <div className="mb-8">
        <h1 className="text-3xl font-bold text-white">Home Page</h1>
        <p className="text-zinc-400 mt-1">Manage the homepage sections</p>
      </div>

      {message && (
        <div className={`mb-6 p-4 rounded-lg ${
          message.type === 'success' 
            ? 'bg-green-500/20 border border-green-500/50 text-green-400' 
            : 'bg-red-500/20 border border-red-500/50 text-red-400'
        }`}>
          {message.text}
        </div>
      )}

      {/* Section Cards */}
      {!activeSection && (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {HOME_SECTIONS.map((section) => (
            <button
              key={section.id}
              onClick={() => handleSectionClick(section.id)}
              disabled={section.id !== 'hero'}
              className={`p-6 rounded-xl border text-left transition-all ${
                section.id === 'hero'
                  ? 'bg-zinc-800/50 border-zinc-700 hover:border-purple-500 hover:bg-zinc-800 cursor-pointer'
                  : 'bg-zinc-800/30 border-zinc-700/50 opacity-60 cursor-not-allowed'
              }`}
            >
              <div className="text-3xl mb-3">{section.icon}</div>
              <h3 className="text-lg font-semibold text-white mb-1">{section.label}</h3>
              <p className="text-sm text-zinc-400">{section.description}</p>
            </button>
          ))}
        </div>
      )}

      {/* Hero Section Editor */}
      {activeSection === 'hero' && (
        <div>
          <button
            onClick={() => setActiveSection(null)}
            className="flex items-center gap-2 text-zinc-400 hover:text-white mb-6 transition-colors"
          >
            ← Back to sections
          </button>
          
          <h2 className="text-xl font-semibold text-white mb-4">Hero Section</h2>
          
          {!heroLoaded ? (
            <div className="text-zinc-400 py-10 text-center">Loading...</div>
          ) : (
            <HeroForm 
              initialContent={heroContent}
              onSubmit={handleHeroSubmit}
              loading={loading}
            />
          )}
        </div>
      )}
    </div>
  );
}
