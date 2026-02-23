# Feature Specification — PracujNezávisle.sk

Features are tagged by version: **[MVP]** = launch, **[v2]** = after validation, **[v3]** = growth phase.

---

## Pricing Model (updated)

| Product | Price | What you get |
|---------|-------|-------------|
| Basic risk score | **Free** | 10-question multiple choice → Nízke/Stredné/Vysoké score only |
| AI Deep Assessment | **€14.99** | Full questionnaire with context fields + thorough AI analysis + personalized action plan |
| Contract (zmluva) review | **€14.99** | Upload contract → AI marks up risky clauses + rewording suggestions |
| Bundle | **€24.99** | AI Deep Assessment + Contract Review |

**No subscription model.** One-time payments only.

---

## F1 — Basic Risk Score (Free)

### Description
Fast 10-question multiple-choice form. No text fields, no account, no payment.
Shows the user their risk level only — enough to create urgency, not enough to act on.

### Flow
1. User answers 10 multiple-choice questions (2 minutes)
2. Sees their risk badge: 🟢 Nízke / 🟡 Stredné / 🔴 Vysoké
3. Sees which risk factors were triggered (listed by name, no detail)
4. **Nízke:** Gets the basic "here's why you're safe" summary — free
5. **Stredné/Vysoké:** Sees paywall → "Get your full AI assessment"

### Technical notes
- No login required
- Answers stored in `localStorage` for session continuity
- Anonymous server-side storage for 30 days (GDPR)
- Progress bar during questionnaire
- Mobile-friendly (large tap targets, one question per screen)

---

## F2 — AI Deep Assessment (Paid — €14.99)

### Description
The full product. After paying, the user fills in the **enhanced questionnaire** — same 10 questions
but with a free-text context field on each one, plus a general situation summary at the end.
Claude reads all of it and produces a thorough, personalized risk analysis and action plan.

### Why text fields change everything
A multiple-choice score tells you "you have 3 HIGH flags." The AI Deep Assessment tells you:
"Your answer to Q1 combined with what you wrote in Q7 suggests that while you technically
have two clients, your primary client relationship has 4 of the 7 §1 markers — specifically X, Y, Z..."

The AI can catch nuance that scoring can't:
- "Only one client" + "but I'm actively seeking more" = different risk than "only one client for 3 years"
- "Client's equipment" + "but I own the IP and I've invoiced 3 other clients this year" = lower risk in practice
- "Fixed hours" + "but it's written in my zmluva that I can change them" = relevant but insufficient protection

### Enhanced questionnaire structure

Each of the 10 questions has:
1. **The main question** (Slovak, clear and plain language)
2. **Multiple choice** — 3 options (LOW / MEDIUM / HIGH risk mapping), user picks one
3. **Context field** (optional, but strongly encouraged): *"Opíšte svoju situáciu bližšie — čím viac detailov uvediete, tým presnejšia bude analýza (max. 500 znakov)"*

After all 10 questions, one final field:
- **Všeobecný kontext** (optional, up to 1000 znakov): *"Je niečo ďalšie o vašom pracovnom vzťahu, čo by sme mali vedieť? Môžete opísať akékoľvek špecifické okolnosti, zmluvy, históriu vzťahu..."*

Total input to AI: ~3,000–6,000 tokens depending on how much the user writes.

### What the AI receives

```json
{
  "structuredAnswers": [
    { "question": 1, "answer": "HIGH", "context": "Pracujem výlučne pre TechCorp s.r.o. už 4 roky, žiadnych iných klientov nemám" },
    { "question": 2, "answer": "HIGH", "context": "Každý deň musím byť prítomný od 9:00 do 17:00 v kancelárii" },
    { "question": 3, "answer": "HIGH", "context": "" },
    ...
  ],
  "generalContext": "Mám zmluvu o dielo, ale faktúrujem rovnakú sumu každý mesiac. Klient mi platí ako keby som bol zamestnanec, len bez odvodzov. Pracujem v ich tíme, mám ich email, som v ich Slacku.",
  "additionalInfo": {
    "contractType": "zmluva_o_dielo",
    "legalStructure": "sro",
    "sector": "it_software"
  }
}
```

### AI output — report sections

1. **Celkové hodnotenie** — risk level + one-paragraph summary specific to their situation
2. **Analýza rizikových faktorov** — for each triggered factor:
   - What it means legally (§ citation)
   - How THEIR specific situation affects the risk (referencing their text)
   - What inspectors would look for specifically in their case
