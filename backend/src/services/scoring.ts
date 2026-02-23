export type AnswerLevel = 'LOW' | 'MEDIUM' | 'HIGH';

export interface QuestionAnswer {
  q: number;
  answer: AnswerLevel;
}

export interface ScoreResult {
  score: number;
  riskLevel: 'NIZKE' | 'STREDNE' | 'VYSOKE';
  highCount: number;
  triggeredFactors: TriggeredFactor[];
}

export interface TriggeredFactor {
  q: number;
  level: AnswerLevel;
  label: string;
  legalMarker: string;
}

const WEIGHTS: Record<AnswerLevel, number> = { HIGH: 3, MEDIUM: 1, LOW: 0 };

// Human-readable factor labels (shown on Step 2 screen)
const FACTOR_LABELS: Record<number, string> = {
  1:  'Počet klientov',
  2:  'Pracovný čas',
  3:  'Miesto práce',
  4:  'Zariadenia a nástroje',
  5:  'Riadenie postupu',
  6:  'Organizačná integrácia',
  7:  'Možnosť odmietnuť prácu',
  8:  'Štruktúra platby',
  9:  'Trvanie a exkluzivita',
  10: 'Podnikateľské riziko',
};

// Primary legal marker each question tests
// Based on §1 ods. 2 Zákonník práce (311/2001 Z.z., ver. 01.01.2026)
const LEGAL_MARKERS: Record<number, string> = {
  1:  'M3 (pre zamestnávateľa)',
  2:  'M4 (podľa pokynov — čas)',
  3:  'M4 (podľa pokynov — miesto)',
  4:  'M4 (podľa pokynov — prostriedky)',
  5:  'M1+M4 (nadriadenosť + pokyny)',
  6:  'M1 (nadriadenosť)',
  7:  'M2+M4 (osobne + pokyny)',
  8:  'M3 (pre zamestnávateľa — mzda)',
  9:  'M1+M3 (nadriadenosť + exkluzivita)',
  10: 'M3 (podnikateľské riziko)',
};

export function calculateScore(answers: QuestionAnswer[]): ScoreResult {
  let score = 0;
  let highCount = 0;
  const triggeredFactors: TriggeredFactor[] = [];

  for (const { q, answer } of answers) {
    const points = WEIGHTS[answer];
    score += points;

    if (answer === 'HIGH') highCount++;

    if (answer !== 'LOW') {
      triggeredFactors.push({
        q,
        level: answer,
        label: FACTOR_LABELS[q] ?? `Otázka ${q}`,
        legalMarker: LEGAL_MARKERS[q] ?? '',
      });
    }
  }

  // Risk level: VYSOKÉ if score ≥ 8 OR 3+ HIGH answers
  // §1 ods. 2 ZP: 3 proven markers = strong case for závislá práca
  const riskLevel =
    highCount >= 3 || score >= 8 ? 'VYSOKE' :
    score >= 4                   ? 'STREDNE' : 'NIZKE';

  return { score, riskLevel, highCount, triggeredFactors };
}
