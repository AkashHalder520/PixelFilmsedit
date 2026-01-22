import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Section, { HeroContent } from '@/models/Section';

// GET - Fetch hero section for home page
export async function GET() {
  try {
    await dbConnect();
    
    const heroSection = await Section.findOne({ page: 'home', type: 'hero' }).lean();
    
    if (heroSection) {
      return NextResponse.json({ 
        content: heroSection.content,
        id: heroSection._id 
      });
    }
    
    return NextResponse.json({ content: null });
  } catch (error) {
    console.error('Error fetching hero section:', error);
    return NextResponse.json({ error: 'Failed to fetch hero section' }, { status: 500 });
  }
}

// POST - Save hero section for home page
export async function POST(request: Request) {
  try {
    await dbConnect();
    
    const { content } = await request.json() as { content: HeroContent };
    
    // Find existing hero section (with or without page field)
    let heroSection = await Section.findOne({ page: 'home', type: 'hero' });
    
    if (heroSection) {
      heroSection.page = 'home'; // Ensure page field is set
      heroSection.content = content;
      await heroSection.save();
    } else {
      heroSection = await Section.create({
        page: 'home',
        type: 'hero',
        order: 0,
        enabled: true,
        content,
      });
    }
    
    return NextResponse.json({ 
      success: true, 
      id: heroSection._id,
      content: heroSection.content 
    });
  } catch (error) {
    console.error('Error saving hero section:', error);
    return NextResponse.json({ error: 'Failed to save hero section' }, { status: 500 });
  }
}
