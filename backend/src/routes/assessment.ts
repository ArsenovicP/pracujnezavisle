import { Router, Request, Response } from 'express';
import { z } from 'zod';
import { prisma } from '../services/db';
import { calculateScore } from '../services/scoring';
import { trackEvent } from '../services/analytics';

export const assessmentRouter = Router();

const AnswerLevel = z.enum(['LOW', 'MEDIUM', 'HIGH']);
type AnswerLevel = z.infer<typeof AnswerLevel>;

const Step1Schema = z.object({
  answers: z.array(z.object({
    q: z.number().int().min(1).max(10),
    answer: AnswerLevel,
  })).length(10),
  sourceUtm: z.string().max(200).optional(),
  userAgent: z.string().max(500).optional(),
});

const Step3Schema = z.object({
  sessionId: z.string().uuid(),
  contextTexts: z.object({
    q1: z.string().max(500).optional(),
    q2: z.string().max(500).optional(),
    q3: z.string().max(500).optional(),
    q4: z.string().max(500).optional(),
    q5: z.string().max(500).optional(),
    q6: z.string().max(500).optional(),
    q7: z.string().max(500).optional(),
    q8: z.string().max(500).optional(),
    q9: z.string().max(500).optional(),
    q10: z.string().max(500).optional(),
    final: z.string().max(1500).optional(),
  }),
});

// POST /api/assessment/start — after Step 1
assessmentRouter.post('/start', async (req: Request, res: Response) => {
  try {
    const body = Step1Schema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: 'Invalid answers', details: body.error.flatten() });
    }

    const { answers, sourceUtm, userAgent } = body.data;
    const score = calculateScore(answers);

    // 24h TTL for unpaid sessions
    const expiresAt = new Date(Date.now() + 24 * 60 * 60 * 1000);

    const assessment = await prisma.assessment.create({
      data: {
        step1Answers: answers as unknown as object,
        preliminaryScore: score.score,
        preliminaryRisk: score.riskLevel,
        highAnswerCount: score.highCount,
        expiresAt,
        sourceUtm,
        userAgent: userAgent?.substring(0, 500),
      },
    });

    await trackEvent(assessment.id, 'step1_completed', {
      riskLevel: score.riskLevel,
      score: score.score,
      highCount: score.highCount,
    });

    return res.json({
      sessionId: assessment.id,
      score: {
        riskLevel: score.riskLevel,
        score: score.score,
        highCount: score.highCount,
        triggeredFactors: score.triggeredFactors,
      },
    });
  } catch (err) {
    console.error('assessment/start error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// POST /api/assessment/context — after Step 3 (optional for NÍZKE)
assessmentRouter.post('/context', async (req: Request, res: Response) => {
  try {
    const body = Step3Schema.safeParse(req.body);
    if (!body.success) {
      return res.status(400).json({ error: 'Invalid data', details: body.error.flatten() });
    }

    const { sessionId, contextTexts } = body.data;

    const assessment = await prisma.assessment.findUnique({
      where: { id: sessionId },
    });

    if (!assessment) {
      return res.status(404).json({ error: 'Session not found' });
    }

    if (assessment.expiresAt < new Date()) {
      return res.status(410).json({ error: 'Session expired' });
    }

    if (assessment.paymentStatus === 'PAID') {
      return res.status(409).json({ error: 'Already paid — context locked' });
    }

    const filledCount = Object.values(contextTexts).filter(v => v && v.trim().length > 0).length;

    await prisma.assessment.update({
      where: { id: sessionId },
      data: { contextTexts: contextTexts as unknown as object },
    });

    await trackEvent(sessionId, 'step3_completed', { filledCount });

    return res.json({ ok: true });
  } catch (err) {
    console.error('assessment/context error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});

// GET /api/assessment/:sessionId/score — retrieve preliminary score
assessmentRouter.get('/:sessionId/score', async (req: Request, res: Response) => {
  try {
    const sessionId = req.params.sessionId as string;
    const assessment = await prisma.assessment.findUnique({
      where: { id: sessionId },
      select: {
        preliminaryRisk: true,
        preliminaryScore: true,
        highAnswerCount: true,
        step1Answers: true,
        paymentStatus: true,
        expiresAt: true,
      },
    });

    if (!assessment) return res.status(404).json({ error: 'Not found' });
    if (assessment.expiresAt < new Date()) return res.status(410).json({ error: 'Expired' });

    return res.json({
      riskLevel: assessment.preliminaryRisk,
      score: assessment.preliminaryScore,
      highCount: assessment.highAnswerCount,
      isPaid: assessment.paymentStatus === 'PAID',
      // Never return context texts or report content here
    });
  } catch (err) {
    console.error('assessment score error:', err);
    return res.status(500).json({ error: 'Server error' });
  }
});