3. **Kontext, ktorý znižuje riziko** — positive factors the user mentioned, why they help
4. **Červené vlajky** — specific phrases from the user's own text that would be problematic evidence ("v kancelárii od 9:00 do 17:00" — this exact phrasing in an email would be used against them)
5. **Akčný plán** — concrete steps ranked by impact:
   - What to change in the work arrangement
   - What to document
   - What to stop saying/writing in emails
   - What to add to the contract
6. **Licenčná zmluva** — does their situation suit IP licensing? If yes, how. Based on their actual description.
7. **Odhadované riziko po zmenách** — if they implement the recommendations, what's the new risk level
8. **Kedy ísť k odborníkovi** — honest assessment; for extreme cases: "This needs a lawyer before your next invoice"
9. **Právne citácie** — all § in one place for easy reference

### Delivery
- Shown on-screen immediately after report generation (~15–30 seconds)
- PDF download
- Emailed to address collected during Stripe checkout
- Accessible via unique token link for 90 days

---

## F3 — Contract (Zmluva) Review (Paid — €14.99)

### Description
User uploads their actual contract. Claude reads the full text and produces a marked-up report
identifying risky, safe, and missing clauses — with specific rewording suggestions.

### Supported formats
- PDF (text-based — not scanned)
- DOCX (Microsoft Word)
- Max size: 10 MB
- If scanned PDF detected: error shown, user asked to provide text version

### Report sections
1. **Celkové hodnotenie zmluvy** — overall risk verdict + one paragraph
2. **Analýza klauzúl** — every relevant clause categorized:
   - ✅ Táto klauzula **chráni** vašu nezávislosť
   - ⚠️ Táto klauzula je **nejasná** alebo môže byť nesprávne interpretovaná
   - ❌ Táto klauzula je **problematická** — naznačuje závislú prácu
3. **Návrhy na zmeny** — for each ❌ and ⚠️: existing wording + suggested replacement
4. **Chýbajúce ochranné klauzuly** — clauses the contract is missing:
   - Right to refuse individual assignments
   - Own equipment clause
   - Multiple client permission
   - Result-based (not time-based) delivery
   - No exclusivity clause
5. **Záver a priority** — top 3 most important changes to make

### Upsell from AI Assessment
After the AI Deep Assessment report, the CTA is:
*"Máte zmluvu? Nechajte nás ju skontrolovať — €14.99 alebo bundle za €24.99"*

---

## F4 — Bundle (Paid — €24.99)

AI Deep Assessment + Contract Review purchased together. €5 discount vs. buying separately.
Best value offer. Should be presented as the default/recommended option.

---

## F5 — Email Report Delivery [MVP]

- Transactional email via Resend API
- Email collected by Stripe during checkout (no separate form needed)
- Sent: full report summary + PDF attachment + 90-day link to full report
- Branding: PracujNezávisle.sk

---

## F6 — Stripe Payment [MVP]

- Hosted Stripe Checkout (no card data touches our server)
- Products: 3 one-time price IDs (assessment, contract, bundle)
- Webhook: `checkout.session.completed` → trigger report generation
- Session ID used as access token (no account needed)
- VAT: Stripe Tax handles Slovak VAT automatically

---

## F7 — GDPR [MVP]

- Assessment answers: anonymous, 30-day auto-delete
- Paid reports: linked to email, 90-day auto-delete
- Uploaded contracts: deleted immediately after report generation (never stored)
- No third-party tracking cookies (server-side analytics only via Plausible)
- Privacy policy and cookie notice in Slovak

---

## F8 — Law Reference Library [v2]

Searchable database of relevant §§ with plain-Slovak explanations.
Updated via SLOV-LEX scraper on law changes.

---

## F9 — Re-assessment [v2]

Users who paid can re-run the assessment when their situation changes.
Requires optional account (or we tie it to the original session email).
Show diff vs previous assessment.

---

## F10 — Company Bulk Assessment [v2]

HR teams submit multiple contractor assessments at once.
CSV upload → batch AI reports → company-wide risk dashboard.
Pricing: €9.99/contractor (bulk discount at 10+).

---

## F11 — Law Update Alerts [v2]

When relevant Slovak law changes, email users who have assessments:
*"Zákon sa zmenil — odporúčame zrevidovať váš stav."*

---

## F12 — Licenčná Zmluva Template Generator [v3]

AI-assisted draft generator for IP licensing contracts.
Based on user's situation → produces starting template.
Strong disclaimer: must be reviewed by advokát.

---

## F13 — Účtomat Platform Integration [v3]

SSO + data sharing with Účtomat (invoicing/tax platform).
Pre-fill questionnaire from invoice data (client count, payment regularity, etc.).
