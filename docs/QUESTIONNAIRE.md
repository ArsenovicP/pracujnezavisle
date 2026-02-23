# Questionnaire Design — PracujNezávisle.sk

## Two-Tier Questionnaire Design

### Tier 1: Basic Score (Free)
- 10 multiple-choice questions
- No text fields
- Output: risk badge only (Nízke / Stredné / Vysoké) + list of triggered factors
- Purpose: create awareness and urgency, drive conversion to paid tier

### Tier 2: AI Deep Assessment (Paid — €14.99)
- Same 10 questions, but each has an optional free-text context field
- One final open-ended question for general context
- AI reads all answers + all text → produces thorough personalized analysis
- No template-based scoring — the AI makes the risk judgment
- Purpose: deliver real value; replace a €150 consultation

---

## Legal Basis

The questionnaire maps to the legal definition of **závislá práca** under:

- **§1 ods. 2 Zákonníka práce** (Zákon č. 311/2001 Z.z.) — definition of dependent work
- **2026 amendment** — "substance over form" principle; inspectors look at reality, not contract title
- **Inšpektorát práce** published audit guidelines (2025/2026)

> *"Závislá práca je práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa a podriadenosti zamestnanca,
> osobne zamestnancom pre zamestnávateľa, podľa pokynov zamestnávateľa, v jeho mene, v pracovnom čase
> určenom zamestnávateľom."* — §1 ods. 2 Zákonník práce

The 7 classic markers:
1. Personal performance (osobne)
2. For / in the name of the employer (v jeho mene)
3. Following employer's instructions (podľa pokynov)
4. Subordination relationship (podriadenosť)
5. Working time set by employer (pracovný čas)
6. At employer's workplace (na pracovisku)
7. Using employer's means / equipment (prostriedkami zamestnávateľa)

---

## Question Format

Each question has the same structure in both tiers:

```
Question text (Slovak, plain language)

○ Option A (LOW risk)
○ Option B (MEDIUM risk)
○ Option C (HIGH risk)

[PAID TIER ONLY]
Opíšte svoju situáciu bližšie (nepovinné):
┌─────────────────────────────────────────────┐
│                                             │
│                                 0 / 500     │
└─────────────────────────────────────────────┘

Tip: Čím viac detailov uvediete, tým presnejšia bude analýza.
Môžete napísať napr. ako dlho trvá tento vzťah, čo hovorí zmluva,
alebo prečo ste si vybrali túto odpoveď.
```

---

## The 10 Questions

---

### Otázka 1 — Počet klientov

**Hlavná otázka:**
Koľko aktívnych klientov alebo odberateľov momentálne máte?

| Možnosť | Riziko |
|---------|--------|
| Viac ako troch, alebo mám aj iné príjmy popri podnikaní | LOW |
| Dvoch alebo troch | MEDIUM |
| Iba jedného — pracujem výlučne pre neho | HIGH |

**Context field prompt:**
*"Napr.: Ako dlho pracujete pre tohto klienta? Hľadáte aktívne ďalších? Máte vedľajšie príjmy?"*

**Legal mapping:** §1 ods. 2 — exclusivity is the strongest single indicator.
Inspectors start every audit with: "Komu ste fakturovali za posledných 12 mesiacov?"

---

### Otázka 2 — Pracovný čas

**Hlavná otázka:**
Kto určuje váš pracovný čas a rozvrh?

| Možnosť | Riziko |
|---------|--------|
| Sám si určujem kedy pracujem — záleží len na výsledku, nie na čase | LOW |
| Máme dohodnuté dni alebo rámcové hodiny, ale s určitou flexibilitou | MEDIUM |
| Klient mi určuje presné pracovné hodiny (napr. 9:00–17:00) | HIGH |

**Context field prompt:**
*"Napr.: Je to napísané v zmluve? Čo sa stane, ak príde neskoro alebo nebude dostupný? Je to skutočne flexibilné alebo len teoreticky?"*

**Legal mapping:** Working time set by employer (marker 5). Fixed hours are almost conclusive evidence.

---

### Otázka 3 — Miesto práce

**Hlavná otázka:**
Kde vykonávate väčšinu svojej práce?

| Možnosť | Riziko |
|---------|--------|
| Výlučne z vlastnej kancelárie, domu alebo coworkingu, ktorý si platím sám | LOW |
| Kombinácia — čiastočne u klienta, čiastočne z vlastných priestorov | MEDIUM |
| Takmer výlučne v kancelárii alebo priestoroch klienta | HIGH |

**Context field prompt:**
*"Napr.: Máte vlastný pracovný stôl u klienta? Kto platí za coworking alebo kanceláriu? Požaduje klient vašu fyzickú prítomnosť?"*

**Legal mapping:** Employer's workplace (marker 6). Own workspace = own business.

---

### Otázka 4 — Zariadenia a nástroje

