# Questionnaire Design — PracujNezávisle.sk

## Flow Summary

**Step 1 (Free):** 10 multiple-choice questions, one per screen, no text.
**Step 2 (Free):** Preliminary risk score shown. Urgency framing based on level.
**Step 3 (Free):** Same 10 questions re-shown with user's answer highlighted +
  dynamic sub-questions (based on their choice) + one free-text field per question.
**Pricing screen:** Pay to get the full analysis. AI runs only after payment.

---

## Legal Basis

Source: zakonypreludi.sk, verified 23.02.2026. See `docs/LEGAL_BASIS.md` for full citations.

§1 ods. 2 Zákonníka práce (311/2001 Z.z., effective 01.01.2026) defines závislá práca
through **5 statutory markers**:

| Marker | Statutory text | Maps to questions |
|--------|----------------|------------------|
| **M1** | Vzťah nadriadenosti a podriadenosti | Q5, Q6, Q9 |
| **M2** | Osobne zamestnancom | Q7 |
| **M3** | Pre zamestnávateľa | Q1, Q8, Q9, Q10 |
| **M4** | Podľa pokynov zamestnávateľa | Q2, Q3, Q4, Q5, Q7 |
| **M5** | V jeho mene | Q6 |

**⚠️ Working time, workplace and equipment are NOT in the statutory definition.**
They are used by inspectors as **evidence of M1 and M4** (subordination + instructions).
Questions Q2 (time), Q3 (place), Q4 (equipment) capture these practical indicators.

**§1 ods. 3 ZP explicitly states:** závislá práca cannot exist under a zmluva o dielo
or mandátna zmluva — regardless of what those contracts say. Substance over form.

**Penalties (§19 Zákon 125/2006 o inšpekcii práce):**
- Employer: **€4,000 – €200,000** per violation; min. €8,000 if 2+ workers involved
- Worker: up to **€331** (priestupok under §7 Zákon 82/2005)
- Plus: retroactive taxes + social/health insurance contributions + interest (§7a)

---

## Step 3 — Sub-questions per choice

After the user selects their answer in Step 1, Step 3 shows their answer back with
**dynamic sub-questions** based on what they chose. The sub-questions guide them
to provide the specific details that are most legally relevant to their choice.

Sub-questions are shown as smaller prompt text ABOVE the free-text field.
They are not required — the single text field accepts any free-form answer.

---

### Otázka 1 — Počet klientov
*Legal markers: M3 (pre zamestnávateľa), M1 (nadriadenosť)*

**Vaša odpoveď: Iba jedného — výlučne pre neho pracujem** (HIGH)
> Na čo sa zamerať:
> - Ako dlho trvá táto výlučná spolupráca? (uveďte mesiace alebo roky)
> - Bránilo vám niečo pracovať pre iných — zmluva o exkluzivite, kapacita, alebo iné?
> - Hľadáte aktívne ďalších klientov? Ak áno, prečo sa to zatiaľ nepodarilo?

**Vaša odpoveď: Dvoch alebo troch klientov** (MEDIUM)
> Na čo sa zamerať:
> - Ako je rozdelený váš čas medzi klientov percentuálne? (napr. 80 % / 20 %)
> - Fakturujete každému klientovi aspoň raz za štvrťrok?
> - Sú to dlhodobé zmluvy alebo projektové spolupráce?

**Vaša odpoveď: Viac ako troch** (LOW)
> Na čo sa zamerať:
> - Pre koho venujete najviac času — je jeden klient výrazne dominantný?
> - Máte záznamy (faktúry) preukazujúce aktívnu spoluprácu s každým klientom?

---

### Otázka 2 — Pracovný čas
*Legal marker: M5*

**Vaša odpoveď: Klient určuje presné hodiny** (HIGH)
> Na čo sa zamerať:
> - Je povinnosť byť dostupný v týchto hodinách napísaná v zmluve, alebo len v emailoch/Slacku?
> - Eviduje klient vašu dochádzku, príchod alebo odchod?
> - Čo sa v praxi stane, ak pracujete mimo určených hodín alebo nie ste dostupný?
> - Dostávate náhradu za prácu cez víkend alebo sviatok?

