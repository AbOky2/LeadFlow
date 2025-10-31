import { NextRequest, NextResponse } from 'next/server';
import { verifyWebhookSignature, handleSubscriptionEvent } from '@/lib/stripe';
import { db } from '@/lib/supabase';
import Stripe from 'stripe';

/**
 * POST /api/stripe/webhook
 * Handle Stripe webhook events
 */
export async function POST(request: NextRequest) {
  try {
    // Get raw body for signature verification
    const body = await request.text();
    const signature = request.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    // Verify webhook signature
    let event: Stripe.Event;
    try {
      event = verifyWebhookSignature(body, signature);
    } catch (err) {
      console.error('Webhook signature verification failed:', err);
      return NextResponse.json(
        { error: 'Invalid signature' },
        { status: 400 }
      );
    }

    console.log('Received Stripe webhook:', event.type);

    // Handle different event types
    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;
        
        // Get user ID from metadata
        const userId = session.metadata?.userId;
        
        if (userId) {
          await db.updateUser(userId, {
            stripeCustomerId: session.customer as string,
            subscriptionStatus: 'active',
          });
          
          console.log('Subscription activated for user:', userId);
        }
        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;
        
        // Find user by customer ID
        const customerId = subscription.customer as string;
        
        // Update subscription status
        const status = subscription.status === 'active' ? 'active' : 'cancelled';
        
        // You'll need to query user by stripeCustomerId
        console.log('Subscription updated:', subscription.id, status);
        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;
        const customerId = subscription.customer as string;
        
        // Mark subscription as cancelled
        console.log('Subscription cancelled:', subscription.id);
        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;
        console.log('Payment failed for invoice:', invoice.id);
        // Send notification to user
        break;
      }

      default:
        console.log('Unhandled event type:', event.type);
    }

    // Handle the event
    await handleSubscriptionEvent(event);

    return NextResponse.json({ received: true });
  } catch (error) {
    console.error('Webhook error:', error);
    
    return NextResponse.json(
      { 
        error: 'Webhook handler failed',
        details: error instanceof Error ? error.message : 'Unknown error'
      },
      { status: 500 }
    );
  }
}

/**
 * Configure Next.js to not parse the body for this route
 * Stripe needs the raw body for signature verification
 */
export const config = {
  api: {
    bodyParser: false,
  },
};

