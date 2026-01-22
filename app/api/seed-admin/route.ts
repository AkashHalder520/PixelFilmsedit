import { NextResponse } from 'next/server';
import dbConnect from '@/lib/db';
import Admin from '@/models/Admin';
import { hashPassword } from '@/lib/auth';

export async function GET() {
  // Only allow in development
  if (process.env.NODE_ENV === 'production') {
    return NextResponse.json({ error: 'Not allowed in production' }, { status: 403 });
  }

  try {
    await dbConnect();

    const username = process.env.ADMIN_USERNAME || 'admin';
    const password = process.env.ADMIN_PASSWORD || 'admin123';

    // Check if admin already exists
    const existingAdmin = await Admin.findOne({ username: username.toLowerCase() });

    if (existingAdmin) {
      return NextResponse.json({ 
        message: 'Admin user already exists',
        username: existingAdmin.username 
      });
    }

    // Create new admin
    const passwordHash = await hashPassword(password);
    const admin = await Admin.create({
      username: username.toLowerCase(),
      passwordHash,
    });

    return NextResponse.json({ 
      message: 'Admin user created successfully',
      username: admin.username 
    });
  } catch (error) {
    console.error('Seed admin error:', error);
    return NextResponse.json({ error: 'Failed to seed admin' }, { status: 500 });
  }
}