**Vaša odpoveď: Dohodnuté rámcové hodiny s flexibilitou** (MEDIUM)
> Na čo sa zamerať:
> - Sú tieto rámcové hodiny formálne v zmluve alebo len neformálna ústna dohoda?
> - Môžete v praxi pracovať v noci, cez víkend alebo zmeniť rozvrh bez súhlasu klienta?
> - Musíte oznamovať, keď ste nedostupný, alebo je to na vás?

**Vaša odpoveď: Sám si určujem kedy pracujem** (LOW)
> Na čo sa zamerať:
> - Je vaša pracovná nezávislosť výslovne uvedená v zmluve? (napr. "dodávateľ nie je viazaný pracovným rozvrhom")
> - Pracujete v skutočnosti v rôznych hodinách alebo sa váš rozvrh fakticky nepohybuje mimo 9–17?

---

### Otázka 3 — Miesto práce
*Legal marker: M6*

**Vaša odpoveď: Takmer výlučne v priestoroch klienta** (HIGH)
> Na čo sa zamerať:
> - Máte u klienta pridelené stále pracovisko — vlastný stôl, kanceláriu?
> - Používate rovnaké vstupné karty, prístupy alebo parkovanie ako kmenoví zamestnanci?
> - Platí klient za vaše stravovanie, cestovné alebo iné výhody viazané na dochádzku?
> - Je fyzická prítomnosť podmienkou v zmluve alebo klientovej internej politike?

**Vaša odpoveď: Kombinácia u klienta a vlastné priestory** (MEDIUM)
> Na čo sa zamerať:
> - Koľko percent pracovného času ste fyzicky u klienta vs. doma?
> - Požaduje klient fyzickú prítomnosť v určité dni, alebo je to vaša vlastná voľba?
> - Ak pracujete z domu — platíte si coworking alebo kancelárske náklady sami?

**Vaša odpoveď: Výlučne vlastné priestory** (LOW)
> Na čo sa zamerať:
> - Platíte za coworking alebo kanceláriu sami — je to doložené faktúrami?
> - Bolo miesto výkonu práce formálne dohodnuté v zmluve (napr. "práca na diaľku")?

---

### Otázka 4 — Zariadenia a nástroje
*Legal marker: M7*

**Vaša odpoveď: Výlučne zariadenia klienta** (HIGH)
> Na čo sa zamerať:
> - Kto je vlastníkom zariadení — sú evidované ako aktíva firmy klienta?
> - Môžete si vziať tieto zariadenia domov alebo sú k dispozícii iba na pracovisku?
> - Softvérové licencie (GitHub, Jira, IDE, Adobe...) — sú zakúpené na klienta alebo na vás?
> - Kryje klient poistenie alebo opravu zariadení?

**Vaša odpoveď: Kombinácia vlastných a klientových** (MEDIUM)
> Na čo sa zamerať:
> - Ktoré zariadenia alebo nástroje sú od klienta a ktoré vaše?
> - Máte doklady o nákupe vlastných zariadení v mene vašej firmy (odpisujete ich)?

**Vaša odpoveď: Výlučne vlastné zariadenia** (LOW)
> Na čo sa zamerať:
> - Máte nákupné doklady alebo odpisujete zariadenia vo svojom účtovníctve?
> - Sú všetky softvérové licencie zakúpené na vaše meno alebo firmu?

---

### Otázka 5 — Riadenie postupu
*Legal markers: M3, M4*

**Vaša odpoveď: Klient určuje postup krok za krokom** (HIGH)
> Na čo sa zamerať:
> - Máte priameho nadriadeného (line managera) u klienta, ktorý zadáva úlohy?
> - Sú pokyny zadávané cez Jira, Asana, alebo iný systém na sledovanie úloh vo firme klienta?
> - Kto schvaľuje každú fázu alebo deliverable pred pokračovaním?
> - Môžete odporovať technickému rozhodnutiu klienta na základe vlastného odborného názoru?

**Vaša odpoveď: Klient určuje rámec, ja rozhodujem o postupe** (MEDIUM)
> Na čo sa zamerať:
> - Ako je to definované v zmluve — dostávate "zadanie" alebo "pracovné pokyny"?
> - Môžete si sami zvoliť nástroje, technológie alebo metódy riešenia?

