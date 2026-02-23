# Questionnaire — Legal Architecture

> Source: zakonypreludi.sk, verified 23.02.2026.
> Laws: ZP = Zákon č. 311/2001 Z.z. (ver. 01.01.2026); NP = Zákon č. 82/2005 Z.z. (ver. 01.02.2025)

---

## The Core Legal Test

**§1 ods. 2 ZP — Statutory definition of závislá práca (exact text):**
> "Závislá práca je práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa
> a podriadenosti zamestnanca, osobne zamestnancom pre zamestnávateľa,
> podľa pokynov zamestnávateľa, v jeho mene."

**§1 ods. 3 ZP — The prohibition (exact text):**
> "Závislá práca nemôže byť vykonávaná v zmluvnom občianskoprávnom vzťahu
> alebo v zmluvnom obchodnoprávnom vzťahu podľa osobitných predpisov."

If a SZČO's relationship meets §1 ods. 2 markers AND they invoice via živnosť → §2 ods. 1 Zákon 82/2005 = nelegálna práca.

**The functional test — §47 ods. 1 písm. b) ZP:**
> "zamestnanec je povinný podľa pokynov zamestnávateľa vykonávať práce osobne
> podľa pracovnej zmluvy v určenom pracovnom čase a dodržiavať pracovnú disciplínu."

This is what závislá práca looks like from the worker's side:
1. Following instructions (pokyny) — HOW and WHAT
2. Personally (osobne) — not delegatable
3. In set working time (určený pracovný čas)
4. Following work discipline (pracovná disciplína)

**The management test — §9 ods. 3 ZP:**
> "Vedúci zamestnanci zamestnávateľa sú zamestnanci, ktorí sú na jednotlivých
> stupňoch riadenia zamestnávateľa oprávnení **určovať a ukladať podriadeným
> zamestnancom pracovné úlohy, organizovať, riadiť a kontrolovať ich prácu
> a dávať im na ten účel záväzné pokyny**."

If a SZČO has someone doing this to them, they are in a subordinate position (M1).

---

## 10 Questions — Legal Mapping

Each question tests one or more specific statutory markers. Questions are ordered
from most to least diagnostic — inspectors follow the same logical sequence.

---

### Q1 — Nadriadenosť: Kto riadi vašu prácu? (§1(2) M1 + §9(3))

**Legal test:** Does the client assign tasks, organize, direct, control your work,
and give binding instructions? If yes → vzťah nadriadenosti a podriadenosti.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Áno — mám priameho nadriadeného/manažéra u klienta, ktorý mi zadáva úlohy, kontroluje prácu a dáva záväzné pokyny | HIGH | Explicit §9(3) hierarchy proven |
| Čiastočne — klient mi zadáva úlohy ale detailný postup je na mne | MEDIUM | Partial subordination; borderline M1 |
| Nie — klient definuje iba výsledok (deliverable), nie ako ho dosiahnuť | LOW | Strong contractor indicator |

**Step 3 sub-questions:**
- HIGH: Kto konkrétne je váš nadriadený u klienta (meno/pozícia)? Ako sú zadávané úlohy — ústne, emailom, cez Jira/Asana? Reportujete mu pravidelne o postupe?
- MEDIUM: Existuje dohoda o tom, čo rozhoduje klient a čo vy? Je to v zmluve?
- LOW: Ako preukazujete, že ste zodpovedný za výsledok nie za čas? (napr. zmluva o dielo, akceptačné protokoly)

---

### Q2 — Pokyny o spôsobe výkonu (§1(2) M4 + §47(1)(b))

**Legal test:** §47(1)(b) says employees work "podľa pokynov" — following instructions
on HOW to perform the work. A contractor decides HOW; a client only decides WHAT.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Klient mi hovorí ako pracovať — určuje postupy, metódy, technológie a schvaľuje každý krok | HIGH | Core M4 marker directly triggered |
| Klient určuje rámec, ale v jeho medziach rozhodujem o spôsobe sám | MEDIUM | Partial; depends on how tight the framework is |
| Klient definuje iba výsledok — postup, metódy a nástroje volím výlučne sám | LOW | True contractor indicator |

