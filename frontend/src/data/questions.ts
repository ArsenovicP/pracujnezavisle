import type { AnswerLevel } from '@/stores/assessment';

export interface QuestionOption {
  value: AnswerLevel;
  label: string;
}

export interface Question {
  q: number;
  title: string;
  subtitle: string;
  legalNote: string; // shown in Step 3 to explain WHY this matters
  options: QuestionOption[];
  contextPrompts: Record<AnswerLevel, string[]>;
}

/**
 * All questions grounded in Zákonník práce (311/2001 Z.z., ver. 01.01.2026)
 *
 * §1(2)  = zákonná definícia závislej práce (5 znakov)
 * §9(3)  = definícia nadriadenosti — "určovať, ukladať, organizovať, riadiť, kontrolovať, záväzné pokyny"
 * §47(1)(b) = funkčný test závislej práce — "pokyny, osobne, určený pracovný čas, pracovná disciplína"
 * §43(1) = povinné náležitosti pracovnej zmluvy — druh práce, miesto, nástup, mzda
 * §13(6) = zamestnávateľ nesmie zakázať inú zárobkovú činnosť — exkluzivita = red flag
 */
export const QUESTIONS: Question[] = [
  {
    q: 1,
    title: 'Kto riadi a kontroluje vašu každodennú prácu?',
    subtitle: 'Myslíme: kto vám hovorí čo a ako robiť, zadáva úlohy a kontroluje výsledky.',
    legalNote: '§1 ods. 2 ZP: závislá práca = vzťah nadriadenosti a podriadenosti. §9 ods. 3 ZP: nadriadený "určuje, ukladá úlohy, organizuje, riadi, kontroluje a dáva záväzné pokyny."',
    options: [
      {
        value: 'HIGH',
        label: 'Mám priameho nadriadeného u klienta — zadáva mi úlohy, kontroluje prácu, dáva záväzné pokyny',
      },
      {
        value: 'MEDIUM',
        label: 'Klient mi zadáva úlohy, ale detailný spôsob ich splnenia je na mne',
      },
      {
        value: 'LOW',
        label: 'Klient definuje iba výsledok (deliverable) — postup a spôsob práce sú výlučne moje rozhodnutie',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Kto konkrétne je váš nadriadený u klienta — meno, pozícia?',
        'Ako sú zadávané úlohy — ústne na poradách, emailom, cez Jira/Asana, alebo inak?',
        'Reportujete mu pravidelne o postupe práce? Ako často a akou formou?',
      ],
      MEDIUM: [
        'Existuje písomná dohoda (zmluva) o tom, čo rozhoduje klient a čo rozhodujete vy?',
        'Ak máte iný odborný názor na riešenie — môžete sa presadiť a urobiť to po svojom?',
      ],
      LOW: [
        'Ako preukazujete, že dodávate výsledok nie čas? (napr. zmluva o dielo, akceptačné protokoly)',
        'Ak nedodáte výsledok v dohodnutej kvalite, čo nasleduje — penále na základe zmluvy?',
      ],
    },
  },

  {
    q: 2,
    title: 'Hovorí vám klient ako konkrétne máte pracovať?',
    subtitle: 'Pokyny o postupe, metódach, technológiách — nie len "čo" ale "ako".',
    legalNote: '§1 ods. 2 ZP: závislá práca = práca "podľa pokynov zamestnávateľa." §47 ods. 1 písm. b) ZP: zamestnanec "podľa pokynov zamestnávateľa vykonáva práce." Rozdiel: zamestnanec dostáva pokyny o POSTUPE; dodávateľ dostáva len zadanie VÝSLEDKU.',
    options: [
      {
        value: 'HIGH',
        label: 'Áno — klient určuje postupy, metódy, technológie a schvaľuje každý krok môjho postupu',
      },
      {
        value: 'MEDIUM',
        label: 'Čiastočne — klient určuje rámec (technológie, štandardy), ale detaily postupu si volím sám',
      },
      {
        value: 'LOW',
        label: 'Nie — klient zadáva výsledok, všetky metódy, nástroje a postupy volím výlučne sám',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Existujú záznamy o pokynoch? (Jira tickety, emaily, Slack správy, procesné dokumenty klienta)',
        'Môžete odporovať technickému rozhodnutiu klienta na základe svojho odborného názoru bez sankcií?',
        'Kto schvaľuje váš postup pred pokračovaním na ďalšiu fázu?',
      ],
      MEDIUM: [
        'Uveďte konkrétny príklad: čo klient určuje a čo rozhodujete vy sami?',
        'Môžete zvoliť inú technológiu alebo metódu ako klient preferuje, ak je to lepšie riešenie?',
      ],
      LOW: [
        'Je toto autonómia zakotvená v zmluve? (napr. "dodávateľ je zodpovedný za výber metód")',
        'Aký typ zmluvy máte — zmluva o dielo (§631+ OZ), mandátna zmluva (§566+ ObZ), alebo iné?',
      ],
    },
  },

  {
    q: 3,
    title: 'Kto určuje kedy a koľko hodín pracujete?',
    subtitle: 'Pracovný čas, dostupnosť, povinné hodiny na pracovisku alebo online.',
    legalNote: '§47 ods. 1 písm. b) ZP: zamestnanec pracuje "v určenom pracovnom čase" — toto je priamy zákonný znak závislej práce. Ak klient určuje váš pracovný čas, napĺňa sa tento zákonný znak.',
    options: [
      {
        value: 'HIGH',
        label: 'Klient — mám presne určené hodiny alebo dni kedy musím byť k dispozícii (napr. 9:00–17:00)',
      },
      {
        value: 'MEDIUM',
        label: 'Kombinovane — dohodnuté "core hours" alebo rámcové hodiny, ale s určitou flexibilitou',
      },
      {
        value: 'LOW',
        label: 'Ja sám — pracujem kedy chcem, klient zadáva len deadliny, nie hodiny',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Je to formálne v zmluve alebo len faktická prax/ustálený zvyk?',
        'Eviduje klient vašu dochádzku alebo online prítomnosť? (access card, timesheet, standup meetings)',
        'Čo sa stane ak nie ste dostupný v určených hodinách — aké to má dôsledky?',
      ],
      MEDIUM: [
        'Aká je flexibilita v praxi? Môžete bez problémov pracovať v noci alebo cez víkend?',
        'Musíte oznamovať klientovi keď ste nedostupný (dovolenka, voľno)?',
      ],
      LOW: [
        'Je vaša pracovná nezávislosť výslovne v zmluve? (napr. "dodávateľ nie je viazaný pracovným rozvrhom")',
        'Pracujete fakticky v rôznych hodinách, alebo sa váš rozvrh nepohybuje mimo 9–17 pracovných dní?',
      ],
    },
  },

  {
    q: 4,
    title: 'Musíte prácu vykonávať osobne, alebo môžete niekoho poslať miesto seba?',
    subtitle: 'Môžete bez súhlasu klienta využiť subdodávateľa alebo kolegu?',
    legalNote: '§1 ods. 2 ZP: závislá práca = práca vykonávaná "osobne zamestnancom." §47 ods. 1 písm. b) ZP: "vykonávať práce osobne." V obchodnom vzťahu môžete slobodne delegovať alebo subdodávať bez súhlasu klienta.',
    options: [
      {
        value: 'HIGH',
        label: 'Musím pracovať osobne — nemôžem poslať niekoho iného, klient to nepripúšťa',
      },
      {
        value: 'MEDIUM',
        label: 'Môžem využiť subdodávateľa, ale klient musí každú osobu vopred schváliť',
      },
      {
        value: 'LOW',
        label: 'Áno — môžem slobodne poslať kolegu alebo subdodávateľa bez schválenia klientom',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Je povinnosť osobného plnenia v zmluve, alebo len faktická prax?',
        'Skúste si predstaviť: čo by sa stalo, ak by ste dnes poslali kolegu namiesto seba?',
        'Ste v zmluve identifikovaný menovite ako jediná osoba vykonávajúca prácu?',
      ],
      MEDIUM: [
        'Aký je schvaľovací proces? Kto schvaľuje a ako dlho to trvá?',
        'Stalo sa, že ste subdodávateľa reálne použili? Ako to prebehlo?',
      ],
      LOW: [
        'Je právo slobodnej substitúcie/subdodávky výslovne v zmluve?',
        'Máte reálnych subdodávateľov alebo kolegov, ktorých využívate? Máte na to vlastné zmluvy?',
      ],
    },
  },

  {
    q: 5,
    title: 'Môžete súčasne pracovať pre iných klientov alebo konkurenciu?',
    subtitle: 'Faktická alebo zmluvná exkluzivita, konkurenčná doložka.',
    legalNote: '§13 ods. 6 ZP: "Zamestnávateľ nesmie zamestnancovi zakázať výkon inej zárobkovej činnosti mimo zamestnávateľom určeného pracovného času." Ak váš klient toto robí — chová sa ako zamestnávateľ. Exkluzivita je jeden z najsilnejších ukazovateľov závislej práce.',
    options: [
      {
        value: 'HIGH',
        label: 'Nie — pracujem výlučne pre jedného klienta (fakticky alebo na základe zmluvnej doložky)',
      },
      {
        value: 'MEDIUM',
        label: 'Prevažne áno — 70–90% príjmu je od jedného klienta, príležitostne iní',
      },
      {
        value: 'LOW',
        label: 'Áno — aktívne pracujem pre 3 a viac klientov, príjem je diverzifikovaný',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Je exkluzivita v zmluve (konkurenčná doložka, zákaz práce pre tretie strany)?',
        'Ak nie — prečo fakticky nepracujete pre iných? (kapacita, trh, alebo podmienka klienta?)',
        'Čo by sa stalo, ak by ste oznámili klientovi, že začínate pracovať aj pre jeho konkurenta?',
      ],
      MEDIUM: [
        'Ako je rozdelený váš príjem percentuálne? Aktívne hľadáte ďalších klientov?',
        'Stalo sa, že klient nejakým spôsobom reagoval na vašu prácu pre iného klienta?',
      ],
      LOW: [
        'Máte faktúry dokumentujúce aktívnu spoluprácu so všetkými klientmi za posledných 12 mesiacov?',
        'Sú to dlhodobé projekty alebo jednorazové zákazky?',
      ],
    },
  },

  {
    q: 6,
    title: 'Kde fyzicky vykonávate väčšinu práce?',
    subtitle: 'Priestory klienta vs. vlastné miesto (doma, coworking, vlastná kancelária).',
    legalNote: '§43 ods. 1 písm. b) ZP: povinná náležitosť pracovnej zmluvy je "miesto výkonu práce" — pretože zamestnávateľ určuje kde zamestnanec pracuje. Ak klient určuje vaše miesto výkonu, napĺňa sa táto charakteristika pracovného pomeru.',
    options: [
      {
        value: 'HIGH',
        label: 'Takmer výlučne v priestoroch klienta — mám tam pridelené stále pracovisko',
      },
      {
        value: 'MEDIUM',
        label: 'Kombinácia — čiastočne u klienta, čiastočne z vlastných priestorov',
      },
      {
        value: 'LOW',
        label: 'Výlučne z vlastných priestorov — doma, coworking alebo vlastná kancelária',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Máte u klienta pridelený vlastný stôl alebo kanceláriu?',
        'Používate rovnaké vstupné karty, prístupy alebo parkovanie ako kmenoví zamestnanci?',
        'Je fyzická prítomnosť podmienkou v zmluve alebo v internej politike klienta?',
      ],
      MEDIUM: [
        'Koľko percent pracovného času ste fyzicky u klienta? Je to dobrovoľné alebo požadované?',
        'Platíte si vlastné priestory (coworking, kancelária) — je to evidované v účtovníctve?',
      ],
      LOW: [
        'Máte zmluvu na coworking alebo vlastnú kanceláriu evidovanú v účtovníctve?',
        'Je miesto výkonu práce výslovne v zmluve s klientom? (napr. "práca na diaľku")',
      ],
    },
  },

  {
    q: 7,
    title: 'Čie zariadenia, softvér a nástroje pri práci používate?',
    subtitle: 'Laptop, monitory, licencie (GitHub, Jira, Adobe, IDE...), telefón, auto.',
    legalNote: 'Poskytovanie pracovných prostriedkov klientom nie je priamy zákonný znak §1(2) ZP, ale je to kľúčový praktický indikátor, ktorý inšpektori používajú ako dôkaz nadriadenosti (M1) a ekonomickej závislosti (M3). Súdy ho konzistentne uznávajú ako relevantný faktor.',
    options: [
      {
        value: 'HIGH',
        label: 'Výlučne zariadenia a softvérové licencie klienta — nemám vlastné pracovné vybavenie',
      },
      {
        value: 'MEDIUM',
        label: 'Kombinácia — niektoré zariadenia sú moje, iné (napr. licencie, firemný systém) od klienta',
      },
      {
        value: 'LOW',
        label: 'Výlučne vlastné zariadenia, vlastné softvérové licencie — klient mi nič neposkytuje',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Kto je vlastníkom zariadení — sú to aktíva firmy klienta?',
        'Môžete si tieto zariadenia vziať domov alebo sú prístupné len na pracovisku klienta?',
        'Softvérové licencie (GitHub, Jira, Adobe...) — sú zakúpené na klienta alebo na vás?',
      ],
      MEDIUM: [
        'Ktoré zariadenia sú vaše a ktoré od klienta — uveďte konkrétne?',
        'Odpisujete vlastné zariadenia vo svojom podnikateľskom účtovníctve?',
      ],
      LOW: [
        'Máte nákupné doklady alebo odpisujete zariadenia v účtovníctve?',
        'Aká je celková hodnota vášho podnikateľského vybavenia?',
      ],
    },
  },

  {
    q: 8,
    title: 'Môžete odmietnuť konkrétnu úlohu alebo zadanie?',
    subtitle: 'Prakticky — čo sa stane, ak poviete "túto úlohu neurobím"?',
    legalNote: '§47 ods. 1 písm. b) ZP: zamestnanec "dodržiava pracovnú disciplínu" — vrátane plnenia každého zákonného pokunu. §47 ods. 3 ZP: zamestnanec môže odmietnuť iba prácu, ktorá je v rozpore so zákonom alebo ohrozuje zdravie. V obchodnom vzťahu môžete odmietnuť akékoľvek zadanie z akéhokoľvek obchodného dôvodu.',
    options: [
      {
        value: 'HIGH',
        label: 'Nie — každú úlohu musím splniť; zmluva obsahuje sankcie za nesplnenie zadaní',
      },
      {
        value: 'MEDIUM',
        label: 'Teoreticky áno, ale v praxi by odmietnutie znamenalo vážne problémy (ukončenie zmluvy)',
      },
      {
        value: 'LOW',
        label: 'Áno — rozsah prác sa vždy dohaduje; odmietnutie zadania je bežné a akceptované',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Aké konkrétne sankcie obsahuje zmluva za nesplnenie zadania?',
        'Sú úlohy zadávané jednostranne klientom bez vášho súhlasu s rozsahom?',
        'Môžete v zmluve nájsť klauzulu o rozsahu prác a ako sa zmeny rozsahu dohadujú?',
      ],
      MEDIUM: [
        'Stalo sa, že ste odmietli zadanie? Čo sa stalo a ako to prebehlo?',
        'Ak by ste odmietli — hrozilo by ukončenie zmluvy bez výpovednej doby alebo penále?',
      ],
      LOW: [
        'Je právo odmietnuť zadanie explicitne v zmluve?',
        'Uveďte príklad — aké zadanie ste odmietli alebo prerokúvali a ako to prebehlo?',
      ],
    },
  },

  {
    q: 9,
    title: 'Ako je štruktúrovaná vaša odmena?',
    subtitle: 'Pravidelnosť, výška, väzba na konkrétne dodané výstupy.',
    legalNote: '§43 ods. 1 písm. d) ZP: povinná náležitosť pracovnej zmluvy sú "mzdové podmienky." Pravidelná fixná platba bez väzby na konkrétny dodaný výsledok = mzdový vzor = silný indikátor pracovného pomeru. Skutočný dodávateľ fakturuje za konkrétne dielo alebo výkon.',
    options: [
      {
        value: 'HIGH',
        label: 'Pevná mesačná suma — rovnaká každý mesiac bez ohľadu na skutočný objem dodanej práce',
      },
      {
        value: 'MEDIUM',
        label: 'Mesačné faktúry, ale výška závisí od skutočne odpracovaného alebo dodaného objemu',
      },
      {
        value: 'LOW',
        label: 'Projektovo alebo nepravidelne — fakturujem vždy po dodaní konkrétneho výstupu/diela',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Je táto mesačná suma definovaná v zmluve ako fixná odmena?',
        'Existuje dokumentácia čo konkrétne bolo dodané za každú mesačnú faktúru?',
        'Dostávate sumu v rovnaký deň každý mesiac (napr. vždy 5. alebo k poslednému)?',
      ],
      MEDIUM: [
        'Existujú záznamy (timesheety, deliverables, akceptačné protokoly) čo bolo dodané za každú faktúru?',
        'Líšia sa vaše faktúry mesiac od mesiaca vo výške, alebo sú prakticky identické?',
      ],
      LOW: [
        'Máte k fakturám odovzdávacie záznamy alebo akceptačné protokoly preukazujúce konkrétne dielo?',
        'Aký typ zmluvy podkladá každú faktúru — zmluva o dielo, objednávka, iné?',
      ],
    },
  },

  {
    q: 10,
    title: 'Nesie vaše podnikanie reálne ekonomické riziko?',
    subtitle: 'Vlastné investície, možnosť straty, podnikateľské poistenie.',
    legalNote: '§1 ods. 2 ZP: závislá práca = práca "pre zamestnávateľa" — ekonomický prospech z práce plynie zamestnávateľovi, nie zamestnancovi. Skutočný podnikateľ investuje vlastné zdroje, nesie riziko nesplnenia záväzkov voči klientom, môže prísť o peniaze. Ak ste len "predávač vlastného času" bez vlastného podnikateľského rizika — ekonomicky fungujete ako zamestnanec.',
    options: [
      {
        value: 'HIGH',
        label: 'Žiadne — nemám vlastné podnikateľské náklady, poistenie ani reálne riziko',
      },
      {
        value: 'MEDIUM',
        label: 'Minimálne — zopár drobných výdavkov (telefón, internet), ale reálne podnikateľské riziko nenesiem',
      },
      {
        value: 'LOW',
        label: 'Áno — mám vlastné investície, podnikateľské poistenie a reálne nesiem riziko nesplnenia',
      },
    ],
    contextPrompts: {
      HIGH: [
        'Čo konkrétne odpisujete vo svojom účtovníctve ako podnikateľské náklady?',
        'Máte uzatvorené podnikateľské poistenie zodpovednosti za škodu?',
        'Stalo sa niekedy, že klient nezaplatil alebo oneskoril platbu? Ako ste to riešili?',
      ],
      MEDIUM: [
        'Aká je celková ročná výška vašich podnikateľských nákladov (bez osobných výdavkov)?',
        'Máte podnikateľské poistenie? Ak nie — prečo?',
      ],
      LOW: [
        'Aká je celková hodnota vašich podnikateľských aktív a investícií?',
        'Máte doklady (faktúry, odpisy, poistné zmluvy) preukazujúce podnikateľskú substanciu?',
      ],
    },
  },
];