**Vaša odpoveď: Klient definuje iba výsledok** (LOW)
> Na čo sa zamerať:
> - Je to explicitne v zmluve? (napr. "zmluva o dielo", "dodávateľ je zodpovedný za výsledok")
> - Existujú akceptačné protokoly alebo odovzdávacie záznamy dokumentujúce dodaný výsledok?

---

### Otázka 6 — Organizačná integrácia
*Legal marker: M4*

**Vaša odpoveď: Áno — som formálne v org. štruktúre** (HIGH)
> Na čo sa zamerať:
> - Máte @klient.sk emailovú adresu? Ak áno, aká pozícia je zobrazená?
> - Ste v LinkedIn, Slacku alebo internom direktóri uvedený s pracovnou pozíciou klienta?
> - Ste pozývaný na interné eventy pre zamestnancov (team building, vianočný večierok)?
> - Ako vás klient predstavuje novým kolegom alebo externým partnerom?

**Vaša odpoveď: Čiastočne — neformálna integrácia** (MEDIUM)
> Na čo sa zamerať:
> - Máte prístup k internému intranetu, HR systému alebo interným dokumentom klienta?
> - Ako vás klient definuje v internej komunikácii — "kolega", "člen tímu", alebo "dodávateľ"?

**Vaša odpoveď: Nie — som externý dodávateľ** (LOW)
> Na čo sa zamerať:
> - Je váš status "externý dodávateľ" viditeľný aj voči ostatným zamestnancom klienta?
> - Ako vás klient predstavuje v emailoch alebo na poradách — jasne ako "externú firmu"?

---

### Otázka 7 — Možnosť odmietnuť prácu
*Legal markers: M1, M3, M4*

**Vaša odpoveď: Nie — musím splniť každú úlohu** (HIGH)
> Na čo sa zamerať:
> - Je povinnosť splniť každé zadanie explicitne v zmluve?
> - Existujú zmluvné penále alebo sankcie za odmietnutie alebo nesplnenie úlohy?
> - Môžete namiesto seba poslať niekoho iného na splnenie úlohy (subdodávateľ)?
> - Ako dostávate zadania — ústne, emailom, cez interný systém?

**Vaša odpoveď: Teoreticky áno, v praxi nie** (MEDIUM)
> Na čo sa zamerať:
> - Čo konkrétne by sa stalo, ak by ste odmietli — hrozí ukončenie zmluvy?
> - Stalo sa, že ste niečo odmietli? Ak áno, ako to prebehlo?

**Vaša odpoveď: Áno — odmietnutie je bežné** (LOW)
> Na čo sa zamerať:
> - Je právo odmietnuť zadanie explicitne v zmluve?
> - Môžete sa dať zastúpiť inou osobou alebo subdodávateľom bez súhlasu klienta?

---

### Otázka 8 — Štruktúra platby
*Legal marker: M2 (salary pattern)*

**Vaša odpoveď: Pevná mesačná suma** (HIGH)
> Na čo sa zamerať:
> - Je táto pevná mesačná suma definovaná v zmluve ako odmena?
> - Dostávate rovnakú sumu bez ohľadu na objem skutočne dodanej práce?
> - Je výplatný cyklus rovnaký každý mesiac (napr. vždy 5. v mesiaci)?
> - Líšia sa vaše faktúry niekedy výraznejšie — alebo sú prakticky identické?

**Vaša odpoveď: Mesačne, podľa skutočnej práce** (MEDIUM)
> Na čo sa zamerať:
> - Existuje dokumentácia čo bolo konkrétne dodané za každú faktúru?
> - Líšia sa vaše faktúry mesiac od mesiaca vo výške alebo len nepatrne?

**Vaša odpoveď: Projektovo alebo nepravidelne** (LOW)
> Na čo sa zamerať:
> - Viete preukázať projektovú štruktúru — zmluvy, deliverables, odovzdacie protokoly?
> - Fakturujete po odovzdaní konkrétneho výstupu, nie po uplynutí mesiaca?

---

### Otázka 9 — Trvanie a exkluzivita
*Legal markers: M2, M4 (combined indicator)*

