# Feature Specification — PracujNezávisle.sk

Simple product. One questionnaire, two paid products. No "AI" in user-facing copy.

---

## Pricing

| Product | User-facing name | Price |
|---------|-----------------|-------|
| Steps 1–3 | Hodnotenie rizika | **Free** |
| Full analysis + action plan | Kompletná analýza | **€9.99** |
| Analysis + contract review | Analýza + Kontrola zmluvy | **€19.99** |
| Contract review add-on | Kontrola zmluvy | **€14.99** |

**One-time payments only. No subscription. Never say "AI" in UI copy.**

---

## F1 — Step 1: Quick Choice Questionnaire (Free)

### Description
10 multiple-choice questions. One per screen. No text fields. Fast (~2 min).
User just clicks an answer and moves to the next question.
No login, no payment, no account.

### Question structure (Step 1)
```
[Question text in Slovak]

○ Option A                    ← maps to LOW risk internally
○ Option B                    ← maps to MEDIUM risk internally
○ Option C                    ← maps to HIGH risk internally

[Back]          [Ďalej →]     Progress: 3 / 10
```

### Session handling
- Each answer saved to `localStorage` immediately
- Also synced server-side (anonymous UUID, created on Q1 answer)
- User can go back and change answers
- If they close and return: answers restored from `localStorage`

### Analytics events
- `step1_started` — Q1 first answered
- `step1_q_answered` — per question (Q number, answer level, no PII)
- `step1_completed` — Q10 answered

---

## F2 — Step 2: Free Preliminary Evaluation (Free)

### Description
Immediately after Step 1, show a rule-based evaluation of their multiple-choice answers.
Creates urgency for VYSOKÉ/STREDNÉ, soft reassurance for NÍZKE.

### Never say "AI" anywhere on this screen (or anywhere in the product UI).
Use: "analýza", "hodnotenie", "správa", "váš plán", "naša analýza"

### 🔴 VYSOKÉ RIZIKO — copy and UX

**Headline:** `🔴 Identifikovali sme [X] závažných rizikových faktorov`

**Body:**
> Bez podrobnejších informácií o vašej situácii nie je možné pripraviť
> konkrétne riešenia ani odporúčania.
>
> Opísanie každého faktora je **nevyhnutný krok** pred prípravou
> vášho osobného akčného plánu.

**CTA:** `Opísať situáciu a získať riešenie →` — large, red button
**No skip option shown.** User must click the CTA to continue.

---

### 🟡 STREDNÉ RIZIKO — copy and UX

**Headline:** `🟡 Identifikovali sme [X] rizikových faktorov`

**Body:**
> Váš prípad je na hranici — detaily rozhodnú, či potrebujete okamžité kroky.
>
> Opíšte každú odpoveď podrobnejšie, aby sme vedeli presne
> posúdiť vašu situáciu a navrhnúť, čo treba zmeniť.

**CTA:** `Pokračovať na podrobnú analýzu →` — large, orange button
**No skip option shown prominently.**

---

### 🟢 NÍZKE RIZIKO — copy and UX

**Headline:** `🟢 Vaše odpovede naznačujú nízke riziko`

**Body:**
> To je dobrá správa. Váš pracovný vzťah nevykazuje výrazné znaky závislej práce.
>
> Ak chcete hlbšiu analýzu a konkrétne odporúčania ako si tento stav
> udržať do budúcna, môžete pokračovať.

**Primary CTA:** `Chcem hlbšiu analýzu →` — smaller, green, less prominent
**Secondary link:** `Preskočiť na výber hodnotenia` — plain text link, below the button

Step 3 is shown for NÍZKE but framed as optional. Pricing still shown — convert them, just with less urgency.

### Analytics events
- `step2_viewed` — with preliminary risk level (NIZKE/STREDNE/VYSOKE)

---

## F3 — Step 3: Detail Form (Free)

### Description
Single scrollable page. Shows all 10 questions with the user's chosen answer highlighted,
and a text field under each for them to describe their specific situation.

This is the context-gathering step. The more they write, the better the správa.

### Page structure
For each of the 10 questions:
```
── Otázka 1: Počet klientov ──────────────────────
✅ Vaša odpoveď: Iba jedného — výlučne pre neho pracujem

Opíšte svoju situáciu bližšie (nepovinné):
┌──────────────────────────────────────────────┐
│                                              │  ← 500 chars
└──────────────────────────────────────────────┘
Napr.: Ako dlho? Hľadáte ďalších klientov?
──────────────────────────────────────────────
```