**Step 3 sub-questions:**
- HIGH: Existujú záznamy o pokynoch? (napr. Jira tickety, emaily, Slack správy). Môžete odporovať technickému rozhodnutiu klienta na základe vlastného odborného názoru?
- MEDIUM: Uveďte príklad — čo klient určuje a čo rozhodujete vy sami?
- LOW: Ako je to zakotvené v zmluve? Je zmluva uzatvorená ako "zmluva o dielo" (§631+ OZ) alebo inak?

---

### Q3 — Pracovný čas (§47(1)(b) — "v určenom pracovnom čase")

**Legal test:** §47(1)(b) explicitly includes "v určenom pracovnom čase" as a marker
of employment obligation. Set hours by the client = employer behavior.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Klient určuje presné hodiny/dni kedy musím byť k dispozícii | HIGH | Direct §47(1)(b) trigger |
| Máme dohodnuté rámcové hodiny s flexibilitou (napr. "core hours" 10-15h) | MEDIUM | Partial; frequency and strictness matter |
| Pracujem výlučne kedy chcem — klient neurčuje čas, len deadline | LOW | Strong contractor indicator |

**Step 3 sub-questions:**
- HIGH: Je to formálne v zmluve alebo len faktická prax? Eviduje klient vašu dochádzku alebo prítomnosť (timesheet, access card, standup meetings)?
- MEDIUM: Aká je flexibilita v praxi — môžete pracovať cez noc/víkend bez sankcie?
- LOW: Je pracovná nezávislosť výslovne v zmluve? Pracujete skutočne v rôznych hodinách?

---

### Q4 — Osobné plnenie (§1(2) M2 + §47(1)(b) — "osobne")

**Legal test:** §47(1)(b) requires personal performance ("osobne"). In a commercial
relationship, you can substitute yourself or use subcontractors without restriction.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Nie — každú prácu musím vykonávať osobne, nemôžem poslať niekoho iného | HIGH | Core M2 proven |
| Môžem používať subdodávateľov ale klient musí schváliť každú osobu | MEDIUM | Partial M2; approval requirement weakens contractor status |
| Áno — môžem slobodne poslať subdodávateľa bez schválenia klientom | LOW | Strong contractor indicator |

**Step 3 sub-questions:**
- HIGH: Je povinnosť osobného plnenia v zmluve? Skúste si predstaviť: čo by sa stalo, ak by ste dnes poslali kolegu miesto seba?
- MEDIUM: Aký je schvaľovací proces? Stalo sa, že ste subdodávateľa reálne použili?
- LOW: Je toto právo v zmluve? Máte reálnych subdodávateľov alebo kolegov, ktorých využívate?

---

### Q5 — Exkluzivita a konkurenčné obmedzenia (§13(6) ZP ako referenčný bod)

**Legal test:** §13 ods. 6 ZP explicitly states that an employer CANNOT forbid
an employee from working elsewhere outside set hours. If your "client" has an
exclusivity clause or you cannot work for others — it mimics employment.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Pracujem výlučne pre jedného klienta — fakticky alebo zmluvne | HIGH | Economic exclusivity = strongest indicator of M3 |
| Pracujem prevažne pre jedného klienta (80%+ príjmu), príležitostne iní | MEDIUM | Partial economic dependency |
| Aktívne pracujem pre 3 a viac klientov — diverzifikovaný príjem | LOW | True multi-client contractor |

**Step 3 sub-questions:**
- HIGH: Je exkluzivita v zmluve (konkurenčná doložka) alebo len faktická? Skúste: čo by sa stalo, ak by ste oznámili klientovi, že začínate pracovať pre konkurenciu?
- MEDIUM: Ako je rozdelený príjem medzi klientov percentuálne? Aktívne hľadáte ďalších klientov?
- LOW: Máte faktúry potvrdzujúce aktívnu spoluprácu so všetkými klientmi za posledných 12 mesiacov?