**Vaša odpoveď: 2+ roky, exkluzívne** (HIGH)
> Na čo sa zamerať:
> - Je exkluzivita formálna (zmluva zakazujúca iných klientov) alebo faktická (kapacita, trh)?
> - Boli ste niekedy zamestnancom tohto klienta pred začiatkom freelance spolupráce?
> - Čo by sa stalo, keby ste oznámili klientovi, že začínate pracovať aj pre iného?

**Vaša odpoveď: 1–2 roky, prevažne jeden klient** (MEDIUM)
> Na čo sa zamerať:
> - Zmenila sa situácia počas tohto obdobia (napr. pribudli iní klienti)?
> - Existujú faktúry pre iných klientov z tohto obdobia — hoci malé?

**Vaša odpoveď: Menej ako rok alebo viacero klientov** (LOW)
> Na čo sa zamerať:
> - Ak je to kratšia spolupráca — je naplánovaná ako dlhodobá alebo projektová?
> - Máte aktívne ďalšie zmluvy alebo rokovania s inými klientmi?

---

### Otázka 10 — Podnikateľské riziko
*Legal marker: M2 (entrepreneurial risk)*

**Vaša odpoveď: Žiadne vlastné náklady ani riziko** (HIGH)
> Na čo sa zamerať:
> - Hradí klient všetky vaše pracovné náklady priamo alebo ich zahŕňa do odmeny?
> - Malo sa kedy stať, že ste pracovali a klient nezaplatil alebo meškalo?
> - Máte vo svojom účtovníctve nejaké firemné náklady (čo si odpisujete)?
> - Máte uzavreté podnikateľské poistenie (zodpovednosť za škodu)?

**Vaša odpoveď: Minimálne náklady** (MEDIUM)
> Na čo sa zamerať:
> - Aké konkrétne náklady máte (napr. laptop, mobil, internet, telefón)?
> - Sú tieto náklady formálne v účtovníctve alebo len súkromne?

**Vaša odpoveď: Vlastné vybavenie, náklady, riziko** (LOW)
> Na čo sa zamerať:
> - Aká je ročná výška vašich obchodných nákladov?
> - Máte doklady (faktúry, odpisy) preukazujúce tieto investície?
> - Máte uzavreté profesionálne poistenie?

---

## Final Context Field

After all 10 expanded questions, one final open field:

```
Je niečo ďalšie, čo by nám pomohlo lepšie pochopiť vašu situáciu?

Napríklad: typ a znenie vašej zmluvy, história spolupráce s klientom,
čo vám hovoril váš účtovník, konkrétne obavy alebo situácie,
ktoré vás priviedli sem.

[textarea — 1500 chars]
```

---

## Step 2 — Preliminary Score (Rule-Based, No Payment)

```typescript
type AnswerLevel = 'LOW' | 'MEDIUM' | 'HIGH';

const weights: Record<AnswerLevel, number> = { HIGH: 3, MEDIUM: 1, LOW: 0 };

function calculateScore(answers: AnswerLevel[]) {
  const highCount = answers.filter(a => a === 'HIGH').length;
  const score = answers.reduce((sum, a) => sum + weights[a], 0);
  const riskLevel =
    highCount >= 3 || score >= 8 ? 'VYSOKE' :
    score >= 4                   ? 'STREDNE' : 'NIZKE';
  const triggeredFactors = answers
    .map((a, i) => ({ q: i + 1, level: a }))
    .filter(x => x.level !== 'LOW');
  return { score, riskLevel, highCount, triggeredFactors };
}
```

---

## Step 2 — UX Copy by Risk Level

### 🔴 VYSOKÉ RIZIKO
**Title:** Identifikovali sme [X] závažných rizikových faktorov.

**Body:**
> Vaše odpovede naznačujú výraznú mieru závislej práce. Bez podrobnejšej
> znalosti vašej situácie nie je možné navrhnúť konkrétne riešenia.
>
> **Popis každého faktora je nevyhnutný krok** pred prípravou vášho akčného plánu.

**CTA:** `Opísať situáciu a získať riešenie →` — big red, no skip

---

### 🟡 STREDNÉ RIZIKO
**Title:** Identifikovali sme [X] rizikových faktorov.

