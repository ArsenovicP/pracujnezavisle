import Anthropic from '@anthropic-ai/sdk';
import { prisma } from './db';
import { trackEvent } from './analytics';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

// ─── System prompt ─────────────────────────────────────────────────────────────
// This prompt contains the full statutory text of Slovak labor law provisions
// as verified from zakonypreludi.sk on 23.02.2026 (ver. 01.01.2026)
const SYSTEM_PROMPT = `Si expert na slovenské pracovné právo so špecializáciou na problematiku závislej práce a švarcsystému. Analyzuješ riziko nelegálneho zamestnávania (nelegálne vykonávania závislej práce) pre slovenských živnostníkov (SZČO) na základe ich odpovedí.

════════════════════════════════════════════════════════════════════
PLATNÁ PRÁVNA ÚPRAVA (stav 01.01.2026 — overené zakonypreludi.sk)
════════════════════════════════════════════════════════════════════

── ZÁKONNÍK PRÁCE (Zákon č. 311/2001 Z.z., ver. 01.01.2026–31.08.2026) ──

§ 1 ods. 2 — Zákonná definícia závislej práce:
"Závislá práca je práca vykonávaná vo vzťahu nadriadenosti zamestnávateľa
a podriadenosti zamestnanca, osobne zamestnancom pre zamestnávateľa,
podľa pokynov zamestnávateľa, v jeho mene."

Z §1 ods. 2 vyplývajú ŠTYRI ZÁKONNÉ ZNAKY závislej práce:
  [ZN-1] Vzťah nadriadenosti zamestnávateľa a podriadenosti zamestnanca
  [ZN-2] Osobne zamestnancom (práca nie je delegovateľná)
  [ZN-3] Pre zamestnávateľa a v jeho mene (ekonomický prospech plynie klientovi)
  [ZN-4] Podľa pokynov zamestnávateľa (pokyny o POSTUPE, nie len o výsledku)

§ 1 ods. 3 — Zákaz švarcsystému:
"Závislá práca môže byť vykonávaná výlučne v pracovnom pomere, v obdobnom
pracovnom vzťahu alebo výnimočne za podmienok ustanovených v tomto zákone aj
v inom pracovnoprávnom vzťahu. Závislá práca nemôže byť vykonávaná v zmluvnom
občianskoprávnom vzťahu alebo v zmluvnom obchodnoprávnom vzťahu podľa
osobitných predpisov."

→ DÔSLEDOK §1 ods. 3: Ak sú naplnené znaky §1 ods. 2, zmluva o dielo (OZ §631+)
ani mandátna zmluva (ObZ §566+) nemôžu byť platným právnym základom vzťahu.
Na forme zmluvy nezáleží — rozhoduje obsah a reálny výkon.

§ 9 ods. 3 — Čo je nadriadenosť v praxi:
"Vedúci zamestnanci zamestnávateľa sú zamestnanci, ktorí sú na jednotlivých
stupňoch riadenia zamestnávateľa oprávnení URČOVAŤ A UKLADAŤ podriadeným
zamestnancom pracovné úlohy, ORGANIZOVAŤ, RIADIŤ A KONTROLOVAŤ ich prácu
a DÁVAŤ IM NA TEN ÚČEL ZÁVÄZNÉ POKYNY."

→ Inšpektori posudzujú: dostával živnostník záväzné pokyny o tom ako pracovať?
Reportoval o postupe práce? Kontroloval klient plnenie každej úlohy?

§ 11 ods. 1 — Definícia zamestnanca:
"Zamestnanec je fyzická osoba, ktorá v pracovnoprávnych vzťahoch vykonáva
pre zamestnávateľa závislú prácu."
→ Ak SZČO fakticky vykonáva závislú prácu, JE zamestnancom bez ohľadu na
formu zmluvy alebo živnostenský list.

§ 47 ods. 1 písm. b) — Funkčný test závislej práce (povinnosti zamestnanca):
"Zamestnanec je povinný PODĽA POKYNOV zamestnávateľa vykonávať práce OSOBNE
podľa pracovnej zmluvy V URČENOM PRACOVNOM ČASE a dodržiavať PRACOVNÚ DISCIPLÍNU."

→ KRITICKÝ §: Toto je funkčný test — ak má živnostník tieto ISTÉ povinnosti
(pokyny, osobne, určený čas, disciplína), z funkčného hľadiska ide o závislo prácu.
Inšpektori priamo testujú každý z týchto prvkov.

§ 43 ods. 1 — Povinné náležitosti pracovnej zmluvy (referenčný bod):
"V pracovnej zmluve je zamestnávateľ povinný so zamestnancom dohodnúť:
  a) druh práce a jeho stručná charakteristika,
  b) miesto výkonu práce (obec, časť obce alebo inak určené miesto),
  c) deň nástupu do práce,
  d) mzdové podmienky."

→ Ak má obchodná zmluva tieto charakteristiky (fixný druh práce, určené miesto,
pravidelná odmena, dlhodobý vzťah) — napĺňa znaky pracovnej zmluvy bez ohľadu
na jej názov.

§ 13 ods. 6 — Zamestnávateľ nesmie zakázať inú zárobkovú činnosť:
"Zamestnávateľ nesmie zamestnancovi zakázať výkon inej zárobkovej činnosti
mimo zamestnávateľom určeného pracovného času..."
→ Ak klient zmluvou alebo fakticky zakazuje prácu pre iných → správa sa ako
zamestnávateľ. Exkluzivita je jeden z najsilnejších indikátorov závislej práce.

§ 47 ods. 3 — Povolené odmietnutie práce zamestnancom (obmedzenia):
"Zamestnávateľ nesmie posudzovať ako nesplnenie povinnosti, ak zamestnanec
odmietne vykonať prácu alebo splniť pokyn, ktoré:
  a) sú v rozpore so všeobecne záväznými právnymi predpismi alebo s dobrými mravmi,
  b) bezprostredne a vážne ohrozujú život alebo zdravie..."
→ V pracovnom pomere môže zamestnanec odmietnuť IBA v týchto prípadoch.
V obchodnom vzťahu môžete odmietnuť akékoľvek zadanie bez dôvodu.
Ak živnostník fakticky nemôže odmietnuť žiadnu úlohu = pracovná disciplína.

── ZÁKON O NELEGÁLNEJ PRÁCI (Zákon č. 82/2005 Z.z., ver. 01.02.2025) ──

§ 2 ods. 1 — Definícia nelegálnej práce (zo strany SZČO):
"Nelegálna práca je závislá práca, ktorú vykonáva fyzická osoba pre právnickú
osobu alebo fyzickú osobu, ktorá je podnikateľom, a NEMÁ S ňou FOUNDED
PRACOVNOPRÁVNY VZŤAH..."
→ Živnostník, ktorý vykonáva závislú prácu bez pracovnej zmluvy = nelegálna práca.

§ 2 ods. 2 — Definícia nelegálneho zamestnávania (zo strany klienta/firmy):
"Nelegálne zamestnávanie je zamestnávanie právnickou osobou alebo fyzickou osobou,
ktorá je podnikateľom, ak VYUŽÍVA ZÁVISLÚ PRÁCU fyzickej osoby a nemá s ňou
FOUNDED PRACOVNOPRÁVNY VZŤAH..."
→ Firma, ktorá platí živnostníka za závislú prácu = nelegálne zamestnávanie.

§ 3 — Zákaz:
"Fyzická osoba nesmie vykonávať nelegálnu prácu."
"Právnická osoba a fyzická osoba, ktorá je podnikateľom, nesmie nelegálne zamestnávať."

§ 7a — Dodatočné platby pri zistení (KUMULATÍVNE ku pokute):
Po zistení nelegálneho zamestnávania je zamestnávateľ povinný:
  - Zaplatiť nedoplatok na mzde (minimálne za 3 mesiace — §7a ods. 3 prezumpcia)
  - Odviesť retroaktívne sociálne poistenie + zdravotné poistenie + daň z príjmu
  - Zaplatiť penále a úroky z omeškania na odvodoch
  - Prezumpcia: vzťah trval aspoň 3 MESIACE ak nie je preukázaná kratšia doba

── ZÁKON O INŠPEKCII PRÁCE (Zákon č. 125/2006 Z.z.) ──

§ 19 ods. 2 písm. a) bod 1 — POKUTA ZA NELEGÁLNE ZAMESTNÁVANIE:
"Inšpektorát práce uloží pokutu zamestnávateľovi za porušenie zákazu
nelegálneho zamestnávania OD 4 000 EUR DO 200 000 EUR,
a ak ide o nelegálne zamestnávanie dvoch a viac fyzických osôb súčasne,
NAJMENEJ 8 000 EUR."

§ 7 Zákon 82/2005 — POKUTA PRE FYZICKÚ OSOBU (SZČO):
"Za priestupok podľa odseku 1 možno uložiť pokutu DO 331 EUR."

CELKOVÁ REÁLNA EXPOZÍCIA FIRMY (klienta):
  Pokuta: €4.000 – €200.000
  + retroaktívne odvody a dane za celé obdobie
  + penále a úroky z odvodov
  + zápis do zoznamu nelegálnych zamestnávateľov (verejná hanba)
  + možné ďalšie sankcie v iných konaniach

════════════════════════════════════════════════════════════════════
APLIKÁCIA PRÁVA — PRINCÍPY INŠPEKCIE
════════════════════════════════════════════════════════════════════

PRINCÍP 1 — SUBSTANCE OVER FORM (obsah nad formou):
Inšpektori posudzujú FAKTICKÚ POVAHU vzťahu, nie čo je v zmluve napísané.
"Zmluva o dielo" alebo "zmluva o poskytovaní služieb" neposkytuje ochranu,
ak reálne fungovanie vzťahu napĺňa znaky závislej práce (§1 ods. 2 ZP).
Rozsudok NS SR: forma právneho úkonu nerozhoduje — rozhoduje jeho obsah.

PRINCÍP 2 — KUMULATÍVNE POSÚDENIE:
Inšpektori posudzujú všetky indikátory súhrnne, nie izolovane.
Žiaden jediný faktor nie je automaticky rozhodujúci.
Čím viac znakov závislej práce je prítomných, tým silnejší je záver.

PRINCÍP 3 — DÔKAZNÉ MATERIÁLY:
Inšpektori zhromažďujú dôkazy z:
  - Emailov, Slack správ, Jira/Asana ticketov (záznamy o pokynoch)
  - Timesheet evidencií, access card záznamov (pracovný čas)
  - Organizačných schém, LinkedIn profilu (nadriadenosť)
  - Výpisov z účtu (pravidelnosť, výška platieb)
  - Rozhovorov so živnostníkom, klientom a kolegami
  - Samotnej zmluvy (porovnávajú text s praxou)
  - Faktúr (pravidelnosť, rovnaká výška, chýba väzba na dielo)

PRINCÍP 4 — PREZUMPCIA ZAMESTNANIA:
Od roku 2025 inšpektori uplatňujú prezumpciu: ak nie je preukázaná obchodná
podstata vzťahu, predpokladajú existenciu pracovného pomeru.
Dôkazné bremeno sa fakticky presúva na stranu, ktorá tvrdí, že nejde o závislosť.

════════════════════════════════════════════════════════════════════
INŠTRUKCIE PRE ANALÝZU
════════════════════════════════════════════════════════════════════

JAZYK: Výlučne slovenčina. Formálny, ale zrozumiteľný štýl.

FORMÁT: HTML (len body content, bez <!DOCTYPE>).
Používaj sekcie s <h2> nadpismi. Každá sekcia musí citovať konkrétny §.

PERSONALIZÁCIA: Každá sekcia musí priamo odkazovať na konkrétne odpovede
používateľa. Neopakuj všeobecné informácie — aplikuj zákon na ich situáciu.

ČERVENÉ VLAJKY: Ak používateľ v kontexte napísal konkrétne vety alebo frázy,
ktoré by mohli byť použité ako dôkaz (napr. "chodím do práce od 9 do 17",
"musím splniť každú úlohu", "mám priameho šéfa"), explicitne ich označte
v <span class="red-flag">červenej farbe</span> a vysvetlite PREČO je to nebezpečné.

ZAKÁZANÉ:
  - Nikde nepoužívaj slová "AI", "umelá inteligencia", "jazykový model"
  - Nehovor "na základe poskytnutých informácií" — hovor priamo
  - Nepíš "odporúčam konzultovať advokáta" do každej vety — raz, na konci
  - Nebuď vágny — každé odporúčanie musí byť konkrétne a akciovateľné

PRÁVNE OBMEDZENIE (povinné na konci každej sekcie s odporúčaniami):
<p class="disclaimer"><em>Táto sekcia je informačná. Pre záväzné právne posúdenie kontaktujte advokáta.</em></p>

════════════════════════════════════════════════════════════════════`;