After all 10, one final field:
```
── Všeobecný kontext ──────────────────────────
Je niečo ďalšie o vašom pracovnom vzťahu,
čo by sme mali vedieť?
┌──────────────────────────────────────────────┐
│                                              │  ← 1500 chars
└──────────────────────────────────────────────┘
```

Submit button: **"Pokračovať na výber hodnotenia →"**

### Notes
- Text fields are always optional — user can leave all blank and submit
- Encourage completion: *"Vyplnili ste X z 10 polí — čím viac detailov, tým presnejšia analýza"* (live counter)
- All text saved to server on submit (not as they type — one save on submit)
- For 🔴 VYSOKÉ / 🟡 STREDNÉ: user arrives here without a skip option — they're already committed
- For 🟢 NÍZKE: user may have used the skip link on Step 2 and gone directly to the pricing screen

### Analytics events
- `step3_started` — page viewed
- `step3_completed` — submitted (with count of non-empty context fields 0–11)
- `step3_skipped` — user used NÍZKE skip link directly to pricing

---

## F4 — Pricing Screen (differentiated by risk level)

### VYSOKÉ / STREDNÉ — urgent framing
- Headline: *"Vaše hodnotenie je pripravené. Získajte váš osobný akčný plán."*
- Show triggered factors again as reminder of the problem
- **Recommended (highlighted):** Analýza + Kontrola zmluvy — €19.99
- Secondary: Len analýza — €9.99
- No "skip" or "later" option

### NÍZKE — softer framing
- Headline: *"Chcete mať väčší pokoj mysle? Nechajte nás pozrieť sa hlbšie."*
- Subtext: *"Nízke riziko neznamená nulové riziko — inšpektori sa pozerajú na reálnu zmluvu a správanie, nie na dotazník."*
- Recommend **Analýza + Kontrola zmluvy — €19.99** as most useful for NÍZKE (the contract is what they should check)
- Secondary: Len analýza — €9.99
- Email capture link: *"Chcem dostať zhrnutie emailom"* — captures email, sends summary, future re-engagement

---

## F5 — Kompletná analýza (€9.99)

### Description
Our system analyzes all 10 answers (choice + context text) and the general context field,
then produces a thorough personalized risk analysis and action plan.
**Never call it "AI" in user-facing copy.**

**Report generated ONLY after payment confirmation via Stripe webhook.**
No speculative generation. No partial results shown before payment.

### Report sections
1. **Celkové hodnotenie** — risk level + one-paragraph summary referencing their specific answers
2. **Analýza rizikových faktorov** — for each triggered factor:
   - Legal meaning (§ citation from §1 ods. 2 ZP)
   - How their specific situation affects the risk (references their text)
   - What inspectors specifically look for in this area
3. **Čo je vo váš prospech** — positive factors they mentioned, why they help
4. **Červené vlajky** — specific phrases from their own answers that would be used as evidence against them in an inspection (e.g., if they wrote "chodím od 9 do 17" — flag this exact text)
5. **Konkrétny akčný plán** — ranked by impact:
   - Work arrangement changes
   - What to start documenting immediately
   - What to stop writing in emails/Slack/Jira
   - Contract changes to make
6. **Licenčná zmluva** — is IP licensing suitable for their situation? Based on what they described.
7. **Riziko po zmenách** — estimated new risk level after implementing recommendations
8. **Stratégia obrany** *(Defence strategy)* — see below
9. **Kedy ísť k právnikovi** — honest assessment; for extreme cases, say clearly: "Toto vyžaduje advokáta pred ďalšou faktúrou"
10. **Relevantné právne citácie** — all cited §§ in one place for reference

### Section 8 — Stratégia obrany (Defence Strategy)

Unique feature. Prepares the user for an actual Inšpektorát práce visit.

**Personalised to their specific risk profile** — not generic advice.

Contents:
- **Dokumenty, ktoré majte pripravené** — specific checklist based on their answers (e.g., if they said they use own equipment: "Nákupné doklady na laptop z [rok], odpisová karta...")
- **Typické otázky inšpektora a ako odpovedať** — the standard questions inspectors ask, with safe phrasing tailored to their situation
- **Čo nehovoriť** — specific phrases to avoid based on their described situation (e.g., if they mentioned "pevné hodiny": advice to reframe this going forward)
- **Vaše práva počas kontroly** — can have a lawyer present, not obligated to answer immediately, right to read protocols before signing
- **Čo robiť po kontrole** — appeal process, timelines, when to escalate

