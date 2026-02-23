import type { AnswerLevel } from '@/stores/assessment';

export interface QuestionOption {
  value: AnswerLevel;
  label: string;
}

export interface Question {
  q: number;
  title: string;
  subtitle?: string;
  options: QuestionOption[];
  // Step 3: sub-question prompts shown per choice
  contextPrompts: Record<AnswerLevel, string[]>;
}

export const QUESTIONS: Question[] = [
  {
    q: 1,
    title: 'Pre koľkých klientov pracujete?',
    subtitle: 'Myslí sa aktívnych — tých, ktorým ste fakturovali v posledných 12 mesiacoch.',
    options: [
      { value: 'HIGH',   label: 'Iba jedného — výlučne pre neho pracujem' },
      { value: 'MEDIUM', label: 'Dvoch alebo troch klientov' },
      { value: 'LOW',    label: 'Viac ako troch klientov' },
    ],
    contextPrompts: {
      HIGH: [
        'Ako dlho trvá táto výlučná spolupráca? (v mesiacoch alebo rokoch)',
        'Bránilo vám niečo pracovať pre iných — zmluva, kapacita, alebo niečo iné?',
        'Hľadáte aktívne ďalších klientov? Ak áno, prečo sa to zatiaľ nepodarilo?',
      ],
      MEDIUM: [
        'Ako je rozdelený váš čas medzi klientov percentuálne? (napr. 80 % / 20 %)',
        'Fakturujete každému klientovi aspoň raz za štvrťrok?',
        'Sú to dlhodobé zmluvy alebo projektové spolupráce?',
      ],
      LOW: [
        'Je jeden klient výrazne dominantný čo do objemu práce?',
        'Máte záznamy (faktúry) preukazujúce aktívnu spoluprácu s každým?',
      ],
    },
  },
  {
    q: 2,
    title: 'Kto určuje váš pracovný čas?',
    options: [
      { value: 'HIGH',   label: 'Klient určuje presné hodiny kedy musím byť dostupný' },
      { value: 'MEDIUM', label: 'Dohodnuté rámcové hodiny s určitou flexibilitou' },
      { value: 'LOW',    label: 'Sám si určujem kedy a kde pracujem' },
    ],
    contextPrompts: {
      HIGH: [
        'Je povinnosť byť dostupný v týchto hodinách napísaná v zmluve, alebo len v emailoch?',
        'Eviduje klient vašu dochádzku alebo prítomnosť (napr. príchod/odchod)?',
        'Čo sa stane ak pracujete mimo určených hodín alebo nie ste dostupný?',
      ],
      MEDIUM: [
        'Sú tieto rámcové hodiny v zmluve alebo len neformálna ústna dohoda?',
        'Môžete v praxi pracovať v noci alebo cez víkend bez schválenia?',
        'Musíte oznamovať klientovi keď ste nedostupný?',
      ],
      LOW: [
        'Je vaša pracovná nezávislosť výslovne v zmluve? (napr. "dodávateľ nie je viazaný pracovným rozvrhom")',
        'Pracujete v skutočnosti v rôznych hodinách, alebo fakticky stále 9–17?',
      ],
    },
  },
  {
    q: 3,
    title: 'Kde vykonávate väčšinu práce?',
    options: [
      { value: 'HIGH',   label: 'Takmer výlučne v priestoroch klienta' },
      { value: 'MEDIUM', label: 'Kombinácia — čiastočne u klienta, čiastočne vlastné priestory' },
      { value: 'LOW',    label: 'Výlučne z vlastných priestorov (doma, coworking)' },
    ],
    contextPrompts: {
      HIGH: [
        'Máte u klienta pridelené stále pracovisko — vlastný stôl alebo kanceláriu?',
        'Používate rovnaké vstupné karty alebo prístupy ako kmenoví zamestnanci?',
        'Je fyzická prítomnosť podmienkou v zmluve alebo v internej politike klienta?',
      ],
      MEDIUM: [
        'Koľko percent pracovného času ste fyzicky u klienta?',
        'Požaduje klient prítomnosť v konkrétne dni, alebo je to vaša voľba?',
        'Ak pracujete z domu — platíte si vlastné priestory (coworking, kancelária)?',
      ],
      LOW: [
        'Platíte za coworking alebo kancelárske náklady sami — je to v účtovníctve?',
        'Je miesto výkonu práce formálne v zmluve? (napr. "práca na diaľku")',
      ],
    },
  },
  {
    q: 4,
    title: 'Čie zariadenia a nástroje používate?',
    subtitle: 'Laptop, monitory, softvérové licencie, firemný telefón...',
    options: [
      { value: 'HIGH',   label: 'Výlučne zariadenia a nástroje klienta' },
      { value: 'MEDIUM', label: 'Kombinácia vlastných a klientových' },
      { value: 'LOW',    label: 'Výlučne vlastné zariadenia a licencie' },
    ],
    contextPrompts: {
      HIGH: [
        'Kto je vlastníkom zariadení — sú evidované ako aktíva firmy klienta?',
        'Softvérové licencie (GitHub, Jira, Adobe...) — zakúpené na klienta alebo na vás?',
        'Môžete si vziať tieto zariadenia domov alebo sú len na pracovisku?',
      ],
      MEDIUM: [
        'Ktoré zariadenia alebo nástroje sú od klienta a ktoré vaše?',
        'Odpisujete vlastné zariadenia vo svojom podnikateľskom účtovníctve?',
      ],
      LOW: [
        'Máte nákupné doklady alebo odpisujete zariadenia v účtovníctve?',
        'Sú všetky softvérové licencie zakúpené na vaše meno alebo firmu?',
      ],
    },
  },
  {
    q: 5,
    title: 'Kto riadi spôsob výkonu vašej práce?',
    subtitle: 'Hovoríme o tom, KTO určuje postup — nie čo má byť výsledkom.',
    options: [
      { value: 'HIGH',   label: 'Klient určuje postup krok za krokom (detailné pokyny)' },
      { value: 'MEDIUM', label: 'Klient určuje rámec, ja rozhodujem o postupe' },
      { value: 'LOW',    label: 'Klient definuje iba výsledok, postup je úplne na mne' },
    ],
    contextPrompts: {
      HIGH: [
        'Máte priameho nadriadeného (line managera) u klienta, ktorý zadáva úlohy?',
        'Sú pokyny zadávané cez Jira, Asana alebo iný interný systém klienta?',
        'Môžete odporovať technickému rozhodnutiu klienta na základe vlastného názoru?',
      ],
      MEDIUM: [
        'Ako je to definované v zmluve — dostávate "zadanie" alebo "pracovné pokyny"?',
        'Môžete si sami zvoliť nástroje alebo technológie na riešenie úlohy?',
      ],
      LOW: [
        'Je to explicitne v zmluve? (napr. "zmluva o dielo", "dodávateľ je zodpovedný za výsledok")',
        'Existujú akceptačné protokoly dokumentujúce odovzdaný výsledok?',
      ],
    },
  },
  {
    q: 6,
    title: 'Ste integrovaný do organizačnej štruktúry klienta?',
    options: [
      { value: 'HIGH',   label: 'Áno — som v org. schéme, mám pozíciu a nadriadeného' },
      { value: 'MEDIUM', label: 'Čiastočne — neformálna integrácia (interné chaty, porady)' },
      { value: 'LOW',    label: 'Nie — som vedený ako externý dodávateľ' },
    ],
    contextPrompts: {
      HIGH: [
        'Máte @klient.sk emailovú adresu? Ak áno, aká pozícia je zobrazená?',
        'Ste v LinkedIn, Slacku alebo internom direktóri klienta s jeho pracovnou pozíciou?',
        'Ste pozývaný na interné eventy pre zamestnancov (team building, firemné akcie)?',
      ],
      MEDIUM: [
        'Máte prístup k intranetu, HR systému alebo interným dokumentom klienta?',
        'Ako vás klient definuje v internej komunikácii — "kolega" alebo "dodávateľ"?',
      ],
      LOW: [
        'Je váš status "externý dodávateľ" viditeľný aj voči zamestnancom klienta?',
        'Ako vás klient predstavuje novým kolegom alebo externým partnerom?',
      ],
    },
  },
  {
    q: 7,
    title: 'Môžete odmietnuť konkrétnu úlohu alebo zadanie?',
    options: [
      { value: 'HIGH',   label: 'Nie — každú úlohu musím splniť' },
      { value: 'MEDIUM', label: 'Teoreticky áno, v praxi je to problematické' },
      { value: 'LOW',    label: 'Áno — odmietnutie je bežné a prijateľné' },
    ],
    contextPrompts: {
      HIGH: [
        'Je povinnosť splniť každé zadanie explicitne v zmluve?',
        'Existujú zmluvné penále alebo sankcie za odmietnutie úlohy?',
        'Môžete niekoho iného poslať namiesto seba (subdodávateľ) bez súhlasu klienta?',
      ],
      MEDIUM: [
        'Čo konkrétne by sa stalo ak by ste odmietli — hrozí ukončenie zmluvy?',
        'Stalo sa, že ste niečo odmietli? Ako to prebehlo?',
      ],
      LOW: [
        'Je právo odmietnuť zadanie výslovne v zmluve?',
        'Môžete sa dať zastúpiť inou osobou alebo subdodávateľom bez súhlasu klienta?',
      ],
    },
  },
  {
    q: 8,
    title: 'Ako je štruktúrovaná vaša odmena?',
    options: [
      { value: 'HIGH',   label: 'Pevná mesačná suma — rovnaká každý mesiac' },
      { value: 'MEDIUM', label: 'Mesačne, ale podľa skutočne odpracovaného alebo dodaného' },
      { value: 'LOW',    label: 'Projektovo alebo nepravidelne — po dokončení diela' },
    ],
    contextPrompts: {
      HIGH: [
        'Je táto pevná mesačná suma definovaná v zmluve ako odmena?',
        'Dostávate rovnakú sumu bez ohľadu na objem skutočne dodanej práce?',
        'Je výplatný cyklus rovnaký každý mesiac (napr. vždy 5. v mesiaci)?',
      ],
      MEDIUM: [
        'Existuje dokumentácia čo bolo konkrétne dodané za každú faktúru?',
        'Líšia sa vaše faktúry mesiac od mesiaca vo výške alebo len minimálne?',
      ],
      LOW: [
        'Viete preukázať projektovú štruktúru — zmluvy, deliverables, odovzdávacie záznamy?',
        'Fakturujete po odovzdaní konkrétneho výstupu, nie pravidelne každý mesiac?',
      ],
    },
  },
  {
    q: 9,
    title: 'Ako dlho trvá spolupráca a je exkluzívna?',
    options: [
      { value: 'HIGH',   label: '2 roky a viac, pracujem výlučne pre tohto klienta' },
      { value: 'MEDIUM', label: '1–2 roky, prevažne jeden klient' },
      { value: 'LOW',    label: 'Menej ako rok alebo viacero aktívnych klientov' },
    ],
    contextPrompts: {
      HIGH: [
        'Je exkluzivita formálna (zmluva zakazujúca iných klientov) alebo faktická (kapacita)?',
        'Boli ste niekedy zamestnancom tohto klienta pred začiatkom freelance spolupráce?',
        'Čo by sa stalo keby ste oznámili klientovi, že začínate pracovať aj pre iného?',
      ],
      MEDIUM: [
        'Zmenila sa situácia počas tohto obdobia — pribudli iní klienti?',
        'Existujú faktúry pre iných klientov z tohto obdobia, hoci malé?',
      ],
      LOW: [
        'Ak je to kratšia spolupráca — je naplánovaná ako dlhodobá alebo projektová?',
        'Máte aktívne ďalšie zmluvy alebo rokovania s inými klientmi?',
      ],
    },
  },
  {
    q: 10,
    title: 'Nesie vaše podnikanie reálne riziko a náklady?',
    subtitle: 'Myslí sa: vlastné investície, možnosť nezaplatenia, obchodné poistenie...',
    options: [
      { value: 'HIGH',   label: 'Žiadne vlastné náklady ani podnikateľské riziko' },
      { value: 'MEDIUM', label: 'Minimálne — zopár drobných nákladov' },
      { value: 'LOW',    label: 'Áno — vlastné vybavenie, náklady, riziko nezaplatenia' },
    ],
    contextPrompts: {
      HIGH: [
        'Hradí klient všetky vaše pracovné náklady priamo alebo ich zahŕňa do odmeny?',
        'Stalo sa, že klient nezaplatil alebo meškalo s platbou?',
        'Máte vo svojom účtovníctve firemné náklady (čo si odpisujete)?',
      ],
      MEDIUM: [
        'Aké konkrétne náklady máte? (napr. laptop, mobil, internet)',
        'Sú tieto náklady formálne v účtovníctve alebo len súkromné výdavky?',
      ],
      LOW: [
        'Aká je ročná výška vašich podnikateľských nákladov?',
        'Máte uzatvorené profesionálne poistenie zodpovednosti za škodu?',
      ],
    },
  },
];