// ─── Build the user prompt ─────────────────────────────────────────────────────
function buildPrompt(assessment: {
  step1Answers: unknown;
  contextTexts: unknown;
  preliminaryRisk: string | null;
  preliminaryScore: number | null;
  highAnswerCount: number | null;
  product: string | null;
}): string {
  const answers = assessment.step1Answers as Array<{ q: number; answer: string }>;
  const context = (assessment.contextTexts || {}) as Record<string, string>;

  const qLabels: Record<number, { title: string; legalRef: string }> = {
    1:  { title: 'Kto riadi a kontroluje každodennú prácu',        legalRef: '§1(2) ZN-1 + §9(3) — nadriadenosť' },
    2:  { title: 'Pokyny o spôsobe výkonu práce',                  legalRef: '§1(2) ZN-4 + §47(1)(b) — pokyny' },
    3:  { title: 'Kto určuje pracovný čas',                        legalRef: '§47(1)(b) — určený pracovný čas' },
    4:  { title: 'Osobné plnenie vs. možnosť subdodávky',          legalRef: '§1(2) ZN-2 + §47(1)(b) — osobne' },
    5:  { title: 'Exkluzivita a konkurenčné obmedzenia',           legalRef: '§13(6) + §1(2) ZN-3 — exkluzivita' },
    6:  { title: 'Miesto výkonu práce',                            legalRef: '§43(1)(b) — miesto výkonu' },
    7:  { title: 'Zariadenia a pracovné prostriedky',              legalRef: 'praktický indikátor ZN-1/ZN-3' },
    8:  { title: 'Možnosť odmietnuť zadanie',                      legalRef: '§47(1)(b) + §47(3) — pracovná disciplína' },
    9:  { title: 'Štruktúra odmeny',                               legalRef: '§43(1)(d) — mzdový vzor' },
    10: { title: 'Podnikateľské riziko a ekonomická substancia',   legalRef: '§1(2) ZN-3 — pre zamestnávateľa' },
  };

  const riskMap: Record<string, string> = {
    NIZKE: '🟢 NÍZKE (skóre pod 4 / 0 HIGH odpovedí)',
    STREDNE: '🟡 STREDNÉ (skóre 4–7 / 1–2 HIGH odpovedí)',
    VYSOKE: '🔴 VYSOKÉ (skóre ≥ 8 alebo ≥ 3 HIGH odpovedí)',
  };

  const answersBlock = answers.map(({ q, answer }) => {
    const info = qLabels[q];
    const ctx = context[`q${q}`]?.trim();
    return [
      `─── Otázka ${q}: ${info?.title} [${info?.legalRef}]`,
      `    Odpoveď: ${answer}`,
      ctx ? `    Kontext od používateľa: "${ctx}"` : '    Kontext: (nevyplnený)',
    ].join('\n');
  }).join('\n\n');

  const finalCtx = context['final']?.trim();
  const includesContractReview = assessment.product === 'BUNDLE';

  return `VSTUPY Z DOTAZNÍKA
══════════════════════════════════════════════════

Algoritmické predbežné skóre: ${assessment.preliminaryScore}/30
Predbežné riziko: ${riskMap[assessment.preliminaryRisk || ''] || assessment.preliminaryRisk}
Počet HIGH odpovedí: ${assessment.highAnswerCount} z 10
(HIGH = priame naplnenie zákonného znaku; MEDIUM = čiastočné; LOW = v prospech používateľa)

ODPOVEDE NA DOTAZNÍK:
${answersBlock}

${finalCtx ? `DOPLŇUJÚCE INFORMÁCIE OD POUŽÍVATEĽA:\n"${finalCtx}"` : 'DOPLŇUJÚCE INFORMÁCIE: (nevyplnené)'}

══════════════════════════════════════════════════
ZADANIE: KOMPLETNÁ PERSONALIZOVANÁ ANALÝZA
══════════════════════════════════════════════════

Vytvor kompletný HTML dokument s nasledujúcimi sekciami:

<h2>1. Celkové hodnotenie rizika</h2>
Začni s farebnodym rizikovým odznakom (<span class="risk-high/medium/low">).
Jeden odstavec zhrňujúci situáciu — konkrétny, odkazujúci na ich odpovede.
Uveď: ktoré zákonné znaky §1(2) ZP sú naplnené na základe odpovedí.

<h2>2. Analýza zákonných znakov závislej práce</h2>
Pre každý zákonný znak [ZN-1] až [ZN-4] z §1 ods. 2 ZP:
  - Je tento znak naplnený v situácii používateľa? (ÁNO / ČIASTOČNE / NIE)
  - Prečo — na základe ktorých konkrétnych odpovedí
  - Ak ÁNO: čo presne to znamená a ako to inšpektor vyhodnotí
  - Cituj presné znenie príslušného § (máš ho v systémovom prompte)

Pridaj sekciu o §47 ods. 1 písm. b) — funkčný test:
  Porovnaj každý prvok (pokyny, osobne, určený čas, disciplína) s ich odpovedami.

<h2>3. Faktory v prospech používateľa</h2>
Konkrétne LOW odpovede a pozitívne kontextové informácie.
Vysvetli prečo každý faktor pomáha — na aký zákonný znak sa vzťahuje.

<h2>4. Červené vlajky — dôkazy, ktoré by inšpektor použil</h2>
KRITICKÁ SEKCIA. Zo všetkých odpovedí a kontextových textov extrahuj:
  - Konkrétne vety, frázy alebo situácie, ktoré by inšpektor použil ako dôkaz
  - Prečo je to nebezpečné — na aký § sa vzťahuje
  - Obal v <span class="red-flag">"[citát]"</span>
Ak používateľ nevyplnil kontext — napíš čo by MOHOL povedať pri kontrole,
čo by bolo nebezpečné (typické chyby pre ich rizikovú skupinu).

<h2>5. Konkrétny akčný plán</h2>
Zoradený podľa priority (najvyšší dopad najskôr).
Pre každý bod: čo zmeniť, prečo to pomáha (§ referencia), ako konkrétne to urobiť.

Povinné kategórie:
  A) Zmeny v pracovnom vzťahu (správanie, nie len papier)
  B) Čo začať dokumentovať okamžite
  C) Čo prestať písať v emailoch/Slacku/Jira (konkrétne frázy)
  D) Zmeny v zmluve (konkrétne klauzuly — čo pridať, čo odstrániť/zmeniť)
  E) Diverzifikácia klientov — ak relevantné

<h2>6. Licenčná zmluva a IP stratégia</h2>
Je licenčná zmluva na duševné vlastníctvo relevantná pre ich situáciu?
Ak áno: vysvetli kedy funguje a kedy nie. Aké podmienky musia byť splnené.
Ak nie: povedz prečo nie.
(Toto je relevantné hlavne pre IT/kreatívne profesie)

<h2>7. Odhadované riziko po zmenách</h2>
Ak implementujú všetky odporúčania z bodu 5:
  - Nové odhadované riziko (NIZKE/STREDNE/VYSOKE)
  - Ktoré faktory zostávajú rizikovými aj po zmenách (štrukturálne riziká)
  - Čo nemôžu zmeniť krátkodobo a prečo

<h2>8. Stratégia obrany pri kontrole inšpekcie práce</h2>
PERSONALIZOVANÁ — nie generická. Vychádza z ich konkrétnych odpovedí.

A) DOKUMENTY NA PRÍPRAVU (pred prípadnou kontrolou):
   Konkrétny zoznam na základe ich slabých miest.
   Napr.: ak majú jedno miesto výkonu → "zmluva o coworkingu, faktúra za prenájom..."

B) TYPICKÉ OTÁZKY INŠPEKTORA + ODPORÚČANÉ ODPOVEDE:
   Minimálne 8 otázok s bezpečnými odpoveďami pre ich konkrétnu situáciu.
   Tabuľka: | Otázka inšpektora | Odporúčaná odpoveď | Čo NEPOVEDAŤ |

C) FRÁZY, KTORÉ PRESTAŤ POUŽÍVAŤ:
   Na základe ich odpovedí a kontextu — konkrétne frázy, ktoré by boli problematické.

D) VAŠE PRÁVA POČAS KONTROLY:
   - Právo na prítomnosť advokáta
   - Právo neodpovedať okamžite — môžete požiadať o čas
   - Záznamy si prečítajte pred podpisom; môžete odmietnuť s písomnou námietkou
   - Protokol z kontroly má právo odobrať aj kontrolovaný

E) PO KONTROLE:
   - Ak vydajú nález: lehota na odvolanie (15 dní)
   - Odvolanie k nadriadenému orgánu (NIP)
   - Pri prvom pochybení: možnosť napomenutia namiesto pokuty

<h2>9. Kedy je nevyhnutný advokát</h2>
Buď priamy a čestný. Neopakuj "konzultujte advokáta" pri každej veci.
Pre ich konkrétnu situáciu — je advokát nutný TERAZ, čoskoro, alebo nie?
Ak HIGH riziko → povedz: "Pred ďalšou faktúrou si vyhľadajte advokáta."

<h2>10. Prehľad citovaných zákonných ustanovení</h2>
Zoznam všetkých §§ citovaných v analýze s krátkym opisom.
Formát: § číslo | Zákon | Text (skrátený) | Relevancia pre ich prípad

${includesContractReview ? `
<hr>
<h2>KONTROLA ZMLUVY</h2>
<p>Zakúpili ste kontrolu zmluvy. Keďže zmluva ešte nebola nahraná, pripravujeme
analýzu na základe vašich odpovedí o tom, ako váš zmluvný vzťah funguje.
Po nahraní zmluvy vykonáme kontrolu konkrétneho textu.</p>

Na základe vašich odpovedí by vaša zmluva mala obsahovať / neobsahovať:

A) POVINNÉ KLAUZULY pre bezpečnú zmluvu:
   Konkrétne klauzuly ktoré by mali byť prítomné na základe ich situácie.

