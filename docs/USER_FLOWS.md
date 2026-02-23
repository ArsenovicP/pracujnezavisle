# User Flows — PracujNezávisle.sk

All diagrams use [Mermaid](https://mermaid.js.org/) syntax (renders natively in Gitea/GitHub).

---

## 1. Main User Journey

```mermaid
flowchart TD
    A([Visitor lands on pracujnezavisle.sk]) --> B[Landing page\nExplains švarcsystém risk]
    B --> C[CTA: Zisti svoje riziko zadarmo]
    C --> D[Basic questionnaire\n10 multiple-choice, no text fields\nno login required]
    D --> E{Rule-based\nscoring}

    E -->|Nízke riziko| F[Free: basic summary\nYou are safe — here is why\n+ which factors you passed]
    E -->|Stredné riziko| G[Free: risk badge + triggered factors\nNo detail, no advice]
    E -->|Vysoké riziko| H[Free: risk badge + triggered factors\nNo detail, no advice]

    F --> I[Upsell: Get AI Deep Assessment anyway\nor Contract Review]
    G --> J[Paywall:\nGet your AI Deep Assessment — €14.99\nor Bundle with contract review — €24.99]
    H --> J

    J --> K[Stripe Checkout]
    K -->|Success| L[Enhanced questionnaire unlocked\nSame 10 questions PRE-FILLED\n+ text context field on each\n+ final general context field]
    K -->|Failed| M[Retry]

    L --> N[User adds context text\nsubmits enhanced form]
    N --> O[Claude AI analysis\nreads all answers + all text\n~20-30 seconds]
    O --> P[Full personalized report\nshown on screen + emailed]

    P --> Q[CTA: Add contract review — €14.99]
    Q -->|User accepts| R[Upload zmluva PDF/DOCX]
    R --> S[Stripe €14.99]
    S -->|Success| T[Claude reviews contract\nmarked-up report + rewording]
    T --> U[Contract report shown + emailed]

    U --> V[Upsell: Účtomat Platform]
    P --> V
```

---

## 2. Questionnaire Flow

```mermaid
flowchart TD
    Start([Start questionnaire]) --> Q1

    Q1[Q1: Koľko klientov/odberateľov\nmáte v súčasnosti?]
    Q1 -->|Iba jedného| Q1_H[HIGH risk flag]
    Q1 -->|Dvoch až troch| Q1_M[MEDIUM]
    Q1 -->|Viac ako troch| Q1_L[LOW]

    Q1_H & Q1_M & Q1_L --> Q2

    Q2[Q2: Kto určuje váš\npracovný čas a rozvrh?]
    Q2 -->|Klient určuje presné hodiny| Q2_H[HIGH risk flag]
    Q2 -->|Dohodou, ale fixné dni| Q2_M[MEDIUM]
    Q2 -->|Ja sám, podľa výsledku| Q2_L[LOW]

    Q2_H & Q2_M & Q2_L --> Q3

    Q3[Q3: Kde vykonávate prácu?]
    Q3 -->|Vždy v kancelárii klienta| Q3_H[HIGH risk flag]
    Q3 -->|Čiastočne u klienta| Q3_M[MEDIUM]
    Q3 -->|Výlučne z domu / vlastné priestory| Q3_L[LOW]

    Q3_H & Q3_M & Q3_L --> Q4

    Q4[Q4: Čie zariadenia/nástroje používate?]
    Q4 -->|Výlučne zariadenia klienta| Q4_H[HIGH risk flag]
    Q4 -->|Mix klient + vlastné| Q4_M[MEDIUM]
    Q4 -->|Výlučne vlastné| Q4_L[LOW]

    Q4_H & Q4_M & Q4_L --> Q5

    Q5[Q5: Kto riadi spôsob\nvykonávania práce?]
    Q5 -->|Klient krok za krokom| Q5_H[HIGH risk flag]
    Q5 -->|Klient určuje rámec, ja postup| Q5_M[MEDIUM]
    Q5 -->|Iba výsledok, postup si určujem sám| Q5_L[LOW]

    Q5_H & Q5_M & Q5_L --> Q6

    Q6[Q6: Ste uvedený v org. štruktúre\nalebo email direktóri klienta?]
    Q6 -->|Áno| Q6_H[HIGH risk flag]
    Q6 -->|Čiastočne / neformálne| Q6_M[MEDIUM]
    Q6 -->|Nie| Q6_L[LOW]

    Q6_H & Q6_M & Q6_L --> Q7

    Q7[Q7: Môžete odmietnuť\nkonkrétnu úlohu/zadanie?]
    Q7 -->|Nie, musím splniť každú úlohu| Q7_H[HIGH risk flag]
    Q7 -->|Málokedy, prakticky nie| Q7_M[MEDIUM]
    Q7 -->|Áno, bez sankcií| Q7_L[LOW]

    Q7_H & Q7_M & Q7_L --> Q8

    Q8[Q8: Ako dostávate zaplatené?]
    Q8 -->|Pevná mesačná suma ako plat| Q8_H[HIGH risk flag]
    Q8 -->|Mesačne, ale podľa skutočnej práce| Q8_M[MEDIUM]
    Q8 -->|Projektovo / nepravidelne| Q8_L[LOW]

    Q8_H & Q8_M & Q8_L --> Q9

    Q9[Q9: Ako dlho pracujete\npre tohto klienta?]
    Q9 -->|Viac ako 2 roky, exkluzívne| Q9_H[HIGH risk flag]
    Q9 -->|1–2 roky| Q9_M[MEDIUM]
    Q9 -->|Menej ako rok alebo viacero klientov| Q9_L[LOW]

    Q9_H & Q9_M & Q9_L --> Q10

    Q10[Q10: Nesie vaše podnikanie\nvlastné náklady a riziká?]
    Q10 -->|Nie, nemám vlastné náklady| Q10_H[HIGH risk flag]
    Q10 -->|Minimálne vlastné náklady| Q10_M[MEDIUM]
    Q10 -->|Áno, vlastné vybavenie, kancelária, poistenie| Q10_L[LOW]

    Q10_H & Q10_M & Q10_L --> Score([Calculate final score])
```

---

## 3. Risk Scoring Logic

```mermaid
flowchart TD
    Input([Questionnaire answers]) --> Count[Count HIGH / MEDIUM / LOW flags]

    Count --> Calc{Scoring logic}

    Calc --> |3+ HIGH flags\nOR\n6+ total weighted points| Vysoke[🔴 VYSOKÉ RIZIKO\nScore: 7–10]
    Calc --> |1–2 HIGH flags\nOR\n3–5 weighted points| Stredne[🟡 STREDNÉ RIZIKO\nScore: 4–6]
    Calc --> |0 HIGH flags\n0–2 weighted points| Nizke[🟢 NÍZKE RIZIKO\nScore: 0–3]

    Vysoke --> FreePartial[Show: which factors triggered\nHide: how to fix them]
    Stredne --> FreePartial
    Nizke --> FreeFull[Show: full report\nYou are safe + why]

    FreePartial --> Paywall[€9.99 CTA]
    FreeFull --> NewsletterCTA[Email capture + upsell]
```

---

## 4. Payment & Report Delivery Flow

```mermaid
sequenceDiagram
    participant User
    participant Frontend
    participant Backend
    participant Stripe
    participant Claude
    participant Email

    User->>Frontend: Clicks "Kúpiť plán za €9.99"
    Frontend->>Backend: POST /api/checkout {answers, product: "plan"}
    Backend->>Stripe: Create checkout session
    Stripe-->>Backend: Session URL
    Backend-->>Frontend: {checkoutUrl}
    Frontend->>Stripe: Redirect to Stripe Checkout

    User->>Stripe: Enters card, pays
    Stripe->>Backend: Webhook: checkout.session.completed
    Backend->>Backend: Store answers + payment record
    Backend->>Claude: Generate personalized report
    Claude-->>Backend: Report content (Markdown)
    Backend->>Email: Send report to user's email
    Backend->>Backend: Store report with access token

    Stripe->>Frontend: Redirect to success URL + session_id
    Frontend->>Backend: GET /api/report/{session_id}
    Backend-->>Frontend: Report content
    Frontend->>User: Display full report
```

---

## 5. Contract Review Flow

```mermaid
flowchart TD
    A([User completes action plan]) --> B[CTA: Nechajte nás skontrolovať vašu zmluvu\n€14.99 alebo bundle €19.99]
    B --> C{Has action plan?}
    C -->|Yes — existing session| D[Upload zmluva\nPDF or DOCX, max 10MB]
    C -->|No — direct entry| E[Brief intake form\n3 questions about situation]
    E --> D

    D --> F[File validation\nformat + size + virus scan]
    F -->|Invalid| G[Error: unsupported format]
    F -->|Valid| H[Stripe Checkout — €14.99]

    H -->|Payment success| I[Extract text from PDF/DOCX]
    I --> J[Claude reviews contract\nagainst závislá práca criteria]
    J --> K[Generate marked-up report\nSection by section analysis]

    K --> L{Risk level\nin contract}
    L -->|Low risk| M[Report: Contract is well-structured\nMinor suggestions only]
    L -->|Medium risk| N[Report: X clauses need updating\nSpecific rewording suggestions]
    L -->|High risk| O[Report: Urgent — X clauses strongly\nindicative of závislá práca]

    M & N & O --> P[Report delivered\non screen + email]
    P --> Q[CTA: Upsell Účtomat\nInvoicing + tax tools]
```

---

## 6. Landing Page Structure

```mermaid
flowchart TD
    Hero["🔴 HERO SECTION
    'Je vaša živnosť/s.r.o. v ohrození?'
    Štát rozbieha masívne kontroly švarcsystému.
    Zisti svoje riziko za 2 minúty — zadarmo.
    [CTA: Skontrolovať teraz]"]

    Hero --> Fear["😨 FEAR SECTION
    Čo hrozí pri kontrole:
    • Doplatky sociálneho + zdravotného poistenia
    • Pokuty až do €33,000
    • Reklasifikácia vzťahu na pracovný pomer
    Inšpektori cielene hľadajú IT sektor"]

    Fear --> HowWorks["⚙️ HOW IT WORKS
    1. Odpovedzte na 10 otázok (2 min)
    2. Dostanete váš rizikový profil
    3. Ak je riziko stredné/vysoké —
       AI vytvorí váš osobný akčný plán"]

    HowWorks --> Pricing["💰 PRICING
    Kontrola rizika: ZADARMO
    Akčný plán: €9.99
    Kontrola zmluvy: €14.99
    Bundle: €19.99"]

    Pricing --> FAQ["❓ FAQ
    Je to právne poradenstvo? Nie.
    Kto je za to zodpovedný? Vy.
    Je to dôverné? Áno.
    Aké údaje zbierame? Minimálne."]

    FAQ --> Footer["Footer: Disclaimer, GDPR, contact"]
```