**Body:**
> Váš prípad je na hranici. Detaily vašej situácie rozhodnú, či potrebujete
> okamžité opatrenia, alebo postačí niekoľko menších zmien.
>
> Opíšte každý faktor — posúdime vašu situáciu čo najpresnejšie.

**CTA:** `Pokračovať na podrobnú analýzu →` — orange, no skip

---

### 🟢 NÍZKE RIZIKO
**Title:** Vaše odpovede nevykazujú výrazné znaky závislej práce.

**Body:**
> To neznamená, že ste automaticky v bezpečí. Inšpektori sa primárne
> zameriavajú na skutočnú zmluvu a reálne fungovanie vzťahu — nie len
> na to, ako odpoviete v dotazníku.
>
> Pre hlbšiu analýzu vašej konkrétnej situácie môžete pokračovať.

**Primary CTA:** `Chcem hlbšiu analýzu →` — smaller, green
**Secondary link:** `Pokračovať priamo na výber →` — plain text link

---

## Pricing Screen — NÍZKE Variant

For NÍZKE risk users (whether they completed Step 3 or skipped it):

**Headline:** Chcete mať väčší pokoj mysle?

**Options:**
- **Kompletná analýza — €9.99** — "Overíme vašu situáciu do hĺbky a navrhneme, čo sledovať"
- **Analýza + Kontrola zmluvy — €19.99** — "Ideálne: analýza + reálna kontrola vašej zmluvy" ← recommended
- Small text: *"Chcete len dostať správu emailom bez platby? [Zanechajte email →]"* — email capture

The email capture for NÍZKE is a soft retention play:
- They get a "summary of their choices" emailed
- With a CTA: "Zákon sa mení — skontrolujte sa znova každý rok"
- Re-engagement hook for future conversion

---

## Defence Strategy — Additional Report Section

Every paid report includes a **Stratégia obrany** section.

This covers the scenario where Inšpektorát práce (Úrad práce) actually visits.

### Section content

**Čo robiť pred kontrolou (if user has time before a visit):**
- Checklist of documents to have in a folder and ready:
  - Zmluva so všetkými klientmi (all contracts)
  - Faktúry za posledné 2 roky (invoices from the past 2 years)
  - Doklady o vlastnom vybavení (equipment receipts)
  - Výpisy z bankového účtu preukazujúce rôznych platiteľov
  - Doklady o vlastných nákladoch (coworking, poistenie, telefón...)
- 3 quick wins: what to fix in 24 hours if you can

**Typické otázky inšpektora a odporúčané odpovede:**

Inspectors ask standard questions. For each question, provide the safe framing:

| Otázka inšpektora | Čo povedať | Čo NEPOVEDAŤ |
|------------------|-----------|--------------|
| "Pre koho pracujete?" | "Pre viacerých klientov — [vymenovať aj malých]" | "Pracujem len pre [klient]" |
| "Kto vám určuje pracovný čas?" | "Ja si ho určujem sám podľa deadlinov" | "Chodím do práce od 9 do 17" |
| "Čie zariadenia používate?" | "Vlastný laptop, vlastné licencie — tu sú doklady" | "Mám laptop od firmy" |
| "Dostávate rovnakú sumu každý mesiac?" | "Výška faktúry závisí od dodaného rozsahu" | "Áno, vždy rovnako" |
| "Môžete odmietnuť zadanie?" | "Áno, zmluva mi dáva právo odmietnuť" | "Nie, musím splniť čo mi zadajú" |
| "Máte nadriadeného?" | "Nie, zodpovedám za výsledok, nie niekomu v hierarchii" | "Reportujem [manažer]ovi" |

**Počas kontroly — vaše práva:**
- Máte právo na prítomnosť advokáta
- Nie ste povinný odpovedať na otázky ihneď — môžete požiadať o čas na konzultáciu
- Každý protokol si prečítajte pred podpisom, môžete odmietnuť podpis s námietkou

**Čo ak vydajú sankciu:**
- Máte právo na odvolanie (lehota spravidla 15 dní)
- Odvolanie podávate nadriadenému orgánu NIŽP
- Pri prvom pochybení sa sankcia môže zmeniť na napomenutie
- Konzultujte okamžite s advokátom — čas je kľúčový

> *Táto sekcia je informačná. Konkrétne kroky pri skutočnej kontrole konzultujte s advokátom.*
