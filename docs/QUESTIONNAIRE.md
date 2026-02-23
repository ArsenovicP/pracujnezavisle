# Questionnaire Design — Závislostný Check

## Legal Basis

The questionnaire maps directly to the legal definition of **závislá práca** under:

- **§1 ods. 2 Zákonníka práce** (Zákon č. 311/2001 Z.z.) — definition of dependent work
- **2026 amendment** — tightened criteria, introduced "substance over form" principle
- **Inšpektorát práce** published audit guidelines (2025/2026)
- **Atlas Group / SKDP practical interpretation** (widely used by practitioners)

> Závislá práca = práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa a podriadenosti zamestnanca,
> osobne zamestnancom pre zamestnávateľa, podľa pokynov zamestnávateľa, v jeho mene, v pracovnom čase
> určenom zamestnávateľom.

The 7 classic markers from legal doctrine:
1. Personal performance (osobne)
2. For and in the name of the employer (v jeho mene, pre zamestnávateľa)
3. Under the employer's instructions (podľa pokynov)
4. Subordination relationship (podriadenosť)
5. Working time set by employer (pracovný čas)
6. At employer's workplace (na pracovisku)
7. Using employer's means/equipment (prostriedkami zamestnávateľa)

---

## Question Design

Each question maps to one or more legal markers. The answers are scored LOW (0) / MEDIUM (1) / HIGH (3).

---

### Q1: Počet klientov
**Slovak:** Koľko aktívnych klientov/odberateľov momentálne máte?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Iba jedného — výlučne pre neho pracujem | HIGH (3) | Marker 2: works exclusively for one party |
| Dvoch alebo troch | MEDIUM (1) | Partial exclusivity |
| Viac ako troch, alebo mám aj iné príjmy | LOW (0) | Independence demonstrated |

**Why it matters:** Exclusive single-client relationships are the #1 indicator auditors look for.
Inspectors often start by asking "Who else do you invoice?"

---

### Q2: Určovanie pracovného času
**Slovak:** Kto určuje váš pracovný čas a rozvrh?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Klient mi určuje presné hodiny (napr. 9:00–17:00) | HIGH (3) | Marker 5: working time set by employer |
| Máme dohodnuté dni/hodiny, ale s určitou flexibilitou | MEDIUM (1) | Partial |
| Sám si určujem kedy pracujem, záleží len na výsledku | LOW (0) | True independence |

**Why it matters:** Fixed working hours is one of the most scrutinized factors. "Musíte byť tu od 9 do 5"
is almost always evidence of employment.

---

### Q3: Miesto výkonu práce
**Slovak:** Kde vykonávate väčšinu práce?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Takmer výlučne v kancelárii alebo priestoroch klienta | HIGH (3) | Marker 6: at employer's workplace |
| Kombinujem — čiastočne u klienta, čiastočne z domu | MEDIUM (1) | Partial |
| Výlučne z vlastnej kancelárie, domu alebo coworkingu | LOW (0) | Own workplace = independence |

---

### Q4: Zariadenia a nástroje
**Slovak:** Čie zariadenia a pracovné nástroje používate?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Výlučne zariadenia a nástroje klienta (laptop, telefón, software licencie...) | HIGH (3) | Marker 7: employer's means |
| Kombinácia — niečo moje, niečo klientovo | MEDIUM (1) | Partial |
| Výlučne vlastné zariadenia, vlastné licencie, vlastné náklady | LOW (0) | Own equipment = true contractor |

**Note:** Software licenses in the client's name (e.g., corporate Jira, company GitHub) alone don't
automatically trigger this — but combined with other HIGH flags it's significant.

---

### Q5: Riadenie spôsobu práce
**Slovak:** Kto riadi spôsob (postup) vykonávania vašej práce?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Klient mi určuje presný postup, schvaľuje každý krok | HIGH (3) | Marker 3+4: instructions + subordination |
| Klient určuje rámec a cieľ, ja rozhodujem o postupe | MEDIUM (1) | Partial autonomy |
| Klient definuje iba výsledok. Ako ho dosiahnem je na mne. | LOW (0) | True contractor delivers result, not time |

**Why it matters:** The legal distinction is: contractor delivers a *result* (dielo), employee delivers
*time and effort under supervision*. "Tell me what to build" ≠ "Tell me how to build it step by step."

---

### Q6: Organizačná štruktúra
**Slovak:** Ste formálne alebo neformálne súčasťou organizačnej štruktúry klienta?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Áno — som v org. schéme, používam firemný email s pracovnou pozíciou, som v direktóri | HIGH (3) | Marker 4: subordination, integration |
| Čiastočne — mám prístup k systémom ale nie som formálne zamestnanec | MEDIUM (1) | Partial |
| Nie — som externý dodávateľ bez integrácie do org. štruktúry | LOW (0) | Clear contractor status |

**Practical note:** Having `jan.novak@firmaklienta.sk` email with "Senior Developer" in the email
signature is a major red flag during audits.

---

### Q7: Možnosť odmietnuť prácu
**Slovak:** Môžete bez sankcií odmietnuť konkrétne zadanie alebo úlohu?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Nie — musím vykonať každú úlohu, ktorú mi zadajú | HIGH (3) | Marker 3+4: instructions + subordination |
| Teoreticky áno, ale prakticky by to poškodilo vzťah | MEDIUM (1) | De facto cannot refuse |
| Áno — odmietnutie konkrétnej úlohy je bežná a akceptovaná vec | LOW (0) | True independence |

