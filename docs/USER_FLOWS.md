# User Flows — PracujNezávisle.sk

All diagrams use [Mermaid](https://mermaid.js.org/) syntax.

---

## 1. Main User Journey (3-Step Flow)

```mermaid
flowchart TD
    A([Visitor lands on pracujnezavisle.sk]) --> B[Landing page]
    B --> C[CTA: Zisti svoje riziko — zadarmo]

    C --> STEP1

    subgraph STEP1 ["STEP 1 — Quick choices (Free, ~2 min)"]
        D[10 multiple-choice questions\nOne question per screen\nNo text fields\nProgress bar]
        D --> E[Answers saved to session]
    end

    E --> STEP2

    subgraph STEP2 ["STEP 2 — Free preliminary evaluation (Free)"]
        F[Rule-based score calculated\nfrom choices only]
        F --> G[Show preliminary result:\n🔴 VYSOKÉ / 🟡 STREDNÉ / 🟢 NÍZKE\n+ list of triggered risk factors\nNO advice, NO recommendations]
        G --> H[Hook:\nPre presnejšiu AI analýzu vašej situácie\nopíšte každú odpoveď podrobnejšie.]
        H --> I[CTA: Pokračovať — opísať situáciu]
    end

    I --> STEP3

    subgraph STEP3 ["STEP 3 — Describe each answer (Free, ~5 min)"]
        J[Single scrollable page\nShows all 10 Q&A pairs\nEach answer highlighted\nText field under each:\nOpíšte vašu situáciu bližšie...\n+ Final: Je niečo ďalšie čo by sme mali vedieť?]
    end

    J --> K[Submit detail form\nAll answers + context saved]
    K --> L[Pricing screen\nAnswers ready — get your AI analysis]

    L --> M{Choose product}
    M -->|Kompletná analýza — €9.99| N[Stripe Checkout €9.99]
    M -->|Analýza + Kontrola zmluvy — €19.99 ✨ Odporúčame| O[Stripe Checkout €19.99]

    N --> P[Stripe webhook: payment confirmed]
    O --> P

    P --> Q[AI generates full report\nClaude reads all answers + all context]
    Q --> R[Report shown on screen + emailed]
    R --> S[Legal disclaimer shown\nbefore report content]

    S --> T{Product purchased}
    T -->|Assessment only| U[Nudge card:\nToto hodnotenie vás nechráni pred kontrolou.\nNahrajte vašu zmluvu pre vyššiu istotu.\nKontrola zmluvy — €14.99]
    T -->|Bundle| V[Upload zmluva screen]

    U -->|User uploads| V
    V --> W[Claude reviews contract]
    W --> X[Contract report shown + emailed]
    X --> Y[Legal disclaimer again]
    Y --> Z[Email capture: Upozorniť na zmeny zákona\nre-engagement only, no upsell]
```

---

## 2. Step 1 — Quick Choice Questionnaire (Detail)

```mermaid
flowchart TD
    Start([User clicks CTA]) --> Intro[Brief intro screen\n30 seconds\nČo budeme hodnotiť:\n10 otázok, každá 3 možnosti\nŽiadna registrácia, žiadna platba]

    Intro --> Q[One question per screen\nLarge tap-friendly options\nProgress bar: 1/10 ... 10/10\nBack button allowed]

    Q --> Next{More questions?}
    Next -->|Yes| Q
    Next -->|No| Auto[Automatic save to session\nRedirect to Step 2]
```

---

## 3. Step 2 — Preliminary Evaluation Screen

Different copy and urgency level based on risk score.

```mermaid
flowchart TD
    Eval[Rule-based score from Step 1] --> Level{Risk level}

    Level -->|8+ pts or 3×HIGH| Vysoke["
        🔴 VYSOKÉ RIZIKO
        Identifikovali sme [X] závažných rizikových faktorov.

        ─────────────────────────────────────────────
        Bez podrobnejších informácií nie je možné
        posúdiť váš prípad ani navrhnúť konkrétne riešenia.

        Opíšte každý faktor — je to nevyhnutný krok
        pred prípravou vášho osobného akčného plánu.
        ─────────────────────────────────────────────

        [🔴 Opísať situáciu a získať riešenie →]
        BIG RED BUTTON — no skip option shown
    "]

    Level -->|4-7 pts / 1-2 HIGH| Stredne["
        🟡 STREDNÉ RIZIKO
        Identifikovali sme [X] rizikových faktorov.
        Váš prípad je na hranici — detaily rozhodnú.

        ─────────────────────────────────────────────
        Aby sme vedeli presne posúdiť vašu situáciu
        a navrhnúť, čo treba zmeniť, opíšte nám
        každú odpoveď podrobnejšie.
        ─────────────────────────────────────────────

        [🟡 Pokračovať na podrobnú analýzu →]
        ORANGE BUTTON — no skip option shown
    "]

    Level -->|0-3 pts / 0 HIGH| Nizke["
        🟢 NÍZKE RIZIKO
        Vaše odpovede naznačujú nízke riziko.
        To je dobrá správa.

        ─────────────────────────────────────────────
        Ak chcete písomné potvrdenie a odporúčania
        ako si tento stav udržať do budúcna,
        môžete pokračovať na podrobnú analýzu.
        ─────────────────────────────────────────────

        [Získať potvrdenie a odporúčania →]  ← green, smaller
        [Preskočiť na výber hodnotenia]      ← secondary text link
    "]
```

### Key UX rules for Step 2
- 🔴 VYSOKÉ: **No skip option.** Step 3 is framed as mandatory. "Nevyhnutný krok." Large single CTA.
- 🟡 STREDNÉ: **No skip option shown prominently.** "Detaily rozhodnú" creates uncertainty → drives to Step 3.
- 🟢 NÍZKE: **Skip link shown** as secondary option. Step 3 is "optional but recommended." Softer tone.
- Never mention "AI" anywhere in the UI copy. Say "analýza", "hodnotenie", "správa", "váš plán".

---

## 4. Step 3 — Detail Form (All 10 expanded, single page)

```mermaid
flowchart TD
    Page[Single scrollable page\nheader: Opíšte vašu situáciu podrobnejšie]

    Page --> Q1Block["
        ── Otázka 1: Počet klientov ──────────────────
        ✅ Vaša odpoveď: Iba jedného — výlučne pre neho pracujem
        ─────────────────────────────────────────────
        Opíšte vašu situáciu bližšie (nepovinné):
        [ text area — 500 chars                     ]
        Napr.: Ako dlho? Hľadáte ďalších klientov?
    "]

    Q1Block --> Q2Block["
        ── Otázka 2: Pracovný čas ────────────────────
        ✅ Vaša odpoveď: Klient určuje presné hodiny
        ─────────────────────────────────────────────
        [ text area — 500 chars                     ]
    "]

    Q2Block --> DotDot[... otázky 3–9 rovnaký formát ...]
    DotDot --> Q10Block["
        ── Otázka 10: Podnikateľské riziko ──────────
        ✅ Vaša odpoveď: Nemám vlastné náklady
        ─────────────────────────────────────────────
        [ text area — 500 chars                     ]
    "]

    Q10Block --> FinalField["
        ── Všeobecný kontext ────────────────────────
        Je niečo ďalšie o vašom pracovnom vzťahu,
        čo by sme mali vedieť?
        [ text area — 1500 chars                    ]
    "]

    FinalField --> Submit["[Pokračovať na výber hodnotenia →]"]
```

---

## 5. Payment & Report Generation

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Stripe
    participant Claude
    participant Resend

    User->>Frontend: Clicks checkout
    Frontend->>Backend: POST /api/checkout {sessionId, product}
    Backend->>Stripe: Create Checkout Session
    Stripe-->>Backend: checkoutUrl
    Backend-->>Frontend: {checkoutUrl}
    Frontend->>Stripe: Redirect

    User->>Stripe: Pays
    Stripe->>Backend: Webhook: checkout.session.completed
    Note over Backend: Now generate report
    Backend->>Claude: All answers + context + preliminary score
    Claude-->>Backend: Full report markdown
    Backend->>Backend: Store report with access token
    Backend->>Resend: Email report + PDF
    Stripe->>Frontend: Redirect /success?session=...

    Frontend->>Backend: GET /api/report/{sessionId}
    Backend-->>Frontend: Report content
    Frontend->>User: Show disclaimer + report
```

---

## 6. Analytics Event Flow

```mermaid
flowchart LR
    E1[page_view] --> E2[cta_click]
    E2 --> E3[step1_started]
    E3 --> E4[step1_q_answered ×10]
    E4 --> E5[step1_completed]
    E5 --> E6[step2_viewed\npreliminary score]
    E6 --> E7[step3_started]
    E7 --> E8[step3_context_added\ncount of filled fields]
    E8 --> E9[step3_completed]
    E9 --> E10[pricing_viewed]
    E10 --> E11a[checkout_initiated: assessment]
    E10 --> E11b[checkout_initiated: bundle]
    E11a --> E12a[payment_success: €9.99]
    E11b --> E12b[payment_success: €19.99]
    E12a --> E13[report_generated]
    E13 --> E14[upsell_shown: contract]
    E14 --> E15[checkout_initiated: contract_addon]
    E15 --> E16[payment_success: €14.99]
```

---

## 7. Landing Page Structure

```mermaid
flowchart TD
    Hero["🔴 HERO
    Je vaša živnosť v ohrození?
    Štát spúšťa masívne kontroly švarcsystému.
    Zisti svoje riziko za 2 minúty — zadarmo.
    [Začať hodnotenie →]"]

    Hero --> Fear["⚠️ ČO HROZÍ
    • Doplatky sociálneho + zdravotného poistenia za roky dozadu
    • Pokuty až €33,000
    • Reklasifikácia na pracovný pomer
    IT sektor je primárny cieľ kontrol v 2026"]

    Fear --> Steps["⚙️ 3 KROKY
    1️⃣ Odpovedzte na 10 otázok (2 min) — zadarmo
    2️⃣ Uvidíte predbežné hodnotenie — zadarmo
    3️⃣ Opíšte detaily → AI vám navrhne riešenie — €9.99"]

    Steps --> Price["💰 CENA
    Kroky 1 a 2: ZADARMO
    AI hodnotenie a odporúčania: €9.99
    + Kontrola vašej zmluvy: €19.99 spolu"]

    Price --> CTA2["[Začať hodnotenie — zadarmo →]"]

    CTA2 --> FAQ["❓ FAQ
    Je to právne poradenstvo? Nie.
    Čo sa stane s mojimi dátami? Zmazané po 90 dňoch.
    Potrebujem účet? Nie."]

    FAQ --> Footer["Disclaimer | GDPR | Kontakt"]
```
