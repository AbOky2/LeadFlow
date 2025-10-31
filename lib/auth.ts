import { auth, currentUser } from '@clerk/nextjs/server';
import { db } from './supabase';

/**
 * Get the current authenticated user from Clerk
 * Returns user ID and email
 */
export async function getCurrentUser() {
  const { userId } = await auth();
  
  if (!userId) {
    return null;
  }

  const user = await currentUser();
  
  return {
    id: userId,
    email: user?.emailAddresses[0]?.emailAddress || '',
    firstName: user?.firstName || '',
    lastName: user?.lastName || '',
    imageUrl: user?.imageUrl || '',
  };
}

/**
 * Ensure the user exists in our database
 * Syncs Clerk user with Supabase on first access
 */
export async function ensureUserInDatabase() {
  const user = await getCurrentUser();
  
  if (!user) {
    throw new Error('User not authenticated');
  }

  try {
    // Check if user exists in our database
    const existingUser = await db.getUser(user.id);
    
    if (!existingUser) {
      // Create user in our database
      console.log('Creating user in database:', user.id);
      await db.createUser({
        id: user.id,
        email: user.email,
      });
      console.log('User created successfully:', user.id);
    } else {
      console.log('User already exists in database:', user.id);
    }

    return user;
  } catch (error) {
    console.error('Error in ensureUserInDatabase:', error);
    
    // Try to create the user anyway
    try {
      console.log('Attempting to create user after error:', user.id);
      await db.createUser({
        id: user.id,
        email: user.email,
      });
      console.log('User created successfully after retry:', user.id);
      return user;
    } catch (createError) {
      console.error('Failed to create user even after retry:', createError);
      throw createError;
    }
  }
}

/**
 * Check if user has an active subscription
 */
export async function hasActiveSubscription(userId: string): Promise<boolean> {
  try {
    const user = await db.getUser(userId);
    
    if (!user) {
      return false;
    }

    return user.subscription_status === 'active';
  } catch (error) {
    console.error('Error checking subscription:', error);
    return false;
  }
}

/**
 * Get subscription limits for a user
 */
export async function getSubscriptionLimits(userId: string) {
  const hasSubscription = await hasActiveSubscription(userId);

  if (hasSubscription) {
    return {
      maxLeads: 1000,
      maxMessagesPerMonth: 500,
      hasLinkedInIntegration: true,
      hasAnalytics: true,
    };
  }

  // Free tier limits
  return {
    maxLeads: 10,
    maxMessagesPerMonth: 20,
    hasLinkedInIntegration: false,
    hasAnalytics: false,
  };
}

