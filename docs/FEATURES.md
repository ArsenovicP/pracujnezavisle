# Feature Specification — PracujNezávisle.sk

Simple product. One questionnaire, two paid products.

---

## Pricing

| Product | Price | What you get |
|---------|-------|-------------|
| Questionnaire | **Free** | Answer all 10 questions with context — no payment required |
| AI Assessment | **€9.99** | Full AI analysis + personalized action plan |
| AI Assessment + Contract Review | **€19.99** | Both products (save €5) |
| Contract Review (add-on after assessment) | **€14.99** | Available after assessment |

**One-time payments only. No subscription.**

---

## F1 — Questionnaire (Free)

### Description
10 questions. Every question has a multiple-choice answer AND an optional free-text context field.
No login. No payment. No basic vs. premium split — all questions are accessible to everyone.

The questionnaire is the **intake form**. The paid product is the **AI analysis** of those answers.
Don't generate any AI output until after payment — no wasted API credits.

### Question structure
Each question:
```
[Question text in Slovak]

○ Option A (maps to LOW risk)
○ Option B (maps to MEDIUM risk)  
○ Option C (maps to HIGH risk)

Opíšte vašu situáciu bližšie (nepovinné):
┌──────────────────────────────────────────┐
│                                          │  ← 500 char limit
└──────────────────────────────────────────┘
Čím viac detailov, tým presnejšia analýza.
```

After all 10 questions, one final open field (1,500 chars):
> *"Je niečo ďalšie o vašom pracovnom vzťahu, čo by sme mali vedieť?"*

### After last question
Show a summary screen:
- "10 otázok zodpovedaných" (+ "X s dodatočným kontextom" if they wrote text)
- CTA to pricing screen — **do not show any risk score or hints about the result**
- The result is the paid product; don't give it away before payment

### Session handling
- Answers stored in `localStorage` so the user can leave and come back
- Also saved server-side (anonymous UUID) as soon as the first question is answered
- Server-side session expires in 24 hours if no payment is made, then deleted

### Analytics events
Track server-side (not in browser):
- `questionnaire_started` — when Q1 is first answered
- `question_answered` — each question (Q number + whether context was added)
- `questionnaire_completed` — when final submit is clicked
- `pricing_viewed` — when pricing screen is shown

---

## F2 — AI Assessment (€9.99)

### Description
Claude reads all 10 answers (choice + context text) and the final general context field,
then produces a thorough personalized risk analysis and action plan.

**Report generated ONLY after payment confirmation via Stripe webhook.**
No speculative generation. No partial results shown before payment.

### Report sections
1. **Celkové hodnotenie** — risk level (Nízke/Stredné/Vysoké) + one-paragraph summary referencing their specific situation
2. **Analýza rizikových faktorov** — for each factor they triggered:
   - What it means legally (§ citation)
   - How their specific situation (from their text) affects the risk level
   - What inspectors look for in this area
3. **Čo vo váš prospech** — positive factors they mentioned, why they help
4. **Červené vlajky** — specific phrases from their own text that are problematic evidence (e.g., "musím byť v kancelárii od 9:00" — this exact sentence in an email would be used against them)
5. **Konkrétny akčný plán** — steps ranked by impact:
   - What to change in the work arrangement
   - What to start documenting
   - What to stop writing in emails/Slack
   - What to add or remove from their contract
6. **Licenčná zmluva** — is IP licensing a viable structure for them? Based on their actual situation.
7. **Riziko po zmenách** — estimated risk level if they implement all recommendations
8. **Kedy ísť k právnikovi** — honest: for high-risk cases, say clearly that a lawyer is needed
9. **Relevantné zákony** — §§ cited, full text of the key paragraphs for reference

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
Show legal disclaimer (F5) again.
Upsell: Účtomat Platform.

---

## F4 — Analytics

### What to track
Every meaningful user action, server-side (no cookies, no browser tracking).

| Event | When | Data stored |
|-------|------|------------|
| `session_created` | Q1 first answered | anonymous UUID, timestamp, source (UTM if present) |
| `question_answered` | Each question | Q number, answer level (LOW/MED/HIGH), has_context (bool) |
| `questionnaire_completed` | Final submit | total questions, questions with context count |
| `pricing_viewed` | Pricing screen shown | — |
| `checkout_initiated` | Stripe checkout clicked | product (assessment/bundle/contract) |
| `payment_success` | Stripe webhook confirmed | product, amount |
| `report_generated` | After Claude responds | product, generation time ms |
| `report_viewed` | GET /api/report/:token | — |
| `pdf_downloaded` | PDF download button | — |
| `contract_upsell_shown` | After assessment report | — |
| `contract_upsell_clicked` | User clicks add-on | — |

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
