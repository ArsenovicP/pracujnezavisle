import { Resend } from 'resend';
import { prisma } from './db';

const resend = new Resend(process.env.RESEND_API_KEY);
const FROM = process.env.EMAIL_FROM || 'noreply@pracujnezavisle.sk';
const FRONTEND_URL = process.env.FRONTEND_URL || 'https://pracujnezavisle.sk';

export async function sendReportEmail(assessmentId: string, email: string): Promise<void> {
  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
    select: { reportToken: true, reportContent: true, preliminaryRisk: true },
  });

  if (!assessment?.reportContent) {
    throw new Error('Report not ready');
  }

  const riskLabel: Record<string, string> = {
    NIZKE: '🟢 Nízke riziko',
    STREDNE: '🟡 Stredné riziko',
    VYSOKE: '🔴 Vysoké riziko',
  };

  const reportUrl = `${FRONTEND_URL}/report/${assessment.reportToken}`;

  await resend.emails.send({
    from: `PracujNezávisle.sk <${FROM}>`,
    to: email,
    subject: `Vaša analýza rizika švarcsystému — ${riskLabel[assessment.preliminaryRisk || ''] || ''}`,
    html: `
      <div style="font-family: sans-serif; max-width: 600px; margin: 0 auto; padding: 24px;">
        <h1 style="color: #1a1a1a; font-size: 24px;">Vaša analýza je pripravená</h1>
        <p style="color: #555;">Výsledky vašej analýzy rizika závislej práce sú dostupné.</p>
        
        <div style="background: #f5f5f5; border-radius: 8px; padding: 16px; margin: 24px 0;">
          <strong>Predbežné riziko:</strong> ${riskLabel[assessment.preliminaryRisk || ''] || 'Pozrite si správu'}
        </div>

        <a href="${reportUrl}" 
           style="display: inline-block; background: #2563eb; color: white; 
                  padding: 14px 28px; border-radius: 8px; text-decoration: none;
                  font-weight: 600; font-size: 16px;">
          Zobraziť kompletnú analýzu →
        </a>

        <p style="color: #999; font-size: 13px; margin-top: 32px; border-top: 1px solid #eee; padding-top: 16px;">
          Odkaz je platný 90 dní.<br>
          PracujNezávisle.sk — informačný nástroj, nie právna rada.<br>
          Záväzné posúdenie vašej situácie konzultujte s advokátom.
        </p>
      </div>
    `,
  });

  await prisma.assessment.update({
    where: { id: assessmentId },
    data: { emailSent: true },
  });

  console.log(`Report email sent to ${email} for ${assessmentId}`);
}