**Why it matters:** An employee cannot refuse work orders (within reason). A contractor can say
"that's not in our contract scope." The practical reality matters more than what the contract says.

---

### Q8: Spôsob platby
**Slovak:** Ako je štruktúrovaná vaša odmena?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Pevná mesačná suma, rovnaká každý mesiac, bez ohľadu na objem práce | HIGH (3) | Salary-like = employment indicator |
| Mesačná fakturácia, ale výška závisí od skutočne vykonanej práce | MEDIUM (1) | Partial |
| Projektovo, po odovzdaní diela alebo nepravidelne | LOW (0) | True contractor payment structure |

**Note:** Invoicing every month for the same amount is functionally identical to a salary.
Inspectors use bank statements as evidence.

---

### Q9: Trvanie a exkluzivita vzťahu
**Slovak:** Ako dlho pracujete pre tohto klienta a je to exkluzívne?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Viac ako 2 roky, prakticky výlučne pre neho | HIGH (3) | Long-term exclusivity = key indicator |
| 1–2 roky, prevažne jeden klient | MEDIUM (1) | Growing risk with time |
| Menej ako rok alebo mám viacero aktívnych klientov | LOW (0) | Time + diversity = lower risk |

**Why it matters:** Duration + exclusivity together are the strongest combined signal. A 3-year
exclusive relationship that looks like a job IS a job in the eyes of inspectors.

---

### Q10: Vlastné podnikateľské riziká a náklady
**Slovak:** Nesie vaše podnikanie vlastné podnikateľské riziká a náklady?

| Option | Score | Legal mapping |
|--------|-------|--------------|
| Nie — nemám žiadne vlastné náklady ani obchodné riziko | HIGH (3) | Marker 2: business on behalf of employer |
| Minimálne — nejaké náklady mám, ale je to zanedbateľné | MEDIUM (1) | Partial |
| Áno — vlastné vybavenie, poistenie, kancelária, riziko nezaplatenej faktúry | LOW (0) | True entrepreneur bears risk |

**Why it matters:** A true contractor invests capital and risks not getting paid. An employee doesn't.
This is the "entrepreneurial risk" test.

---

## Scoring Algorithm

```typescript
type Answer = 'HIGH' | 'MEDIUM' | 'LOW';

const weights = {
  HIGH: 3,
  MEDIUM: 1,
  LOW: 0
};

function calculateScore(answers: Answer[]): {
  score: number;
  riskLevel: 'NIZKE' | 'STREDNE' | 'VYSOKE';
  highCount: number;
} {
  const highCount = answers.filter(a => a === 'HIGH').length;
  const score = answers.reduce((sum, a) => sum + weights[a], 0);

  let riskLevel: 'NIZKE' | 'STREDNE' | 'VYSOKE';

  // Immediate VYSOKE if 3+ HIGH flags (combination rule)
  if (highCount >= 3) {
    riskLevel = 'VYSOKE';
  } else if (score >= 8) {
    riskLevel = 'VYSOKE';
  } else if (score >= 4) {
    riskLevel = 'STREDNE';
  } else {
    riskLevel = 'NIZKE';
  }

  return { score, riskLevel, highCount };
}
```

---

## Risk Level Descriptions

### 🟢 NÍZKE RIZIKO (0–3 points)
**Slovak copy:**
"Váš freelance vzťah vykazuje znaky skutočnej podnikateľskej samostatnosti. Na základe vašich odpovedí
neidentifikujeme výrazné riziko reklasifikácie na závislú prácu. Odporúčame naďalej udržiavať tieto
charakteristiky a dokumentovať svoju nezávislosť."

Free report includes: all 10 factor assessments + what you're doing right + what to watch.

### 🟡 STREDNÉ RIZIKO (4–7 points)
**Slovak copy:**
"Váš pracovný vzťah vykazuje niektoré znaky závislej práce. Štát cielene kontroluje práve takéto
prípady. Existuje reálne riziko, že pri kontrole inšpektorátu práce bude váš vzťah prehodnotený.
Odporúčame prijať konkrétne kroky na zníženie rizika."

Paywall: "Zistite presne, čo musíte zmeniť — €9.99"

### 🔴 VYSOKÉ RIZIKO (8+ points alebo 3× HIGH)
**Slovak copy:**
"Váš pracovný vzťah vykazuje viacero závažných znakov závislej práce. Pri kontrole inšpektorátu práce
hrozí reklasifikácia, doplatky odvodov a pokuty. Odporúčame okamžite prijať opatrenia."

Paywall: "Získajte váš osobný akčný plán teraz — €9.99" (stronger urgency)

---

## Additional Context Questions (shown after main questionnaire)

These are collected to improve the AI-generated report quality. Not scored.

1. **Typ zmluvy:** Zmluva o dielo / Licenčná zmluva / Iná / Neviem
2. **Právna forma:** Živnostník (SZČO) / s.r.o. / Nie som registrovaný
3. **Máte svoju zmluvu k dispozícii?** Áno / Nie (→ upsell for contract review)
4. **Sektor:** IT/softvér / Dizajn / Marketing / Iné (helps personalize advice)