---

### Q6 — Miesto výkonu práce (§43(1)(b) — povinný prvok pracovnej zmluvy)

**Legal test:** §43(1)(b) ZP requires employment contracts to specify "miesto výkonu
práce" — because employers determine where employees work. If your client
determines your work location, it mirrors this employment characteristic.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Pracujem takmer výlučne v priestoroch klienta — mám tam pridelené pracovisko | HIGH | Client controls place = §43(1)(b) indicator |
| Kombinácia — čiastočne u klienta, čiastočne vlastné priestory | MEDIUM | Partial; ratio and reasons matter |
| Pracujem výlučne z vlastných priestorov (domov, coworking, vlastná kancelária) | LOW | Contractor indicator |

**Step 3 sub-questions:**
- HIGH: Máte u klienta pridelený vlastný stôl/kanceláriu? Vstupné karty? Je fyzická prítomnosť v zmluve alebo ich internej politike? Platíte si sami coworking alebo kanceláriu?
- MEDIUM: Je prítomnosť u klienta dobrovoľná alebo požadovaná? Ako je to v zmluve?
- LOW: Máte zmluvu (coworking) alebo faktúry za vlastné priestory? Je miesto výkonu výslovne v zmluve?

---

### Q7 — Prostriedky a zariadenia (praktický indikátor §1(2) M4/M1)

**Legal test:** Not directly in §1(2) definition, but a key practical indicator used
by inspectors. Providing tools creates economic dependence and signals control.
Courts and inspectors treat employer-provided equipment as strong evidence of M1/M4.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Pracujem výlučne so zariadeniami/softvérom klienta | HIGH | Economic dependence + infrastructure control |
| Kombinácia — niektoré zariadenia sú moje, iné od klienta | MEDIUM | Partial; what specifically and why |
| Výlučne vlastné zariadenia, licencie a infraštruktúra | LOW | Independent contractor indicator |

**Step 3 sub-questions:**
- HIGH: Kto je vlastníkom zariadení (aktíva evidované u klienta)? Môžete si ich vziať domov? Softvérové licencie — sú na klienta alebo na vás?
- MEDIUM: Ktoré zariadenia sú vaše a ktoré od klienta? Odpisujete vlastné zariadenia v účtovníctve?
- LOW: Máte doklady (faktúry, odpisy) o vlastnom vybavení? Aká je ročná hodnota vášho podnikateľského majetku?

---

### Q8 — Pracovná disciplína a možnosť odmietnuť (§47(1)(b) + §47(3))

**Legal test:** §47(1)(b) says employees follow "pracovná disciplína" — the employer's
internal rules. §47(3) limits employee refusal only to illegal/dangerous work.
In a commercial relationship, you can refuse any task for any business reason.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Nie — musím splniť každú úlohu, nemôžem odmietnuť; v zmluve sú sankcie za neplnenie | HIGH | Core §47(1)(b) marker; pracovná disciplína |
| Teoreticky môžem odmietnuť ale v praxi by to malo vážne dôsledky | MEDIUM | Practical disciplína without formal clause |
| Áno — bežne odmietam alebo prerokúvam rozsah; nie sú za to sankcie | LOW | Commercial relationship indicator |

**Step 3 sub-questions:**
- HIGH: Sú sankcie za neplnenie (penále, okamžité ukončenie zmluvy) v zmluve? Zadáva úlohy klient jednosmerne alebo sa rozsah vždy dohaduje?
- MEDIUM: Stalo sa, že ste odmietli? Čo sa stalo? Hrozilo ukončenie spolupráce?
- LOW: Je právo odmietnuť v zmluve? Uveďte príklad odmietnutia zadania.

---

### Q9 — Štruktúra odmeny (§43(1)(d) — mzdové podmienky ako pracovná charakteristika)

