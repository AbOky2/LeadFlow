import { NextRequest, NextResponse } from 'next/server';
import { auth } from '@clerk/nextjs/server';
import { LinkedInAuth } from '@/lib/linkedin';
import { db } from '@/lib/supabase';

/**
 * GET /api/linkedin/callback
 * Handle LinkedIn OAuth callback
 */
export async function GET(request: NextRequest) {
  try {
    const searchParams = request.nextUrl.searchParams;
    const code = searchParams.get('code');
    const state = searchParams.get('state');
    const error = searchParams.get('error');

    // Handle OAuth errors
    if (error) {
      console.error('LinkedIn OAuth error:', error);
      return NextResponse.redirect(
        new URL('/dashboard?error=linkedin_auth_failed', request.url)
      );
    }

    // Validate parameters
    if (!code || !state) {
      return NextResponse.json(
        { error: 'Missing authorization code or state' },
        { status: 400 }
      );
    }

    // TODO: Verify state parameter to prevent CSRF attacks
    // You should store the state in session/cookie and validate it here

    // Exchange code for access token
    const { accessToken, expiresIn } = await LinkedInAuth.getAccessToken(code);

    // Get user profile
    const profile = await LinkedInAuth.getUserProfile(accessToken);

    // Get user ID from Clerk
    const { userId } = await auth();
    
    if (!userId) {
      return NextResponse.redirect(
        new URL('/sign-in?error=not_authenticated', request.url)
      );
    }

    // Update user with LinkedIn connection
    await db.updateUser(userId, {
      linkedinConnected: true,
      linkedinAccessToken: accessToken,
    });

    // Redirect to dashboard with success message
    return NextResponse.redirect(
      new URL('/dashboard?linkedin_connected=true', request.url)
    );
  } catch (error) {
    console.error('LinkedIn callback error:', error);
    
    return NextResponse.redirect(
      new URL('/dashboard?error=linkedin_connection_failed', request.url)
    );
  }
}

/**
 * POST /api/linkedin/connect
 * Initiate LinkedIn OAuth flow
 */
export async function POST(request: NextRequest) {
  try {
    // Generate random state for CSRF protection
    const state = Math.random().toString(36).substring(7);
    
    // TODO: Store state in session/cookie
    
    // Generate authorization URL
    const authUrl = LinkedInAuth.getAuthUrl(state);

    return NextResponse.json({ authUrl });
  } catch (error) {
    console.error('LinkedIn connect error:', error);
    
    return NextResponse.json(
      { error: 'Failed to initiate LinkedIn connection' },
      { status: 500 }
    );
  }
}

