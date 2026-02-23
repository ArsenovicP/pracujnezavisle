import { Router, Request, Response } from 'express';
import { z } from 'zod';
import Stripe from 'stripe';
import { prisma } from '../services/db';
import { trackEvent } from '../services/analytics';

export const checkoutRouter = Router();

const stripe = new Stripe(process.env.STRIPE_SECRET_KEY!, { apiVersion: '2025-02-24.acacia' });

// Prices — create these in Stripe dashboard and paste IDs here
// For dev: create 3 test products in Stripe dashboard
const PRICES: Record<string, string> = {
  ASSESSMENT:     process.env.STRIPE_PRICE_ASSESSMENT     || 'price_FILL_IN',
  BUNDLE:         process.env.STRIPE_PRICE_BUNDLE         || 'price_FILL_IN',
  CONTRACT_ADDON: process.env.STRIPE_PRICE_CONTRACT_ADDON || 'price_FILL_IN',
};

const PRODUCT_NAMES: Record<string, string> = {
  ASSESSMENT:     'Kompletná analýza — PracujNezávisle.sk',
  BUNDLE:         'Analýza + Kontrola zmluvy — PracujNezávisle.sk',
  CONTRACT_ADDON: 'Kontrola zmluvy (doplatok) — PracujNezávisle.sk',
};

const CheckoutSchema = z.object({
  sessionId: z.string().uuid(),
  product: z.enum(['ASSESSMENT', 'BUNDLE', 'CONTRACT_ADDON']),
  email: z.string().email().optional(), // pre-fill in Stripe
});

// POST /api/checkout — create Stripe Checkout session
checkoutRouter.post('/', async (req: Request, res: Response) => {
  try {
    const body = CheckoutSchema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: 'Invalid request', details: body.error.flatten() });
    }

    const { sessionId, product, email } = body.data;

    const assessment = await prisma.assessment.findUnique({
      where: { id: sessionId },
    });

    if (!assessment) return res.status(404).json({ error: 'Session not found' });
    if (assessment.expiresAt < new Date()) return res.status(410).json({ error: 'Session expired' });
    if (assessment.paymentStatus === 'PAID') return res.status(409).json({ error: 'Already paid' });

    // Don't allow CONTRACT_ADDON unless they have a paid assessment
    if (product === 'CONTRACT_ADDON' && (assessment.paymentStatus as string) !== 'PAID') {
      return res.status(400).json({ error: 'Purchase assessment first' });
    }

    const priceId = PRICES[product];
    const frontendUrl = process.env.FRONTEND_URL || 'http://localhost:5173';

    const stripeSession = await stripe.checkout.sessions.create({
      payment_method_types: ['card'],
      line_items: [{ price: priceId, quantity: 1 }],
      mode: 'payment',
      success_url: `${frontendUrl}/report/${assessment.reportToken}?payment=success`,
      cancel_url: `${frontendUrl}/pricing?session=${sessionId}&cancelled=1`,
      customer_email: email,
      metadata: {
        assessmentId: sessionId,
        product,
      },
      // Slovak locale
      locale: 'sk',
      payment_intent_data: {
        description: PRODUCT_NAMES[product],
        metadata: { assessmentId: sessionId, product },
      },
    });

    // Save stripe session ID so webhook can find the assessment
    await prisma.assessment.update({
      where: { id: sessionId },
      data: { stripeSessionId: stripeSession.id, product: product as any },
    });

    await trackEvent(sessionId, 'checkout_initiated', { product });

    return res.json({ checkoutUrl: stripeSession.url });
  } catch (err) {
    console.error('checkout error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});
