import { Router, Request, Response } from 'express';
import { prisma } from '../services/db';
import { trackEvent } from '../services/analytics';

export const reportRouter = Router();

// GET /api/report/:token — fetch paid report
reportRouter.get('/:token', async (req: Request, res: Response) => {
  try {
    const token = req.params.token as string;

    console.log('[report] GET token:', token);

    const assessment = await prisma.assessment.findUnique({
      where: { reportToken: token },
      select: {
        id: true,
        paymentStatus: true,
        product: true,
        reportContent: true,
        reportGeneratedAt: true,
        contractReviewContent: true,
        expiresAt: true,
      },
    });

    if (!assessment) {
      console.log('[report] NOT FOUND for token:', token);
      return res.status(404).json({ error: 'Report not found' });
    }

    console.log('[report] found | paymentStatus:', assessment.paymentStatus, '| hasContent:', !!assessment.reportContent, '| expiresAt:', assessment.expiresAt);

    if (assessment.paymentStatus !== 'PAID') {
      console.log('[report] 402 — paymentStatus is', assessment.paymentStatus);
      return res.status(402).json({ error: 'Payment required' });
    }

    if (assessment.expiresAt && assessment.expiresAt < new Date()) {
      console.log('[report] 410 — expired at', assessment.expiresAt);
      return res.status(410).json({ error: 'Report expired' });
    }

    if (!assessment.reportContent) {
      // Report still generating
      return res.json({
        status: 'generating',
        message: 'Správa sa generuje, skúste znova za 30 sekúnd.',
      });
    }

    await trackEvent(assessment.id, 'report_viewed', {});

    return res.json({
      status: 'ready',
      product: assessment.product,
      reportHtml: assessment.reportContent,
      contractReviewHtml: assessment.contractReviewContent || null,
      generatedAt: assessment.reportGeneratedAt,
    });
  } catch (err) {
    console.error('report fetch error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/report/:token/email — send report to email
reportRouter.post('/:token/email', async (req: Request, res: Response) => {
  try {
    const token = req.params.token as string;
    const { email } = req.body;

    if (!email || typeof email !== 'string' || !email.includes('@')) {
      return res.status(400).json({ error: 'Invalid email' });
    }

    const assessment = await prisma.assessment.findUnique({
      where: { reportToken: token },
      select: { id: true, paymentStatus: true, reportContent: true },
    });

    if (!assessment || assessment.paymentStatus !== 'PAID' || !assessment.reportContent) {
      return res.status(404).json({ error: 'Not found or not ready' });
    }

    // Save email and trigger send (async)
    await prisma.assessment.update({
      where: { reportToken: token },
      data: { email },
    });

    // Import email service here to avoid circular deps
    const { sendReportEmail } = await import('../services/email');
    sendReportEmail(assessment.id, email).catch(err => {
      console.error('Email send failed:', err);
    });

    return res.json({ ok: true });
  } catch (err) {
    console.error('report email error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});
