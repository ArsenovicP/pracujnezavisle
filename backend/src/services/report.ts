import Anthropic from '@anthropic-ai/sdk';
import { prisma } from './db';
import { trackEvent } from './analytics';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ─── System prompt ────────────────────────────────────────────────────────────
const SYSTEM_PROMPT = `Si expert na slovenské pracovné právo, špecializuješ sa na posúdenie rizika švarcsystému (nelegálneho zamestnávania).

Tvoja úloha je vytvoriť personalizovanú analýzu rizika závislej práce pre slovenského SZČO (živnostníka) na základe ich odpovedí na dotazník.

PRÁVNY ZÁKLAD (platný stav 01.01.2026):

§1 ods. 2 Zákonník práce (311/2001 Z.z.):
"Závislá práca je práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa a podriadenosti zamestnanca, osobne zamestnancom pre zamestnávateľa, podľa pokynov zamestnávateľa, v jeho mene."

5 zákonných znakov závislej práce:
- M1: Vzťah nadriadenosti a podriadenosti
- M2: Osobne zamestnancom (nezdelegujúca)
- M3: Pre zamestnávateľa (ekonomický prospech ide klientovi)
- M4: Podľa pokynov zamestnávateľa
- M5: V jeho mene

§1 ods. 3 ZP: Závislá práca NEMÔŽE byť vykonávaná v obchodnoprávnom vzťahu (živnosť, s.r.o. – dodávateľ). Toto je právny základ švarcsystému.

Zákon 82/2005 §2: Nelegálna práca = závislá práca bez pracovnoprávneho vzťahu.

Sankcie (Zákon 125/2006 §19):
- Pre zamestnávateľa: €4.000 – €200.000
- Pre SZČO: do €331 (priestupok)
- Plus: retroaktívne odvody + dane + penále (§7a Zákona 82/2005)
- Prezumpcia: vzťah trvá aspoň 3 mesiace (ak sa nedokáže inak)

INŠPEKTORÁT práce posudzuje FAKTICKÚ povahu vzťahu, nie zmluvu. "Zmluva o dielo" neochráni, ak prax vykazuje znaky závislej práce.

FORMÁT VÝSTUPU:
Píš v slovenčine. Výstup musí byť HTML (bez <!DOCTYPE html>, len body content).
Používaj sekcie s <h2> nadpismi. Buď konkrétny a odkazuj sa na skutočné odpovede používateľa.
Nepoužívaj frázu "AI" ani "umelá inteligencia". Hovor "naša analýza" alebo "toto hodnotenie".

DÔLEŽITÉ PRÁVNE OBMEDZENIE:
Na konci každej sekcie s odporúčaniami VŽDY pridaj: 
<p class="disclaimer"><em>Toto je informácia, nie právna rada. Pre záväzné posúdenie konzultujte advokáta.</em></p>

Nevolaj sa právnym poradcom. Neposkytuj záväzné právne záväzky.`;

