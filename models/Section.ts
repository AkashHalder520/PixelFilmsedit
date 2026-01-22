import mongoose, { Schema, Document, Model } from 'mongoose';

// Hero display types
export type HeroDisplayType = 'image' | 'video' | 'carousel';

// Welcome display types
export type WelcomeDisplayType = 'text' | 'textCarousel';

// Page types enum
export type PageType = 'home' | 'services' | 'portfolio' | 'careers' | 'about';

// Section types enum
export type SectionType = 'hero' | 'services' | 'portfolio' | 'testimonials' | 'cta';

// Carousel item interface
export interface CarouselItem {
  image: string;
  title: string;
  description: string;
}
export interface WelcomeCarouselItem {
  title: string;
  description: string;
}

// Content interfaces for each section type
export interface HeroContent {
  displayType: HeroDisplayType;
  page: PageType;
  // Foreground text (common to image/video types)
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  // For single image
  backgroundImage?: string;
  // For video
  videoUrl?: string;
  // For carousel
  carouselData?: CarouselItem[];
}

export interface WelcomeContent {
  displayType: WelcomeDisplayType;
  page: PageType;
  title: string;
  subtitle: string;
  ctaText: string;
  ctaLink: string;
  carouselData?: WelcomeCarouselItem[];
}

export interface ServiceItem {
  icon: string;
  title: string;
  description: string;
}

export interface ServicesContent {
  heading: string;
  subheading: string;
  services: ServiceItem[];
}

export interface PortfolioItem {
  title: string;
  image: string;
  videoUrl: string;
  category: string;
}

export interface PortfolioContent {
  heading: string;
  subheading: string;
  items: PortfolioItem[];
}

export interface TestimonialItem {
  name: string;
  role: string;
  quote: string;
  avatar: string;
}

export interface TestimonialsContent {
  heading: string;
  subheading: string;
  items: TestimonialItem[];
}

export interface CTAContent {
  heading: string;
  subtext: string;
  buttonText: string;
  buttonLink: string;
  backgroundImage?: string;
}

export type SectionContent = 
  | HeroContent 
  | ServicesContent 
  | PortfolioContent 
  | TestimonialsContent 
  | CTAContent;

export interface ISection extends Document {
  page: PageType;
  type: SectionType;
  order: number;
  enabled: boolean;
  content: SectionContent;
  createdAt: Date;
  updatedAt: Date;
}

const SectionSchema = new Schema<ISection>(
  {
    page: {
      type: String,
      enum: ['home', 'services', 'portfolio', 'careers', 'about'],
      required: true,
    },
    type: {
      type: String,
      enum: ['hero', 'welcome','services', 'portfolio', 'testimonials', 'cta'],
      required: true,
    },
    order: {
      type: Number,
      required: true,
      default: 0,
    },
    enabled: {
      type: Boolean,
      default: true,
    },
    content: {
      type: Schema.Types.Mixed,
      required: true,
    },
  },
  {
    timestamps: true,
  }
);

// Index for page + ordering
SectionSchema.index({ page: 1, order: 1 });

const Section: Model<ISection> = mongoose.models.Section || mongoose.model<ISection>('Section', SectionSchema);

export default Section;
