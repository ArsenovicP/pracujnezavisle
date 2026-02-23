import { Router, Request, Response } from 'express';
import Stripe from 'stripe';
import { prisma } from '../services/db';
import { generateReport } from '../services/report';
import { trackEvent } from '../services/analytics';

export const webhookRouter = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-01-27.acacia' });

// Raw body required for Stripe signature verification
webhookRouter.post(
  '/stripe',
  express.raw({ type: 'application/json' }),
  async (req: Request, res: Response) => {
    const sig = req.headers['stripe-signature'];
    const webhookSecret = process.env.STRIPE_WEBHOOK_SECRET;

    if (!sig || !webhookSecret) {
      return res.status(400).json({ error: 'Missing signature or secret' });
    }

    let event: Stripe.Event;
    try {
      event = stripe.webhooks.constructEvent(req.body, sig, webhookSecret);
    } catch (err: any) {
      console.error('Webhook signature verification failed:', err.message);
      return res.status(400).json({ error: 'Invalid signature' });
    }

    // Only handle payment success
    if (event.type !== 'checkout.session.completed') {
      return res.json({ received: true });
    }

    const session = event.data.object as Stripe.Checkout.Session;

    // Payment must actually be paid (not just completed)
    if (session.payment_status !== 'paid') {
      return res.json({ received: true });
    }

    const assessmentId = session.metadata?.assessmentId;
    const product = session.metadata?.product;

    if (!assessmentId || !product) {
      console.error('Webhook missing metadata:', session.id);
      return res.status(400).json({ error: 'Missing metadata' });
    }

    try {
      const assessment = await prisma.assessment.findUnique({
        where: { id: assessmentId },
      });

      if (!assessment) {
        console.error('Assessment not found for webhook:', assessmentId);
        return res.status(404).json({ error: 'Assessment not found' });
      }

      // Idempotency: if already paid, skip
      if (assessment.paymentStatus === 'PAID') {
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

      await trackEvent(assessmentId, 'payment_success', {
        product,
        amount: session.amount_total,
      });

      // Trigger report generation (async — respond to Stripe immediately)
      res.json({ received: true });

      // Generate report after responding (non-blocking)
      generateReport(assessmentId, product).catch(err => {
        console.error('Report generation failed for', assessmentId, err);
      });

    } catch (err) {
      console.error('Webhook processing error:', err);
      return res.status(500).json({ error: 'Processing error' });
    }
  }
);

// Need to import express here for raw body middleware
import express from 'express';