**Hlavná otázka:**
Čie zariadenia a pracovné nástroje používate na výkon práce?

| Možnosť | Riziko |
|---------|--------|
| Výlučne vlastné zariadenia, vlastné softvérové licencie, vlastné náklady | LOW |
| Kombinácia — niečo moje, niečo od klienta | MEDIUM |
| Výlučne zariadenia a nástroje klienta (laptop, telefón, licencie...) | HIGH |

**Context field prompt:**
*"Napr.: Máte firemný laptop od klienta? Kto platí za softvérové licencie (Jira, GitHub, IDE)? Máte vlastné pracovné náklady, ktoré si odpisujete?"*

**Legal mapping:** Employer's means (marker 7). Own tools = entrepreneur's capital investment.

**AI note:** Software licenses in the client's name (corporate GitHub, Jira) alone are not decisive,
but in combination with other HIGH flags they strengthen the case for employment.

---

### Otázka 5 — Riadenie postupu práce

**Hlavná otázka:**
Kto riadi spôsob a postup vykonávania vašej práce (nie len výsledok)?

| Možnosť | Riziko |
|---------|--------|
| Klient definuje iba výsledok. Ako ho dosiahnem, metódy a postup — to je na mne. | LOW |
| Klient určuje rámec a štandardy, ja rozhodujem o konkrétnom postupe | MEDIUM |
| Klient mi určuje presný postup krok za krokom a schvaľuje každú fázu | HIGH |

**Context field prompt:**
*"Napr.: Musíte chodiť na denné stand-upy? Kto rozhoduje o technických riešeniach? Máte slobodu zvoliť si vlastné metódy? Kto schvaľuje váš postup?"*

**Legal mapping:** Following employer's instructions (marker 3) + subordination (marker 4).
Key legal distinction: contractor delivers a *result* (dielo), employee delivers *time under supervision*.

---

### Otázka 6 — Organizačná integrácia

**Hlavná otázka:**
Ste formálne alebo neformálne súčasťou organizačnej štruktúry klienta?

| Možnosť | Riziko |
|---------|--------|
| Nie — som externý dodávateľ bez akejkoľvek integrácie do ich organizácie | LOW |
| Čiastočne — mám prístup k ich systémom, ale nie som formálne zamestnanec | MEDIUM |
| Áno — som v org. schéme, mám firemný email s pracovnou pozíciou, som v internom direktóri | HIGH |

**Context field prompt:**
*"Napr.: Máte email @firmaklienta.sk? Ste uvedený v ich org. schéme alebo Slacku s pracovnou pozíciou? Navštevujú vás inšpektori práce ako zamestnanca?"*

**Legal mapping:** Subordination (marker 4). Org chart presence = integration = employment indicator.

**Red flag example:** `jan.novak@klient.sk` with title "Senior Developer" in email signature
is documentary evidence inspectors explicitly look for.

---

### Otázka 7 — Možnosť odmietnuť prácu

**Hlavná otázka:**
Môžete bez sankcií alebo bez poškodenia vzťahu odmietnuť konkrétne zadanie alebo úlohu?

| Možnosť | Riziko |
|---------|--------|
| Áno — odmietnutie konkrétnej úlohy je bežná a akceptovaná vec, stalo sa to | LOW |
| Teoreticky áno, ale prakticky by to závažne poškodilo vzťah s klientom | MEDIUM |
| Nie — musím vykonať každú úlohu, ktorú mi zadajú, inak by to malo následky | HIGH |

**Context field prompt:**
*"Napr.: Čo hovorí zmluva o odmietnuť zadania? Malo sa niekedy stať, že ste odmietli a čo sa stalo? Existujú zmluvné penále za odmietnutie?"*

**Legal mapping:** Subordination (marker 4). Inability to refuse = employee, not contractor.

---

### Otázka 8 — Štruktúra odmeny

**Hlavná otázka:**
Ako je štruktúrovaná vaša odmena od tohto klienta?

| Možnosť | Riziko |
|---------|--------|
| Projektovo alebo po odovzdaní diela — výška závisí od toho, čo som reálne dodal | LOW |
| Mesačná fakturácia, ale výška závisí od skutočne odpracovaného času alebo dodaného obsahu | MEDIUM |
| Pevná mesačná suma, rovnaká každý mesiac, bez ohľadu na objem dodanej práce | HIGH |

**Context field prompt:**
*"Napr.: Fakturujete rovnakú sumu každý mesiac? Ako dlho? Závisí výška faktúry od toho, čo reálne dodate? Máte hodinové sadzby alebo projektovú cenu?"*

**Legal mapping:** Salary-like payment = employment indicator. Inspectors compare bank statements
to salary patterns (same amount, same day each month).

---

### Otázka 9 — Trvanie a exkluzivita vzťahu

**Hlavná otázka:**
Ako dlho spolupracujete s týmto klientom a je to exkluzívne?

