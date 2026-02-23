import express, { Router, Request, Response } from 'express';
import Stripe from 'stripe';
import { prisma } from '../services/db';
import { generateReport } from '../services/report';
import { trackEvent } from '../services/analytics';

export const webhookRouter = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-02-24.acacia' });

// Raw body required for Stripe signature verification
webhookRouter.post(
  '/stripe',
  express.raw({ type: 'application/json' }),
  async (req: Request, res: Response) => {
    console.log('[webhook] POST /api/webhook/stripe received');

    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    console.log('[webhook] sig present:', !!sig, '| secret present:', !!webhookSecret);

    if (!sig || !webhookSecret) {
      console.error('[webhook] ABORT: missing stripe-signature or STRIPE_WEBHOOK_SECRET');
      return res.status(400).json({ error: 'Missing signature or secret' });
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
      console.log('[webhook] signature verified ✓ | event type:', event.type);
    } catch (err: any) {
      console.error('[webhook] SIGNATURE FAILED:', err.message);
      return res.status(400).json({ error: 'Invalid signature' });
    }

    // Only handle payment success
    if (event.type !== 'checkout.session.completed') {
      console.log('[webhook] ignoring event type:', event.type);
      return res.json({ received: true });
    }

    const session = event.data.object as Stripe.Checkout.Session;
    console.log('[webhook] session id:', session.id, '| payment_status:', session.payment_status);

    // Payment must actually be paid (not just completed)
    if (session.payment_status !== 'paid') {
      console.log('[webhook] payment_status is not paid, skipping');
      return res.json({ received: true });
    }

    const assessmentId = session.metadata?.assessmentId;
    const product = session.metadata?.product;
    console.log('[webhook] metadata → assessmentId:', assessmentId, '| product:', product);

    if (!assessmentId || !product) {
      console.error('[webhook] ABORT: missing metadata on session', session.id);
      return res.status(400).json({ error: 'Missing metadata' });
    }

    try {
      const assessment = await prisma.assessment.findUnique({
        where: { id: assessmentId },
      });

      if (!assessment) {
        console.error('[webhook] ABORT: assessment not found in DB:', assessmentId);
        return res.status(404).json({ error: 'Assessment not found' });
      }

      // Idempotency: if already paid, skip
      if (assessment.paymentStatus === 'PAID') {
        console.log('[webhook] already PAID, skipping (idempotent)');
        return res.json({ received: true });
      }

      // Mark as paid — extend expiry to 90 days
      const expiresAt = new Date(Date.now() + 90 * 24 * 60 * 60 * 1000);
      await prisma.assessment.update({
        where: { id: assessmentId },
        data: {
          paymentStatus: 'PAID',
          stripePaymentId: session.payment_intent as string,
          product: product as any,
          expiresAt,
        },
      });
      console.log('[webhook] assessment marked PAID ✓ | product:', product);

      await trackEvent(assessmentId, 'payment_success', {
        product,
        amount: session.amount_total,
      });

      // Trigger report generation (async — respond to Stripe immediately)
      res.json({ received: true });
      console.log('[webhook] responded 200, starting report generation...');

      // Generate report after responding (non-blocking)
      generateReport(assessmentId, product).catch(err => {
        console.error('[webhook] report generation FAILED for', assessmentId, err);
      });
      console.log('[webhook] generateReport() kicked off');

    } catch (err) {
      console.error('[webhook] processing error:', err);
      return res.status(500).json({ error: 'Processing error' });
    }
  }
);
