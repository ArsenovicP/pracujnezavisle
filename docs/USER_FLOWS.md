# User Flows — PracujNezávisle.sk

All diagrams use [Mermaid](https://mermaid.js.org/) syntax.

---

## 1. Main User Journey

```mermaid
flowchart TD
    A([Visitor lands on pracujnezavisle.sk]) --> B[Landing page]
    B --> C[CTA: Odpovedzte na otázky — zadarmo]
    C --> D[Questionnaire\n10 questions\nMultiple choice + optional text per question\nNo login, no payment]

    D --> E[All questions answered\nSession stored]
    E --> F[Pricing screen\nYour answers are ready — get your analysis]

    F --> G{User chooses}
    G -->|Len hodnotenie — €9.99| H[Stripe Checkout\n€9.99 one-time]
    G -->|Hodnotenie + Kontrola zmluvy — €19.99| I[Stripe Checkout\n€19.99 one-time]

    H -->|Payment success| J[AI generates assessment\nClaude reads all answers + context]
    I -->|Payment success| J

    J --> K[Assessment report shown + emailed]
    K --> L[Legal disclaimer shown prominently]

    L --> M{Paid for bundle?}
    M -->|Yes — already paid| N[Upload zmluva\nPDF or DOCX]
    M -->|No — assessment only| O[Nudge:\nToto hodnotenie nezaručuje bezpečnosť.\nNahrajte vašu zmluvu pre vyššiu istotu.\n€14.99 — Kontrola zmluvy]

    O -->|User uploads| P[Stripe Checkout\n€14.99]
    P -->|Success| N

    N --> Q[AI reviews contract\nMarked-up report]
    Q --> R[Contract report shown + emailed]
    R --> S[Legal disclaimer shown again]
    S --> T[Upsell: Účtomat — fakturácia a dane]
```

---

## 2. Questionnaire Flow (Detail)

```mermaid
flowchart TD
    Start([User clicks CTA on landing page]) --> Intro[Brief intro screen\nČo budeme hodnotiť a prečo\n30 seconds to read]

    Intro --> Q1[Question 1 of 10\nMultiple choice — 3 options\nOptional text: Opíšte vašu situáciu bližšie...]

    Q1 --> Q2 --> Q3 --> Q4 --> Q5
    Q5 --> Q6 --> Q7 --> Q8 --> Q9 --> Q10

    Q10 --> Final[Final context field\nJe niečo ďalšie, čo by sme mali vedieť?\n1500 chars optional]

    Final --> Summary[Summary screen\nYour answers: 10 answered\nX with additional context\nReady for analysis]

    Summary --> Pricing[Pricing screen]
```

---

## 3. Analytics Events

```mermaid
flowchart LR
    E1[page_view: landing] --> E2[cta_click: start_questionnaire]
    E2 --> E3[questionnaire_started]
    E3 --> E4[question_answered x10]
    E4 --> E5[context_added — how many added text]
    E5 --> E6[questionnaire_completed]
    E6 --> E7[pricing_screen_viewed]
    E7 --> E8a[checkout_initiated: assessment]
    E7 --> E8b[checkout_initiated: bundle]
    E8a --> E9a[payment_success: assessment]
    E8b --> E9b[payment_success: bundle]
    E9a --> E10[report_viewed]
    E9a --> E11[contract_upsell_shown]
    E11 --> E12[checkout_initiated: contract]
    E12 --> E13[payment_success: contract]
    E10 --> E14[report_downloaded_pdf]
```

---

## 4. Payment & Report Generation

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Stripe
    participant Claude
    participant Resend

    User->>Frontend: Clicks checkout on pricing screen
    Frontend->>Backend: POST /api/checkout\n{sessionId, product}
    Backend->>Stripe: Create Checkout Session\n(with sessionId in metadata)
    Stripe-->>Backend: checkoutUrl
    Backend-->>Frontend: {checkoutUrl}
    Frontend->>Stripe: Redirect to Stripe hosted page

    User->>Stripe: Pays
    Stripe->>Backend: Webhook: checkout.session.completed
    Backend->>Backend: Mark report as PAID
    Backend->>Claude: Generate report\n(all answers + context texts)
    Claude-->>Backend: Report markdown ~3000 tokens
    Backend->>Backend: Store report, generate access token
    Backend->>Resend: Send email with report + PDF
    Backend->>Stripe: success_url redirect

    Stripe->>Frontend: Redirect to /success?session={id}
    Frontend->>Backend: GET /api/report/{sessionId}
    Backend-->>Frontend: Report content
    Frontend->>User: Show report + disclaimer
```

---

## 5. Contract Review Flow

```mermaid
flowchart TD
    A([User has completed assessment]) --> B{Paid for bundle?}

    B -->|Yes| C[Upload zmluva screen\nPDF or DOCX max 10MB]
    B -->|No — assessment only| D[Nudge card after report:\nToto hodnotenie nezaručuje bezpečnosť.\nPre vyššiu istotu nahrajte svoju zmluvu.\n€14.99]

    D -->|Clicks yes| C
    C --> E[File selected]
    E --> F{Bundle already paid?}
    F -->|Yes| G[Upload + process immediately]
    F -->|No| H[Stripe €14.99]
    H --> G

    G --> I[Extract text from PDF/DOCX]
    I --> J{Text extracted OK?}
    J -->|No — scanned PDF| K[Error: Nahrajte textové PDF alebo DOCX]
    J -->|Yes| L[Claude reviews contract]
    L --> M[Contract report generated]
    M --> N[Show report + email]
    N --> O[Legal disclaimer]
    O --> P[Upsell: Účtomat]
```

---

## 6. Landing Page Structure

```mermaid
flowchart TD
    Hero["🔴 HERO
    Je vaša živnosť alebo s.r.o. v ohrození?
    Štát spúšťa masívne kontroly švarcsystému v IT sektore.
    Zistite svoje riziko a čo s tým urobiť.
    [Začať — zadarmo]"]

    Hero --> Fear["⚠️ FEAR BLOCK
    Čo vám hrozí:
    • Doplatky odvodov za roky dozadu
    • Pokuty až €33,000
    • Reklasifikácia na pracovný pomer
    IT sektor je primárny cieľ kontrol v 2026"]

    Fear --> How["⚙️ AKO TO FUNGUJE
    1. Odpovedzte na 10 otázok (3 minúty) — zadarmo
    2. Opíšte vašu situáciu vlastnými slovami
    3. AI vyhodnotí vaše riziko a navrhne riešenie
    4. Dostanete personalizovaný akčný plán"]

    How --> Price["💰 CENA
    Odpovedanie na otázky: ZADARMO
    AI hodnotenie a odporúčania: €9.99
    AI hodnotenie + kontrola zmluvy: €19.99"]

    Price --> Trust["✅ DÔVERA
    Analýza vychádza z §1 ods.2 Zákonníka práce
    Každé odporúčanie obsahuje citáciu zákona
    Vaše dáta nie sú zdieľané s tretími stranami"]

    Trust --> CTA2["[Začať hodnotenie — zadarmo]"]

    CTA2 --> FAQ["❓ FAQ
    Je to právne poradenstvo? Nie — je to informačný nástroj.
    Môžem to urobiť bez účtovníka? Áno.
    Čo sa stane s mojimi dátami? Sú šifrované, po 90 dňoch zmazané."]

    FAQ --> Footer["Disclaimer | GDPR | Kontakt"]
```
