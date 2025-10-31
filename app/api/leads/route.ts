import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { db } from '@/lib/supabase';
import { ensureUserInDatabase } from '@/lib/auth';
import { z } from 'zod';

/**
 * Request validation schema
 */
const CreateLeadSchema = z.object({
  name: z.string().min(1, 'Name is required'),
  job: z.string().min(1, 'Job title is required'),
  company: z.string().min(1, 'Company is required'),
  linkedinUrl: z.string().url('Invalid LinkedIn URL'),
  lastPost: z.string().optional(),
  avatar: z.string().url().optional(),
});

/**
 * GET /api/leads
 * Get all leads for the current user
 */
export async function GET(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    await ensureUserInDatabase();
    
    const leads = await db.getLeads(userId);

    return NextResponse.json({ leads });
  } catch (error) {
    console.error('Error fetching leads:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch leads' },
      { status: 500 }
    );
  }
}

/**
 * POST /api/leads
 * Create a new lead
 */
export async function POST(request: NextRequest) {
  try {
    // Check authentication
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.json(
        { error: 'Unauthorized' },
        { status: 401 }
      );
    }

    // Ensure user exists in database
    try {
      await ensureUserInDatabase();
    } catch (dbError) {
      console.error('Error ensuring user in database:', dbError);
      return NextResponse.json(
        { error: 'Failed to initialize user in database', details: dbError },
        { status: 500 }
      );
    }

    const body = await request.json();
    const validation = CreateLeadSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      );
    }

    const lead = await db.createLead({
      ...validation.data,
      userId,
    });

    return NextResponse.json({ lead }, { status: 201 });
  } catch (error) {
    console.error('Error creating lead:', error);
    
    return NextResponse.json(
      { error: 'Failed to create lead' },
      { status: 500 }
    );
  }
}