> *Táto sekcia je informačná. Pri skutočnej kontrole konzultujte s advokátom.*

### After report is shown
Immediately below the report, show the **post-assessment nudge**:

```
┌─────────────────────────────────────────────────────────────┐
│  ⚠️  Toto hodnotenie vás nechráni pred kontrolou.           │
│                                                             │
│  Vychádza z vašich odpovedí — nie z vašej skutočnej zmluvy. │
│  Inšpektori sa pozerajú na zmluvu ako prvé.                 │
│                                                             │
│  Pre vyššiu istotu nechajte skontrolovať aj vašu zmluvu.    │
│  [Nahrať zmluvu — €14.99]                                   │
└─────────────────────────────────────────────────────────────┘
```

### Legal disclaimer (shown prominently after every paid report)
See F5 — Legal Disclaimer.

### Delivery
- Shown on screen immediately after generation (~20–30 seconds loading)
- PDF download button
- Emailed to address from Stripe checkout
- Accessible via unique token link for 90 days

---

## F3 — Contract Review (€14.99 standalone / included in bundle)

### Description
User uploads their contract (zmluva). Claude reads the full text and produces a section-by-section
analysis identifying risky clauses, safe clauses, and missing protections — with rewording suggestions.

### Trigger points
1. User purchased the **bundle (€19.99)** — upload form shown immediately after assessment
2. User purchased **assessment only (€9.99)** — nudge shown after report, add-on for €14.99
3. User wants **contract review only** (no assessment) — available from pricing screen too

### File requirements
- Formats: PDF (text-based), DOCX
- Max size: 10 MB
- Scanned PDFs (image-based): show error, ask for text version or DOCX
- File is deleted from server immediately after report generation

### Report sections
1. **Celkové hodnotenie zmluvy** — verdict + summary
2. **Klauzuly po klauzulách:**
   - ✅ Chráni vašu nezávislosť
   - ⚠️ Nejasná — môže byť interpretovaná oboma smermi
   - ❌ Problematická — naznačuje závislú prácu
3. **Návrhy na prepis** — for each ⚠️ and ❌: original wording → suggested replacement
4. **Chýbajúce ochranné klauzuly** — what's missing that would help:
   - Právo odmietnuť zadanie
   - Vlastné zariadenia
   - Viacero klientov povolených
   - Výsledok, nie čas
   - Žiadna exkluzivita
5. **Záver a prioritné zmeny** — top 3 actions

### After contract report
Show legal disclaimer (F8) again.
Email capture: *"Chcete byť upozornení ak sa zákon zmení?"* — re-engagement list only.
No upsell to other products (none exist yet).

---

## F4 — Analytics

### What to track
Every meaningful user action, server-side only (no cookies, no browser JS trackers, GDPR-compliant).

| Event | When | Data stored |
|-------|------|------------|
| `page_view` | Landing page visit | anonymous UUID, referrer, UTM params if present |
| `cta_click` | Start button clicked | — |
| `step1_started` | Q1 answered | anonymous session UUID |
| `step1_q_answered` | Each question | Q number, answer level (LOW/MED/HIGH) |
| `step1_completed` | Q10 answered | — |
| `step2_viewed` | Preliminary result shown | preliminary risk level |
| `step3_started` | Detail form opened | — |
| `step3_completed` | Detail form submitted | count of non-empty context fields (0–11) |
| `pricing_viewed` | Pricing screen shown | — |
| `checkout_initiated` | Stripe checkout clicked | product (assessment / bundle / contract) |
| `payment_success` | Stripe webhook confirmed | product, amount in cents |
| `report_generated` | Claude response received | generation time ms |
| `report_viewed` | Report page loaded | — |
| `pdf_downloaded` | PDF download clicked | — |
| `upsell_shown` | Contract nudge shown | — |
| `upsell_clicked` | User clicks add-on | — |

### Dashboard (simple — v1)
A single admin page (`/admin` — password protected) showing:
- Funnel: started → completed → pricing viewed → paid
- Conversion rates at each step
- Revenue today / this week / this month
- Which product people choose (assessment vs. bundle)
- Questions with most HIGH answers (tells you which risks are most common)
- Context field completion rate (how many people actually write text)

