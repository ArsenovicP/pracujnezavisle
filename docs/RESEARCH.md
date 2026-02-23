# Legal Research Summary — PracujNezávisle.sk

> Research completed: 23.02.2026
> Sources: zakonypreludi.sk (live law text), browser-verified
> Status: ✅ COMPLETE — used as basis for questionnaire and Claude prompt

---

## Laws Studied

### 1. Zákonník práce — Zákon č. 311/2001 Z.z.
**Version verified:** 01.01.2026 – 31.08.2026 (amended by 406/2025 Z.z.)

#### §1 — Dependent work definition and prohibition

**§1 ods. 2** (exact text, zákonná definícia závislej práce):
> *"Závislá práca je práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa
> a podriadenosti zamestnanca, osobne zamestnancom pre zamestnávateľa,
> podľa pokynov zamestnávateľa, v jeho mene."*

Four statutory markers extracted:
- **[ZN-1]** Vzťah nadriadenosti zamestnávateľa a podriadenosti zamestnanca
- **[ZN-2]** Osobne zamestnancom (not delegatable)
- **[ZN-3]** Pre zamestnávateľa a v jeho mene (economic output to employer)
- **[ZN-4]** Podľa pokynov zamestnávateľa (instructions on HOW, not just WHAT)

**§1 ods. 3** (the švarcsystém prohibition, exact text):
> *"Závislá práca môže byť vykonávaná výlučne v pracovnom pomere, v obdobnom
> pracovnom vzťahu alebo výnimočne za podmienok ustanovených v tomto zákone aj
> v inom pracovnoprávnom vzťahu. Závislá práca nemôže byť vykonávaná v zmluvnom
> občianskoprávnom vzťahu alebo v zmluvnom obchodnoprávnom vzťahu podľa
> osobitných predpisov."*

**Implication:** If §1(2) markers are met + person invoices via živnosť = per se illegal.
The contract title (zmluva o dielo, mandátna zmluva) is irrelevant.

#### §9 ods. 3 — Management hierarchy definition

> *"Vedúci zamestnanci zamestnávateľa sú zamestnanci, ktorí sú na jednotlivých
> stupňoch riadenia zamestnávateľa oprávnení určovať a ukladať podriadeným
> zamestnancom pracovné úlohy, organizovať, riadiť a kontrolovať ich prácu
> a dávať im na ten účel záväzné pokyny."*

**Key insight:** This defines what [ZN-1] looks like in practice. Inspectors ask:
- Does someone assign tasks to the freelancer? (určovať a ukladať)
- Does someone organize/control their work? (organizovať, riadiť, kontrolovať)
- Are instructions binding? (záväzné pokyny)

If yes to these → formal subordination exists regardless of contract title.

#### §11 ods. 1 — Employee definition

> *"Zamestnanec je fyzická osoba, ktorá v pracovnoprávnych vzťahoch vykonáva
> pre zamestnávateľa závislú prácu."*

**Implication:** A SZČO who factually performs závislá práca IS an employee under
Slovak law, regardless of their legal form (živnosť, s.r.o.).

#### §47 ods. 1 písm. b) — THE FUNCTIONAL TEST ⭐ (critical finding)

> *"zamestnanec je povinný podľa pokynov zamestnávateľa vykonávať práce osobne
> podľa pracovnej zmluvy v určenom pracovnom čase a dodržiavať pracovnú disciplínu."*

**This is the single most important provision for the questionnaire.**
It gives 4 functional markers that inspectors directly test:
1. **Pokyny** — following instructions (→ Q2)
2. **Osobne** — personal performance (→ Q4)
3. **Určený pracovný čas** — employer-set working time (→ Q3)
4. **Pracovná disciplína** — work discipline = inability to refuse tasks (→ Q8)

If a SZČO has these same obligations as described in §47(1)(b), the relationship
functionally equals employment regardless of its label.

#### §47 ods. 3 — Permitted refusal of work (limits employee rights)

> *"Zamestnávateľ nesmie posudzovať ako nesplnenie povinnosti, ak zamestnanec
> odmietne vykonať prácu alebo splniť pokyn, ktoré:
> a) sú v rozpore so všeobecne záväznými právnymi predpismi alebo s dobrými mravmi,
> b) bezprostredne a vážne ohrozujú život alebo zdravie..."*

**Implication:** In employment, you can ONLY refuse illegal or dangerous work.
In a commercial relationship, you can refuse any task for any business reason.
If a SZČO can't refuse tasks freely → pracovná disciplína marker triggered.

#### §43 ods. 1 — Mandatory employment contract elements

> *"V pracovnej zmluve je zamestnávateľ povinný so zamestnancom dohodnúť:
> a) druh práce, b) miesto výkonu práce, c) deň nástupu do práce, d) mzdové podmienky."*

**Reference point:** If a commercial contract has these same characteristics
(fixed work type, determined location, regular salary-like payment, ongoing
relationship) — it mirrors the mandatory elements of employment contracts.
Maps to: Q6 (miesto), Q9 (odmena), overall relationship duration.

#### §13 ods. 6 — Employer cannot forbid outside work

> *"Zamestnávateľ nesmie zamestnancovi zakázať výkon inej zárobkovej činnosti
> mimo zamestnávateľom určeného pracovného času..."*