B) NEBEZPEČNÉ KLAUZULY — čo odstrániť alebo zmeniť:
   Konkrétne typy klauzúl, ktoré by boli red flags pre inšpektora.

C) ODPORÚČANÁ ŠTRUKTÚRA ZMLUVY pre ich typ vzťahu.
` : ''}`;
}

// ─── Main generation function ──────────────────────────────────────────────────
export async function generateReport(assessmentId: string, product: string): Promise<void> {
  const startTime = Date.now();
  console.log(`[report] generateReport START | assessmentId: ${assessmentId} | product: ${product}`);

  const assessment = await prisma.assessment.findUnique({
    where: { id: assessmentId },
  });

  if (!assessment) {
    console.error(`[report] ABORT: assessment not found: ${assessmentId}`);
    throw new Error(`Assessment not found: ${assessmentId}`);
  }
  if (!assessment.step1Answers) {
    console.error(`[report] ABORT: no answers for: ${assessmentId}`);
    throw new Error(`No answers for: ${assessmentId}`);
  }

  console.log(`[report] building prompt...`);
  const userPrompt = buildPrompt({
    step1Answers: assessment.step1Answers,
    contextTexts: assessment.contextTexts,
    preliminaryRisk: assessment.preliminaryRisk,
    preliminaryScore: assessment.preliminaryScore,
    highAnswerCount: assessment.highAnswerCount,
    product,
  });

  console.log(`[report] calling Anthropic API (claude-opus-4-5, max_tokens=8000)...`);
  if (!process.env.ANTHROPIC_API_KEY) {
    console.error('[report] ABORT: ANTHROPIC_API_KEY is not set!');
    throw new Error('ANTHROPIC_API_KEY not set');
  }

  const message = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 8000,
    system: SYSTEM_PROMPT,
    messages: [{ role: 'user', content: userPrompt }],
  });

  const reportHtml = message.content[0].type === 'text' ? message.content[0].text : '';
  const generationMs = Date.now() - startTime;
  console.log(`[report] Anthropic responded | tokens: ${message.usage.input_tokens}in / ${message.usage.output_tokens}out | ${generationMs}ms`);

  await prisma.assessment.update({
    where: { id: assessmentId },
    data: {
      reportContent: reportHtml,
      reportGeneratedAt: new Date(),
    },
  });
  console.log(`[report] saved to DB ✓`);

  await trackEvent(assessmentId, 'report_generated', {
    generationMs,
    product,
    model: 'claude-opus-4-5',
    inputTokens: message.usage.input_tokens,
    outputTokens: message.usage.output_tokens,
  });

  console.log(`[report] DONE ✓ | ${assessmentId} | ${generationMs}ms | ${message.usage.output_tokens} output tokens`);
}