// ─── Build user prompt from assessment data ────────────────────────────────────
function buildPrompt(assessment: {
  step1Answers: unknown;
  contextTexts: unknown;
  preliminaryRisk: string | null;
  preliminaryScore: number | null;
  highAnswerCount: number | null;
  product: string | null;
}): string {
  const answers = assessment.step1Answers as Array<{ q: number; answer: string }>;
  const context = (assessment.contextTexts || {}) as Record<string, string>;

  const questionLabels: Record<number, string> = {
    1: 'Počet klientov',
    2: 'Pracovný čas',
    3: 'Miesto práce',
    4: 'Zariadenia a nástroje',
    5: 'Riadenie postupu',
    6: 'Organizačná integrácia',
    7: 'Možnosť odmietnuť prácu',
    8: 'Štruktúra platby',
    9: 'Trvanie a exkluzivita',
    10: 'Podnikateľské riziko',
  };

  const riskLabelMap: Record<string, string> = {
    NIZKE: '🟢 NÍZKE RIZIKO',
    STREDNE: '🟡 STREDNÉ RIZIKO',
    VYSOKE: '🔴 VYSOKÉ RIZIKO',
  };

  const answersText = answers.map(({ q, answer }) => {
    const ctx = context[`q${q}`]?.trim();
    return [
      `Otázka ${q} — ${questionLabels[q] ?? ''}:`,
      `  Odpoveď: ${answer}`,
      ctx ? `  Detaily: ${ctx}` : '',
    ].filter(Boolean).join('\n');
  }).join('\n\n');

  const finalCtx = context['final']?.trim();

  const includesContractReview = assessment.product === 'BUNDLE';

  return `VSTUPY OD POUŽÍVATEĽA:

Predbežné skóre (vypočítané algoritmom): ${assessment.preliminaryScore}/30
Riziko (predbežné): ${riskLabelMap[assessment.preliminaryRisk || ''] || assessment.preliminaryRisk}
Počet HIGH odpovedí: ${assessment.highAnswerCount}/10

ODPOVEDE NA DOTAZNÍK:
${answersText}

${finalCtx ? `DOPLŇUJÚCE INFORMÁCIE OD POUŽÍVATEĽA:\n${finalCtx}` : ''}

---

ZADANIE:

Vytvor kompletnú personalizovanú analýzu v HTML formáte s týmito sekciami:

1. <h2>Celkové hodnotenie</h2>
   - Rizikový level (s vizuálnym odznakom)
   - Jeden odstavec zhrňujúci ich konkrétnu situáciu

2. <h2>Analýza rizikových faktorov</h2>
   - Pre každú odpoveď HIGH alebo MEDIUM: čo to znamená právne (§ citácia), ako ich konkrétny popis mení hodnotenie

3. <h2>Čo je vo váš prospech</h2>
   - Pozitívne faktory z ich LOW odpovedí a z kontextu

4. <h2>Červené vlajky</h2>
   - Konkrétne frázy z ich vlastného textu, ktoré by inšpektor použil ako dôkaz
   - Ak žiadne — napíš čo by mohli nevedomky povedať pri kontrole

5. <h2>Konkrétny akčný plán</h2>
   - Kroky zoradené podľa priority a dopadu
   - Čo zmeniť v pracovnom vzťahu
   - Čo začať dokumentovať
   - Čo prestať písať v emailoch/Slacku
   - Čo pridať/odstrániť zo zmluvy

6. <h2>Licenčná zmluva</h2>
   - Je licenčná zmluva na IP relevantná pre ich situáciu?

7. <h2>Riziko po zmenách</h2>
   - Odhadovaná riziková úroveň po implementácii odporúčaní

8. <h2>Stratégia obrany pri kontrole</h2>
   - Dokumenty, ktoré mať pripravené (personalizované)
   - Typické otázky inšpektora a ako odpovedať (na základe ich konkrétnej situácie)
   - Červené frázy, ktoré prestať používať
   - Práva počas kontroly
   - Čo robiť po kontrole

9. <h2>Kedy ísť k advokátovi</h2>
   - Priame, čestné posúdenie

10. <h2>Relevantné právne citácie</h2>
    - §1 ods. 2 a 3 ZP (311/2001 Z.z.), §2 Zákona 82/2005, §19 Zákona 125/2006

${includesContractReview ? `
Po základnej analýze pridaj:

<hr>
<h2>Kontrola zmluvy</h2>
[Poznámka: Používateľ zakúpil kontrolu zmluvy ako súčasť balíka. 
Keďže zmluva ešte nebola nahraná, napíš konkrétne čo by malo byť v ich zmluve na základe ich odpovedí, 
čo zmeniť/pridať/odstrániť. Keď nahrá zmluvu, bude spracovaná zvlášť.]
` : ''}`;
}

// ─── Main report generation function ──────────────────────────────────────────
export async function generateReport(assessmentId: string, product: string): Promise<void> {
  const startTime = Date.now();

  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
  });

  if (!assessment) throw new Error(`Assessment not found: ${assessmentId}`);

  const prompt = buildPrompt({
    step1Answers: assessment.step1Answers,
    contextTexts: assessment.contextTexts,
    preliminaryRisk: assessment.preliminaryRisk,
    preliminaryScore: assessment.preliminaryScore,
    highAnswerCount: assessment.highAnswerCount,
    product,
  });

  const message = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 6000,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: prompt }],
  });

  const reportHtml = message.content[0].type === 'text' ? message.content[0].text : '';
  const generationMs = Date.now() - startTime;

  await prisma.assessment.update({
    where: { id: assessmentId },
    data: {
      reportContent: reportHtml,
      reportGeneratedAt: new Date(),
    },
  });

  await trackEvent(assessmentId, 'report_generated', {
    generationMs,
    product,
    model: 'claude-opus-4-5',
    inputTokens: message.usage.input_tokens,
    outputTokens: message.usage.output_tokens,
  });

  console.log(`Report generated for ${assessmentId} in ${generationMs}ms`);
}
