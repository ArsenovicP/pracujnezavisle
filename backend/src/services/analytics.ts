import { prisma } from './db';

export async function trackEvent(
  sessionId: string,
  event: string,
  metadata: Record<string, unknown> = {}
): Promise<void> {
  try {
    await prisma.analyticsEvent.create({
      data: {
        sessionId,
        event,
        metadata: metadata as object,
      },
    });
  } catch (err) {
    // Analytics must never crash the main flow
    console.error('Analytics tracking failed:', event, err);
  }
}
