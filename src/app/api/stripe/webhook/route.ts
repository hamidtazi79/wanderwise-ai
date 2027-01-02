import Stripe from 'stripe';
import { NextResponse } from 'next/server';

import { getAdminDb } from '@/lib/firebase-admin';
import { getProfileFields } from '@/lib/stripe-subscriptions';
import { grantTripPass, isPaidTripPass } from '@/lib/trip-pass';

if (!process.env.STRIPE_SECRET_KEY) {
  throw new Error('STRIPE_SECRET_KEY is missing');
}

if (!process.env.STRIPE_WEBHOOK_SECRET) {
  throw new Error('STRIPE_WEBHOOK_SECRET is missing');
}

const db = getAdminDb();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY, {
  apiVersion: '2024-06-20',
});

const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

export async function POST(req: Request) {
  try {
    const body = await req.text();
    const signature = req.headers.get('stripe-signature');

    if (!signature) {
      return NextResponse.json(
        { error: 'Missing stripe-signature header' },
        { status: 400 }
      );
    }

    let event: Stripe.Event;

    try {
      event = stripe.webhooks.constructEvent(body, signature, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return NextResponse.json({ error: 'Invalid signature' }, { status: 400 });
    }

    console.log('Stripe webhook received:', event.type);

    switch (event.type) {
      case 'checkout.session.completed': {
        const session = event.data.object as Stripe.Checkout.Session;

        const userId = session.client_reference_id;
        const plan = session.metadata?.plan ?? 'free';
        const subscriptionId =
          typeof session.subscription === 'string'
            ? session.subscription
            : session.subscription?.id ?? null;
        const customerId =
          typeof session.customer === 'string'
            ? session.customer
            : session.customer?.id ?? null;

        if (!userId) {
          break;
        }

        if (session.mode === 'payment') {
          if (isPaidTripPass(session)) await grantTripPass(session, userId);
          break;
        }

        await db.collection('users').doc(userId).set(
          {
            subscriptionStatus: plan,
            stripeSubscriptionId: subscriptionId,
            stripeCustomerId: customerId,
            subscriptionCancelAtPeriodEnd: false,
            subscriptionNextPlan: null,
            updatedAt: new Date().toISOString(),
          },
          { merge: true }
        );

        break;
      }

      case 'customer.subscription.updated': {
        const subscription = event.data.object as Stripe.Subscription;

        const profileFields = await getProfileFields(stripe, subscription);

        const customerId =
          typeof subscription.customer === 'string'
            ? subscription.customer
            : subscription.customer.id;

        const usersSnapshot = await db
          .collection('users')
          .where('stripeCustomerId', '==', customerId)
          .get();

        for (const docSnap of usersSnapshot.docs) {
          await docSnap.ref.update(profileFields);
        }

        break;
      }

      case 'customer.subscription.deleted': {
        const subscription = event.data.object as Stripe.Subscription;

        const customerId =
          typeof subscription.customer === 'string'
            ? subscription.customer
            : subscription.customer.id;

        const usersSnapshot = await db
          .collection('users')
          .where('stripeCustomerId', '==', customerId)
          .get();

        for (const docSnap of usersSnapshot.docs) {
          await docSnap.ref.update({
            subscriptionStatus: 'free',
            stripeSubscriptionId: null,
            subscriptionCancelAtPeriodEnd: false,
            subscriptionCurrentPeriodEnd: null,
            subscriptionNextPlan: null,
            updatedAt: new Date().toISOString(),
          });
        }

        break;
      }

      case 'invoice.payment_failed': {
        const invoice = event.data.object as Stripe.Invoice;

        // A card refused during a plan change leaves the old, paid plan as it
        // was, so the account is not behind on payments.
        if (invoice.billing_reason === 'subscription_update') {
          break;
        }

        const customerId =
          typeof invoice.customer === 'string'
            ? invoice.customer
            : invoice.customer?.id ?? null;

        if (!customerId) {
          break;
        }

        const usersSnapshot = await db
          .collection('users')
          .where('stripeCustomerId', '==', customerId)
          .get();

        for (const docSnap of usersSnapshot.docs) {
          await docSnap.ref.update({
            subscriptionStatus: 'past_due',
            updatedAt: new Date().toISOString(),
          });
        }

        break;
      }

      default:
        console.log(`Unhandled event type: ${event.type}`);
    }

    return NextResponse.json({ received: true });
  } catch (error: any) {
    console.error('Stripe webhook error:', error);
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