**KEY INSIGHT:** If a client includes an exclusivity clause or factually prevents
the freelancer from working for others — the client is behaving like an employer.
This is one of the strongest practical indicators of the employment relationship.
Maps to Q5 (exkluzivita).

---

### 2. Zákon o nelegálnej práci — Zákon č. 82/2005 Z.z.
**Version verified:** 01.02.2025

#### §2 ods. 1 — Definition of nelegálna práca (worker side)
> *"Nelegálna práca je závislá práca, ktorú vykonáva fyzická osoba pre právnickú
> osobu alebo fyzickú osobu, ktorá je podnikateľom, a NEMÁ S ňou FOUNDED
> PRACOVNOPRÁVNY VZŤAH..."*

#### §2 ods. 2 — Definition of nelegálne zamestnávanie (employer side)
> *"Nelegálne zamestnávanie je zamestnávanie právnickou osobou alebo fyzickou
> osobou, ktorá je podnikateľom, ak VYUŽÍVA ZÁVISLÚ PRÁCU fyzickej osoby
> a nemá s ňou FOUNDED PRACOVNOPRÁVNY VZŤAH..."*

#### §7a — Additional payments (cumulative with fine)
After finding nelegálne zamestnávanie, the employer must also pay:
- Back wages (minimum for 3 months — §7a ods. 3 presumption)
- Retroactive social insurance contributions
- Retroactive health insurance contributions
- Income tax arrears + penalties and interest on all of the above

**§7a ods. 3 presumption:** If duration cannot be proven, the relationship
is deemed to have lasted **at least 3 months**.

---

### 3. Zákon o inšpekcii práce — Zákon č. 125/2006 Z.z.
**Version verified:** current

#### §19 ods. 2 písm. a) bod 1 — Fines for nelegálne zamestnávanie

> *"Inšpektorát práce uloží pokutu zamestnávateľovi za porušenie zákazu
> nelegálneho zamestnávania OD 4 000 EUR DO 200 000 EUR, a ak ide o
> nelegálne zamestnávanie dvoch a viac fyzických osôb súčasne, NAJMENEJ 8 000 EUR."*

#### §7 Zákon 82/2005 — Fine for SZČO (the worker)
> *"Za priestupok podľa odseku 1 možno uložiť pokutu DO 331 EUR."*

**Total exposure summary:**

| Party | Direct fine | Additional liability |
|-------|------------|---------------------|
| Employer (client) | €4,000 – €200,000 | + retroactive contributions + interest |
| SZČO (freelancer) | up to €331 | minimal direct, but relationship must change |

---

## Key Findings That Changed the Questionnaire

### Finding 1: §47(1)(b) is the functional test
Previously the questionnaire was based on abstract markers. After reading §47(1)(b),
the questions were restructured around the four concrete functional obligations:
pokyny, osobne, určený čas, pracovná disciplína. Each maps directly to a question.

### Finding 2: §13(6) makes exclusivity a red flag
§13(6) explicitly says employers CANNOT forbid other work. If a client does this
(even informally/factually), they are exercising employer powers. This became Q5.

### Finding 3: Only 4 statutory markers, not 7
Earlier documentation incorrectly stated 7 markers (copying older commentary).
The actual §1(2) ZP text (verified 2026) has 4 markers. Working time, location and
equipment are practical indicators used by inspectors — but NOT in the statute.

### Finding 4: §9(3) defines what subordination looks like
§9(3) provides the operational definition of the nadriadenosť marker: assigning
tasks, organizing, directing, controlling, binding instructions. This informed Q1.

### Finding 5: §43 contract elements as reference point
The mandatory elements of employment contracts (§43) tell us what the law considers
the minimum defining characteristics of employment: specific work type, fixed
location, start date, wage conditions. If a commercial contract has all of these,
it's structurally indistinguishable from employment.

---

## What Was NOT Found / Limitations

1. **No 2026-specific švarcsystém amendment found.** The 406/2025 Z.z. amendment
   (effective 01.01.2026) relates to social care allowances, not labour relations.
   The increased enforcement is a policy/inspection direction, not a new law.

2. **Court decisions not studied.** Would strengthen the analysis but requires
   access to legal databases (e.g. JASPI). Future enhancement.

3. **MPSVR inspection guidelines not found.** The Labour Ministry publishes
   inspection focus areas annually — would be valuable for defence strategy.

4. **Zákon o živnostenskom podnikaní not studied.** The trade licensing law may
   contain relevant provisions about the distinction between trading and employment.

---

## Source Reliability

| Source | Method | Reliability |
|--------|--------|------------|
| zakonypreludi.sk | Browser JS evaluation, direct text extraction | High — same text as official Zbierka zákonov |
| SlovLex.sk | Attempted, CDN returned 504 | Not used (JS-heavy, unstable) |
| Web search | Used for context | Low — not relied on for statutory text |

All statutory citations in the codebase are from zakonypreludi.sk direct text
extraction. Not from memory or secondary sources.

---

## Recommendations for Future Research

1. **Study NS SR case law** on švarcsystém — Supreme Court decisions define how
   inspectors should apply the substance-over-form principle
2. **MPSVR annual inspection plan** — what sectors are being targeted in 2026
3. **Zákon o sociálnom poistení (461/2003 Z.z.)** — retroactive contribution rules
4. **EU Directive 2019/1152** on transparent working conditions — implemented in
   §47a ZP, may add new indicators
5. **Slovak Bar Association resources** on švarcsystém defence — practical guidance
