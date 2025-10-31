import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { generateLinkedInMessage, validateMessage } from '@/lib/openai';
import { db } from '@/lib/supabase';
import { ensureUserInDatabase } from '@/lib/auth';
import { z } from 'zod';

/**
 * Request validation schema
 */
const GenerateMessageSchema = z.object({
  leadId: z.string().uuid(),
  customPrompt: z.string().optional(),
});

/**
 * POST /api/generate-message
 * Generate a personalized LinkedIn message for a lead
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
    await ensureUserInDatabase();

    // Parse and validate request body
    const body = await request.json();
    const validation = GenerateMessageSchema.safeParse(body);

    if (!validation.success) {
      return NextResponse.json(
        { error: 'Invalid request data', details: validation.error.errors },
        { status: 400 }
      );
    }

    const { leadId, customPrompt } = validation.data;

    // Fetch lead data
    const lead = await db.getLead(leadId, userId);

    if (!lead) {
      return NextResponse.json(
        { error: 'Lead not found' },
        { status: 404 }
      );
    }

    // Generate message using OpenAI
    const message = await generateLinkedInMessage(
      {
        name: lead.name,
        job: lead.job,
        company: lead.company,
        lastPost: lead.last_post,
      },
      customPrompt
    );

    // Validate the generated message
    const validationErrors = validateMessage(message);
    
    if (validationErrors.length > 0) {
      console.warn('Message validation warnings:', validationErrors);
    }

    // Save message to database
    const savedMessage = await db.saveMessage({
      leadId,
      content: message,
      prompt: customPrompt || 'default',
      model: 'gpt-4o-mini',
      userId,
    });

    return NextResponse.json({
      message,
      leadName: lead.name,
      metadata: {
        messageId: savedMessage.id,
        tokensUsed: message.length, // Approximate
        model: 'gpt-4o-mini',
        generatedAt: new Date().toISOString(),
        validationWarnings: validationErrors,
      },
    });
  } catch (error) {
    console.error('Error generating message:', error);
    
    return NextResponse.json(
      { 
        error: 'Failed to generate message',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * GET /api/generate-message?leadId=xxx
 * Get all messages for a lead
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

    const searchParams = request.nextUrl.searchParams;
    const leadId = searchParams.get('leadId');

    if (!leadId) {
      return NextResponse.json(
        { error: 'leadId is required' },
        { status: 400 }
      );
    }

    const messages = await db.getMessages(leadId, userId);

    return NextResponse.json({ messages });
  } catch (error) {
    console.error('Error fetching messages:', error);
    
    return NextResponse.json(
      { error: 'Failed to fetch messages' },
      { status: 500 }
    );
  }
}