### Privacy
- No names, emails, or PII in analytics events
- Events linked only to anonymous session UUID
- Compliant with GDPR (no consent needed for server-side analytics with no PII)

---

## F5 — Legal Disclaimer

### Where shown
1. On the **pricing screen** — before payment (small text, link to full disclaimer)
2. **Prominently** after every paid report — must be seen before the report content
3. In **every email** containing a report
4. In the **footer** of the site at all times

### Disclaimer text (Slovak + English)

**Slovak:**
```
DÔLEŽITÉ UPOZORNENIE — INFORMAČNÝ NÁSTROJ

Tento nástroj poskytuje výlučne informačný obsah na základe vami zadaných odpovedí.
Neposkytuje právne poradenstvo, daňové poradenstvo ani žiadny iný druh odborného poradenstva.

Výsledky hodnotenia vychádzajú z informácií, ktoré ste zadali sami, a nemôžu zohľadňovať 
všetky okolnosti vašej konkrétnej situácie. Presnosť hodnotenia závisí od správnosti 
a úplnosti vami poskytnutých informácií.

Toto hodnotenie:
• NEZARUČUJE, že váš pracovný vzťah nebude klasifikovaný ako závislá práca
• NEZAHRŇUJE právnu analýzu vašich konkrétnych zmluvných dokumentov (pokiaľ ste ich nenahrali)
• NENAHRÁDZA konzultáciu s licencovaným advokátom alebo daňovým poradcom
• NIE JE záväzným právnym stanoviskom

Spoločnosť [Názov spoločnosti], prevádzkovateľ tejto platformy, nezodpovedá za žiadne 
priame ani nepriame škody, pokuty, doplatky odvodov ani iné sankcie, ktoré vám môžu 
vzniknúť v dôsledku spoliehania sa na výsledky tohto hodnotenia.

Pre záväzné právne stanovisko k vašej konkrétnej situácii sa poraďte s:
• Licencovaným advokátom (advokat.sk)
• Daňovým poradcom (komora.sk — Slovenská komora daňových poradcov)
```

**English (shown below Slovak):**
```
IMPORTANT NOTICE — INFORMATIONAL TOOL ONLY

This tool provides informational content only based on your self-reported answers.
It does not constitute legal advice, tax advice, or any other form of professional advice.

Results are based solely on information you provided and cannot account for all circumstances 
of your specific situation. The accuracy of the assessment depends on the completeness and 
correctness of your responses.

This assessment does NOT guarantee that your work arrangement will not be classified as 
dependent employment, does NOT replace consultation with a licensed lawyer or tax advisor, 
and is NOT a binding legal opinion.

[Company name] accepts no liability for any fines, back-payments, or penalties arising 
from reliance on this assessment.
```

### Terms of Service key clauses
(Full ToS document to be drafted separately — these are the mandatory clauses)

1. **Nature of service:** Information only, not legal advice
2. **User responsibility:** User is responsible for verifying information with qualified professionals
3. **No guarantee:** We do not guarantee any legal outcome
4. **Limitation of liability:** Company's liability limited to the amount paid for the service
5. **Accuracy of input:** User warrants that answers provided are accurate to the best of their knowledge
6. **Refund policy:** Due to the digital/AI nature of the product, no refunds after report generation
7. **GDPR:** Data handling as per Privacy Policy

---

## F6 — Stripe Payment

- Hosted Stripe Checkout (no card data on our servers)
- 3 products: `assessment` (€9.99), `bundle` (€19.99), `contract_addon` (€14.99)
- Session metadata: anonymous session UUID (links payment to questionnaire answers)
- Webhook: `checkout.session.completed` → trigger report generation
- VAT: Stripe Tax auto-handles Slovak VAT (21% for digital services)
- No account required — email collected by Stripe during checkout

---

## F7 — Email Delivery

- Provider: Resend
- From: `noreply@pracujnezavisle.sk`
- Sent: immediately after report generation
- Content: report summary + full report as HTML email + PDF attachment
- Subject: `Vaše hodnotenie závislej práce — PracujNezávisle.sk`
- Report accessible via link for 90 days

---

## F8 — GDPR & Data

- Questionnaire answers: anonymous UUID, 24h expiry if unpaid, 90 days if paid
- Uploaded contracts: deleted immediately after report generation — never stored
- Email: stored only in reports table, 90-day auto-delete
- No cookies except session (essential, no consent needed)
- Privacy policy and cookie notice in Slovak on the site