**Legal test:** §43(1)(d) ZP requires employment contracts to specify "mzdové podmienky."
A salary-like payment pattern (regular, fixed, regardless of actual output delivered)
is a strong indicator of employment. Contractors invoice for specific deliverables.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Pevná mesačná suma — rovnaká každý mesiac bez ohľadu na objem dodanej práce | HIGH | Wage pattern = §43(1)(d) indicator; no deliverable link |
| Mesačne, ale výška závisí od skutočne odpracovaného alebo dodaného objemu | MEDIUM | Borderline; depends on documentation |
| Projektovo alebo nepravidelne — fakturujem po odovzdaní konkrétneho výstupu | LOW | Commercial delivery pattern |

**Step 3 sub-questions:**
- HIGH: Je táto suma definovaná v zmluve? Dostávate ju vždy v rovnaký deň? Existuje dokumentácia čo bolo dodané za každú faktúru, alebo len "mesačná paušálna odmena"?
- MEDIUM: Existuje evidencia dodaných výstupov za každú faktúru? Líšia sa vaše faktúry mesiac od mesiaca?
- LOW: Fakturujete vždy po konkrétnom deliverable? Máte akceptačné protokoly alebo odovzdávacie záznamy?

---

### Q10 — Podnikateľské riziko a integrácia (kontrast k §1(2) M3)

**Legal test:** §1(2) says závislá práca is work done "pre zamestnávateľa" — the
economic output goes to the employer. A true entrepreneur bears own risk: can lose
money, has own assets, clients can default on them, they invest in their business.

| Answer | Level | What it proves |
|--------|-------|---------------|
| Nemám prakticky žiadne vlastné podnikateľské náklady ani riziko | HIGH | No entrepreneurial substance; work is fully "pre klienta" |
| Minimálne — zopár výdavkov (telefón, internet) ale reálne riziko nenesiem | MEDIUM | Insufficient economic independence |
| Nesiem reálne podnikateľské riziko — vlastné investície, poistenie, riziko nezaplatenia | LOW | Genuine entrepreneur indicator |

**Step 3 sub-questions:**
- HIGH: Čo odpisujete vo svojom účtovníctve? Máte podnikateľské poistenie zodpovednosti? Stalo sa, že klient nezaplatil?
- MEDIUM: Aké sú vaše ročné podnikateľské náklady celkovo? Máte podnikateľské poistenie?
- LOW: Aká je ročná hodnota podnikateľských investícií a aktív? Máte doklady?

---

## Scoring Logic

```typescript
function calculateScore(answers: QuestionAnswer[]) {
  const weights = { HIGH: 3, MEDIUM: 1, LOW: 0 };
  const score = answers.reduce((s, a) => s + weights[a.answer], 0);
  const highCount = answers.filter(a => a.answer === 'HIGH').length;

  // VYSOKÉ: score ≥ 8 OR 3+ HIGH answers
  // Rationale: 3 HIGH = 3 independent statutory markers proven
  // §1(2) ZP: only needs the relationship to display these characteristics
  const riskLevel =
    highCount >= 3 || score >= 8 ? 'VYSOKE' :
    score >= 4                   ? 'STREDNE' : 'NIZKE';

  return { score, riskLevel, highCount, triggeredFactors };
}
```

**Why these thresholds:**
- A HIGH answer means a specific statutory marker (§1(2) ZP) is likely triggered
- 3 HIGH answers = 3 separate legal markers proven = strong case under §1(2)
- Score ≥ 8 = combination of moderate and high indicators across multiple markers
- Inspectors use a "totality of circumstances" test — it's never one factor alone

---

## What the Questionnaire Cannot Capture

The questionnaire measures **factual patterns**, not the contract text. Missing:
1. The actual contract wording (needs contract review)
2. Email/Slack evidence of subordination (only user can know this)
3. Length of relationship (captured in context text)
4. Whether the client treats other SZČO the same way (industry pattern)
5. Whether the SZČO was previously an employee of the same client (prior relationship)

All of these SHOULD be captured in the Step 3 context texts.