| Možnosť | Riziko |
|---------|--------|
| Menej ako rok, alebo paralelne pracujem pre viacero klientov | LOW |
| 1 až 2 roky, prevažne jeden klient | MEDIUM |
| Viac ako 2 roky a prakticky výlučne pre tohto klienta | HIGH |

**Context field prompt:**
*"Napr.: Kedy ste začali spolupracovať? Mali ste v tomto období aj iných klientov? Čo bráni tomu, aby ste mali ďalších klientov (zmluvne alebo prakticky)?"*

**Legal mapping:** Duration + exclusivity together are the strongest combined signal.
A 3+ year exclusive relationship is the highest-priority audit target.

---

### Otázka 10 — Podnikateľské riziko a náklady

**Hlavná otázka:**
Nesie vaše podnikanie vlastné podnikateľské riziká a náklady?

| Možnosť | Riziko |
|---------|--------|
| Áno — mám vlastné vybavenie, vlastné poistenie, kanceláriu alebo coworking a znášam riziko nezaplatenej faktúry | LOW |
| Minimálne — nejaké náklady mám, ale je to zanedbateľné | MEDIUM |
| Nie — nemám žiadne vlastné podnikateľské náklady ani obchodné riziko | HIGH |

**Context field prompt:**
*"Napr.: Čo si odpisujete ako firemné náklady? Máte vlastné poistenie (zodpovednosť, cyber)? Stalo sa vám, že klient nezaplatil? Aké máte ročné firemné náklady?"*

**Legal mapping:** Entrepreneurial risk (marker 2). True contractors invest capital and risk non-payment.
Employees don't. Absence of any business costs is a major red flag.

---

## Final Context Question (Paid Tier Only)

After all 10 questions, one final open field:

**Slovak:**
*"Všeobecný kontext vašej situácie (nepovinné, ale odporúčané):"*

*"Máte možnosť opísať akékoľvek ďalšie okolnosti vášho pracovného vzťahu, ktoré by nám pomohli lepšie pochopiť vašu situáciu. Napr.: typ zmluvy, história vzťahu, čo vám hovoril váš účtovník, prečo uvažujete nad rizikami, špecifické obavy..."*

Character limit: 1,500 znakov.

---

## Basic Scoring Algorithm (Free Tier Only)

The free tier uses simple rule-based scoring. The AI doesn't see the answers.

```typescript
type AnswerLevel = 'LOW' | 'MEDIUM' | 'HIGH';

const weights: Record<AnswerLevel, number> = {
  HIGH: 3,
  MEDIUM: 1,
  LOW: 0
};

function calculateBasicScore(answers: AnswerLevel[]): {
  score: number;
  riskLevel: 'NIZKE' | 'STREDNE' | 'VYSOKE';
  highCount: number;
  triggeredFactors: number[];
} {
  const highCount = answers.filter(a => a === 'HIGH').length;
  const score = answers.reduce((sum, a) => sum + weights[a], 0);
  const triggeredFactors = answers
    .map((a, i) => ({ q: i + 1, level: a }))
    .filter(({ level }) => level !== 'LOW')
    .map(({ q }) => q);

  // Immediate VYSOKE if 3+ HIGH flags (combination rule — mirrors legal doctrine)
  const riskLevel =
    highCount >= 3 || score >= 8 ? 'VYSOKE' :
    score >= 4 ? 'STREDNE' : 'NIZKE';

  return { score, riskLevel, highCount, triggeredFactors };
}
```

---

## AI Assessment — What Claude Receives (Paid Tier)

```typescript
interface AssessmentPayload {
  answers: Array<{
    questionNumber: number;
    questionText: string;     // full Slovak question text
    selectedOption: 'LOW' | 'MEDIUM' | 'HIGH';
    selectedOptionText: string; // exact Slovak text of the chosen option
    userContext: string;        // free-text, may be empty
  }>;
  generalContext: string;       // final open-ended field
  additionalInfo: {
    contractType: 'zmluva_o_dielo' | 'licencna_zmluva' | 'ina' | 'neviem';
    legalStructure: 'zivnostnik' | 'sro' | 'nezregistrovany';
    sector: 'it_software' | 'dizajn' | 'marketing' | 'ine';
  };
}
```

The AI system prompt includes:
- Full text of relevant §§ (§1 Zákonník práce, §6 ZDP for licenčná zmluva)
- 2026 inspection criteria and common audit patterns
- Instructions to reference the user's own words where relevant
- Instructions to flag specific phrases/sentences in user text that would be problematic evidence
- Output format (9 sections as defined in F2)

---

## Pre-fill from Basic Score

When the user clicks "Get AI Assessment" from the free results page, their multiple-choice
answers are pre-filled into the paid questionnaire. They only need to add context text.

This makes the conversion frictionless: they've already done the hard part.
