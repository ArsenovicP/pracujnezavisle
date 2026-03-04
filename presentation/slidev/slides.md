---
theme: default
title: 'AI-Assisted Development: Od nápadu k produktu'
info: |
  Praktická session o tom, ako využiť AI agentov na reálny vývoj softvéru.
highlighter: shiki
drawings:
  persist: false
transition: slide-left
mdc: true
---

# AI-Assisted Development
## Od nápadu k produktu

Petar • 2026

<!--
PRESENTER NOTES:

"Vitajte všetci, kto ma nepoznate moje meno je Petar . 
Dnes vám ukážem, ako reálne pracujem s AI pri vývoji softvéru. 

"Nemusíte byť AI experti. Ak viete premýšľať o probléme a povedať čo chcete, viete pracovať s AI agentom. AI robí písanie kódu — vy robíte premýšľanie."

Dôležité: nastav tón — buď úprimný, casual. Nepredávaš AI, ukazuješ ako ho používaš.
-->

---

# 🤖 Spúšťame agenta
**Bude budovať aplikáciu počas celej prezentácie**

```
Read CLAUDE.md and all files in docs/. Build the full application
following the build order defined in CLAUDE.md. Use the two-file env
strategy (.env + .env.local). Run migrations after creating the schema.
Start with backend, then frontend.
```

*533-riadkový CLAUDE.md + 10 dokumentov (2 800+ riadkov) → jeden prompt*

*Na konci prezentácie uvidíme, čo postavil* 👀

<!--
- AKCIA: Otvor terminál, spusti agenta naživo, nechaj bežať na vedľajšom monitore
- "Nechám ho bežať celú prezentáciu, na konci sa pozrieme čo vytvoril"
- "Tie dokumenty sú výsledkom procesu, ktorý vám teraz ukážem"
- Hit enter → pokračuj ďalej (vytvára napätie)
-->

---

# Čo dostal agent k dispozícii?

- `CLAUDE.md` — 533 riadkov: tech stack, DB schéma, scoring logika, build order, code style
- `docs/` — 10 dokumentov, 2 800+ riadkov:
  - `LEGAL_BASIS.md` — presné znenie §§ zákonov
  - `QUESTIONNAIRE.md` — 10 otázok s právnym ukotvením
  - `ARCHITECTURE.md` — tech stack rozhodnutia + API kontrakty
  - `FEATURES.md` — kompletná feature špecifikácia
  - `USER_FLOWS.md` — 7 Mermaid diagramov
  - `PRODUCT_PLAN.md`, `RESEARCH.md`, `SETUP.md`
- `.env` + `.env.local` — two-file env stratégia
- 17-krokový build order

**Toto nevzniklo za 5 minút. Poďme sa pozrieť, ako som sa sem dostal.**

<!--
- UKÁŽ: `tree docs/` alebo strom súborov v editore
- "Nie 'postav mi appku' — dostal 533-riadkový CLAUDE.md + 2 800+ riadkov špecifikácie"
- "Ukážem vám, ako tieto súbory vznikli — od výsledku k procesu"
-->

---
layout: section
---

# Fáza 1: Plánovanie
## Brainstorming s AI chatom

<!--
- "Všetko začína nápadom — nemusí byť dokonalý, ale treba ho premeniť na konkrétny plán"
-->

---

# Ako začať brainstorming s AI

**Čo robiť:**
- Začni s hrubým nápadom — nemusí byť dokonalý
- Nechaj AI klásť otázky — pomôže ti objasniť, čo vlastne chceš
- Diskutuj o architektúre, nie o kóde
- Pýtaj sa na edge cases a riziká

**Čo NEROBIŤ:**
- Neskákať rovno do kódu
- Neakceptovať prvú odpoveď — challenguj AI
- Nepreskočiť otázky typu "čo ak..."

<!--
- "Prvý krok je premýšľanie, nie kód. AI je skvelý sparring partner."
- Chat, nie agent — opíšeš čo chceš, AI kladie otázky
- UKÁŽ: docs/BRAINSTORMING.md — reálny výstup z brainstormingu
- Z brainstormingu vzniklo 10 docs (2 800+ riadkov)
- "Challenguj AI — pýtaj sa PREČO. Prečo postgres? Prečo tento framework?"
-->

---

# Štrukturovanie výstupu z plánovania

Výstup z brainstormingu musí byť **použiteľný pre agenta**:

```
Brainstorming (docs/BRAINSTORMING.md)
  → Architektúra (docs/ARCHITECTURE.md)
  → Špecifikácia (docs/FEATURES.md + QUESTIONNAIRE.md)
  → Dokumenty pre agenta (CLAUDE.md)
```

**Konkrétne dokumenty, ktoré sme vytvorili:**
- `FEATURES.md` — čo to robí, pre koho, aké features (422 riadkov)
- `ARCHITECTURE.md` — stack, API kontrakty, dátový model (314 riadkov)
- `QUESTIONNAIRE.md` — 10 otázok s právnym ukotvením (270 riadkov)
- `LEGAL_BASIS.md` — presné znenie zákonov pre AI prompt (187 riadkov)
- `USER_FLOWS.md` — Mermaid diagramy user journeys (276 riadkov)

<!--
- "Kľúčový krok — väčšina ľudí ho preskočí a ide rovno kódovať"
- Agent si nepamätá brainstorming — potrebuje štruktúrované dokumenty
- "Povedz AI: vytvor product spec, technický plán a build order ako markdown"
- Build order = poradie implementácie (DB → backend → frontend)
- Garbage in = garbage out
-->

---
layout: section
---

# Fáza 2: Príprava pre agenta
## Od plánu k agent-ready súborom

<!--
- "Máme plán, teraz ho musíme premeniť na niečo, s čím agent vie pracovať"
-->

---

# Čo je CLAUDE.md (agents.md)?

Hlavný konfiguračný súbor pre AI agenta — jeho **"pravidlá hry"** (533 riadkov)

**Náš CLAUDE.md obsahuje:**
- Aký tech stack používame a prečo
- Ako vyzerá štruktúra projektu
- Databázový model — čo ukladáme a ako
- Pravidlá pre scoring (žiadne AI — čistá matematika)
- API endpointy s príkladmi vstupov/výstupov
- Stratégia pre environment premenné
- 17-krokový build order — v akom poradí stavať
- Príklady kódu — ako má vyzerať handler, komponent
- Linky na 10 detailných dokumentov v `docs/`

<!--
- "CLAUDE.md je najdôležitejší súbor — onboarding dokument pre AI agenta"
- Analógia: ako keď nový developer príde do tímu a dostane README + conventions
- UKÁŽ: otvoriť CLAUDE.md z tohto projektu, scrollovať cez hlavné sekcie:
  - Tech stack tabuľka, Prisma schéma, scoring logika (TypeScript kód)
  - API endpointy s request/response JSON
  - 17-krokový build order, code style príklady
  - Pravidlá: "No AI branding in UI", "Slovak language", "GDPR — hash IPs"
- TIP: "Nemusíte písať od nuly — povedzte AI: pomôž mi vytvoriť CLAUDE.md"
-->

---

# Linkované dokumenty

CLAUDE.md odkazuje na detailné docs, agent si ich prečíta pred prácou:

```markdown
# CLAUDE.md
...
## Read These Docs First
- docs/LEGAL_BASIS.md       ← presné znenie §§ zákonov
- docs/QUESTIONNAIRE.md     ← 10 otázok s právnym ukotvením
- docs/ARCHITECTURE.md      ← tech stack + API kontrakty
- docs/FEATURES.md          ← kompletná feature spec
- docs/USER_FLOWS.md        ← user flows (Mermaid diagramy)
- docs/PRODUCT_PLAN.md      ← business model
```

**Agent prečíta CLAUDE.md → nájde linky → prečíta docs → až potom začne implementovať**

<!--
- "CLAUDE.md je rozcestník — linkuje na detailné dokumenty"
- Agent sleduje linky automaticky — prečíta docs pred implementáciou
- Prečo linkovať: prehľadnosť, modularita, context window limit
- UKÁŽ: sekciu "Read These Docs First" v CLAUDE.md
-->

---
layout: section
---

# Fáza 3: Agentic Programming
## Patterns, tools a best practices

<!--
- "Ako efektívne riadiť AI agenta, aké nástroje a vzory fungujú"
-->

---

# Čo je AI agent vs. AI chat?

| | AI Chat | AI Agent |
|---|---|---|
| **Čo robí** | Odpovedá na otázky | Samostatne vykonáva úlohy |
| **Prístup k súborom** | Nevidí tvoj projekt | Číta a edituje tvoje súbory |
| **Akcie** | Len text | Spúšťa príkazy, vytvára súbory |
| **Iterácia** | Ty kopíruješ a vkladáš | Sám opraví chyby a pokračuje |

<!--
PRESENTER NOTES:

"Rýchle vysvetlenie pre tých, čo s tým ešte nepracovali."

"AI chat je to, čo väčšina z vás pozná — otvorím ChatGPT alebo Claude, položím otázku, dostanem odpoveď. Ak chcem kód, musím ho skopírovať, vložiť do editora, spustiť, a keď nefunguje, skopírovať error naspäť do chatu."

"AI agent je iná úroveň. Agent sedí priamo v tvojom vývojovom prostredí. Vidí tvoje súbory, vie ich editovať, vie spúšťať príkazy v termináli. Keď napíše kód a ten hodí error, agent ten error vidí a sám ho opraví. Nepotrebuješ copy-paste loop."

KONTEXT PRE PREZENTÉRA — konkrétne príklady agentov:
- Claude Code (Anthropic) — beží v termináli, má prístup k súborom, spúšťa príkazy
- Cursor — IDE s integrovaným agentom
- GitHub Copilot agent mode — v VS Code
- Windsurf (Codeium) — ďalší AI IDE

"V tejto prezentácii používam Claude Code, ale princípy sú rovnaké pre akéhokoľvek agenta."
-->

---

# Ako navigovať agenta ku konzistentným výsledkom

**Zlaté pravidlá:**

1. **Buď špecifický** — "Použi Express s TypeScript" nie "postav backend"
2. **Definuj štandardy dopredu** — nedaj agentovi rozhodovať o conventions
3. **Rozdeľ na menšie úlohy** — radšej 5 presných promptov než 1 vágny
4. **Daj príklady** — "Pozri existujúci endpoint v src/api/users.ts a nasleduj rovnaký pattern"
5. **Review priebežne** — nečakaj na koniec, kontroluj po každom kroku

<!--
- "Najdôležitejší slide celej prezentácie"
- Najväčšia chyba: príliš voľná ruka → nekonzistentný výsledok
- 1. Špecifickosť: agent je ako junior dev — treba mu povedať presne čo
- 2. Štandardy = CLAUDE.md — naming, error handling, štruktúra
- 3. Menšie úlohy: "urob DB schému", potom "urob endpoint", review po každom
- 4. Príklady: 1 správny endpoint → agent replikuje pattern na ďalších 20
- 5. Review: nečakaj 2000 riadkov — chyba na začiatku sa amplifikuje
- "Vy ste architekt, agent je stavebný robotník"
-->

---

# Skills (zručnosti agenta)

**Skills = predpripravené inštrukcie, ktoré agent pozná**

Príklady:
- Ako vytvoriť `.docx`, `.pptx`, `.xlsx` súbory
- Ako pracovať s PDF
- Frontend design best practices

**Prečo je to užitočné:**
- Agent nemusí hádať best practices
- Konzistentný výstup naprieč projektmi
- Môžete vytvoriť vlastné skills pre váš tím

<!--
- Skills = markdown súbory s best practices pre konkrétny typ úlohy
- Príklad: skill pre PPTX obsahuje aké knižnice, dizajn best practices, QA kroky
- "Agent najprv prečíta skill, naučí sa pravidlá, až potom tvorí"
- Analógia: kuchárska kniha — s receptom konzistentný výsledok, bez neho hádanie
- Môžete vytvárať vlastné skills pre váš tím/workflow
-->

---

# MCP Servery

**MCP = Model Context Protocol**
Spôsob, ako agent komunikuje s externými nástrojmi

```
Agent ←→ MCP Server ←→ Externý nástroj
                         (Figma, DB, API, Git...)
```

**Praktické príklady:**
- 🎨 **Figma MCP** — agent číta dizajny priamo z Figmy
- 🗄️ **Database MCP** — agent sa pýta databázy
- 📁 **Filesystem MCP** — pokročilá práca so súbormi

<!--
- Analógia: MCP = USB pre AI agentov — štandard na pripojenie nástrojov
- Bez MCP: agent vidí len súbory. S MCP: Figma, DB, API, čokoľvek
- Figma príklad: bez MCP opisuješ dizajn slovne, s MCP agent vidí farby/spacing/layout priamo
- Ak sa pýtajú na techniku: MCP server beží lokálne, odhalí "tools" cez štandardizované rozhranie
- Ukáž Figma MCP neskôr v eid-ui showcase
-->

---

# Subagenti a Custom Commands

**Subagenti** = agent spustí ďalšieho agenta na špecifickú úlohu

```
Hlavný agent: "Potrebujem review tohto kódu"
  └→ Subagent (reviewer): kontrola kvality, security, best practices
       └→ Výsledok sa vráti hlavnému agentovi
```

**Custom Commands** = skratky pre časté operácie

```
/review  → spustí code review subagenta
/test    → napíše a spustí testy
/refactor → zanalyzuje a vylepší kód
```

<!--
- Analógia: lead dev pošle PR kolegovi na review — čerstvé oči nájdu problémy
- V praxi: hlavný agent napíše kód → review subagent nájde chyby → hlavný opraví
- Custom commands = uložené prompty pre opakované úlohy (/review, /test, /deploy)
- "Vytvorte commands pre čokoľvek, čo robíte opakovane"
-->

---

# Bežné patterns v agentickom programovaní

| Pattern | Kedy použiť |
|---|---|
| **Iteratívny vývoj** | Menšie kroky, review po každom |
| **Example-driven** | Ukáž agentovi existujúci kód ako vzor |
| **Spec-first** | Najprv dokumentácia, potom implementácia |
| **Test-driven** | Agent najprv napíše test, potom kód |
| **Review loop** | Implementácia → subagent review → oprava |

<!--
- Iteratívny: "najprv DB, teraz API, teraz frontend" — review po každom kroku
- Example-driven: 1 správny endpoint → "urob products rovnako ako users"
- Spec-first: najprv dokumentácia, potom implementácia (čo sme robili)
- Test-driven: "napíš test" → "implementuj tak aby test prešiel"
- Review loop: agent napíše → subagent reviewne → agent opraví
- V praxi kombinácia: spec-first + example-driven + iteratívny
-->

---
layout: section
---

# Showcase: Reálny projekt
## eid-ui

<!--
PRESENTER NOTES:

"Dosť teórie — aj keď sme hovorili o praxi. Poďme sa pozrieť na reálne projekty, kde toto všetko používame. Jeden z nášho tímu (eid-ui), a jeden, ktorý agent stavia práve teraz pred vami (PracujNezávisle.sk)."
-->

---

# eid-ui: Ako to máme nastavené

**Nástroje v produkcii:**
- 🤖 Claude Code ako hlavný agent
- 📄 CLAUDE.md — coding conventions, Qt 5/6 pravidlá, build systém
- 🎨 Figma MCP (`figma-designer` agent) — extrahuje dizajn priamo z Figmy
- 📋 7 custom skills — theming, translations, build-system, figma, qt-compat, pre-commit, figma-analyze-svg
- 📏 3 custom rules — QSS selektory, font-family tokeny, Qt version makrá
- 🔄 Povinný workflow: brainstorm → plan → execute → verify

<!--
PRESENTER NOTES:

UKÁŽ v eid-ui repo (VS Code alebo terminál):

1. CLAUDE.md (~6KB) — scrolluj cez hlavné sekcie:
   - Mandatory workflow (brainstorm → plan → execute → verify via superpowers skills)
   - Code style tabuľka (PascalCase funkcie, snake_case premenné, m_ členy)
   - Qt 5+6 kompatibilita pravidlo (#if QT_VERSION zakázané mimo qt_compat.hpp)
   - Key reminders: no hardcoded colors, tr() pre všetky stringy

2. .claude/skills/ — 7 skill súborov:
   - theming/SKILL.md (324 riadkov!) — 72 Figma tokenov na tému, 4 témy (blue, dark, green, light_blue)
   - figma/SKILL.md — používa figma-designer agenta (autonómny, izolovaný kontext)
   - translations/SKILL.md — runtime prepínanie SK/EN bez reštartu
   - build-system/SKILL.md — CMake, MSVC 2019, clang, GCC
   - qt-compat/SKILL.md — wrappers pre Qt 5/6 rozdiely
   - pre-commit/SKILL.md — clang-format, cpplint, cppcheck

3. .claude/rules/ — 3 pravidlá (automaticky vynucované):
   - qss-selectors.md — "nikdy #ObjectName pre promoted widgety, použi setProperty('role', ...)"
   - qss-font-family.md — "@fontFamily už obsahuje úvodzovky, nikdy nedávaj ďalšie"
   - qt-version-macros.md — "#if QT_VERSION zakázané mimo qt_compat.hpp"

4. .claude/plugins/figma/ — vlastný Figma plugin s autonómnym agentom

"CLAUDE.md a rules iterujeme týždne — každý bug = nové pravidlo."
"Príklad: agent dal dvojité úvodzovky na @fontFamily v QSS → celý stylesheet sa rozbil → pridali sme rule."
-->

---

# Figma → Kód: `figma-designer` agent

```
Dizajnér vytvorí komponent vo Figme
            ↓
figma-designer agent (autonómny, Sonnet model)
  → get_screenshot — vizuálna referencia
  → get_variable_defs — design tokeny
  → get_design_context — node tree, rozmery, auto-layout
            ↓
Agent mapuje Figma tokeny → projekt tokeny (72 na tému)
            ↓
Výstup: token mapping + QSS šablóna + C++ checklist
            ↓
Hlavný agent implementuje Qt Widget + QSS
```

**Demo: ukážka z nášho reálneho projektu**

<!--
PRESENTER NOTES:

Toto je WOW moment prezentácie.

"V eid-ui máme vlastného figma-designer agenta. Nie je to len 'pozri Figmu' — je to plne autonómny subagent s vlastným kontextom."

Čo sa reálne deje (technické detaily):
1. Figma Desktop MCP server beží lokálne na http://127.0.0.1:3845/mcp (Streamable HTTP)
2. figma-designer agent (Sonnet model, izolovaný kontext) sa spustí
3. Zavolá 3 MCP tooly:
   - get_screenshot — uloží screenshot.png
   - get_variable_defs — stiahne Figma variables → variables.json
   - get_design_context — node tree, dimensions, borders, shadows, auto-layout, text styles
4. Agent prečíta všetky 4 theme JSONy (blue, dark, green, light_blue — každý 72 tokenov)
5. Konvertuje Figma token cesty na camelCase (napr. "Text/Brand primary" → @textBrandPrimary)
6. Vyhľadá v blue.json, označí MATCHED alebo MISSING

Výstup agenta (vráti hlavnému agentovi):
- Token mapping tabuľka (Figma → projekt, status MATCHED/MISSING)
- Zoznam chýbajúcich tokenov s hex hodnotami per theme
- Typography mapping (Element → Figma → Project Scale → QSS)
- Widget tree (vnorená QWidget hierarchia s roles)
- QSS šablóna (pripravená na append do base_style.qss)
- C++ implementation checklist

Pravidlá, ktoré agent automaticky vynucuje:
- Žiadne hardcoded farby → @tokenName alebo ThemeManager::GetColor()
- Stringy v tr() pre preklad
- setProperty("role", ...) selektory (nie #ObjectName!)
- @fontFamily nikdy v úvodzovkách
- C++14, Qt 5+6 kompatibilita

UKÁŽ:
- .claude/plugins/figma/agents/figma-designer.md (333 riadkov!)
- Figma dizajn vs. výsledný widget v aplikácii
- base_style.qss s @token placeholdermi
- Jeden z theme JSONov (blue.json — 72 tokenov)
-->

---

# Čo sme sa naučili

- **CLAUDE.md je základ** — investujte čas do jeho kvality
- **Príklady > Inštrukcie** — ukáž agentovi čo chceš, nielen povedz
- **Iterujte na procese** — každý problém = nové pravidlo v `.claude/rules/`
- **Agent nie je autopilot** — je to veľmi schopný copilot
- **MCP mení hru** — Figma MCP nám ušetril hodiny manuálnej práce na UI

<!--
PRESENTER NOTES:

"Pár kľúčových lessons learned z práce s AI agentmi na eid-ui projekte."

"CLAUDE.md — náš má ~6KB. Obsahuje coding conventions, build systém, Qt 5/6 pravidlá. Strávte hodinu jeho písaním — ušetríte desiatky hodín."

"Príklady — v eid-ui máme v CLAUDE.md code style tabuľku: PascalCase pre funkcie, snake_case pre premenné, m_ pre class members. Agent to aplikuje všade."

"Iterácia — konkrétny príklad: agent dal dvojité úvodzovky na @fontFamily v QSS → celý stylesheet sa ticho rozbil. Pridali sme .claude/rules/qss-font-family.md — agent túto chybu už nikdy nezopakuje. Máme 3 takéto rules."

"Copilot — v eid-ui máme povinný 4-krokový workflow: brainstorm → plan → execute → verify. Agent nemôže preskočiť plánovanie."

"MCP — figma-designer agent je autonómny subagent s 333-riadkovým promptom. Extrahuje dizajn, mapuje 72 tokenov na 4 témy, a vráti kompletný implementačný plán."
-->

---

# 🤖 Čo agent medzitým postavil?

**Poďme sa pozrieť na výsledok...**
S
Čo sme očakávali:
- ✅ Backend: Express + TypeScript + Prisma + PostgreSQL
- ✅ Frontend: Vue 3 + Vite + TailwindCSS + Pinia
- ✅ 3-krokový dotazník s 10 otázkami
- ✅ Rule-based scoring (žiadne AI pre hodnotenie)
- ✅ Stripe platobná integrácia
- ✅ Claude-generovaný právny report (2000+ slov)
- ✅ Email notifikácia cez Resend

<!--
- VEĽKÝ MOMENT — pauza, nechaj vybudovať napätie
- UKÁŽ: terminál (stav agenta) → appka v prehliadači → rýchly prehľad kódu
- Čo agent vygeneroval: 5 routes, 5 services, Prisma schéma, 4 stránky, ~1 500+ riadkov
- Ak ešte beží: ukáž čo už je hotové
- Ak skončil: "Za [X] minút — jeden prompt + kvalitné dokumenty = fungujúca appka"
- Ak sa niečo pokazilo: buď úprimný — ukazuje to realitu
-->

---

# Ako začať?

1. **Dnes:** Vyskúšajte AI chat na brainstorming ďalšieho tasku
2. **Tento týždeň:** Nainštalujte si AI agenta (Claude Code, Cursor, Copilot)
3. **Budúci týždeň:** Napíšte prvý CLAUDE.md pre existujúci projekt
4. **O mesiac:** Experimentujte s MCP servermi

**Otázky?** 🙋

<!--
- "Nie je to komplikované. Prvý krok je začať."
- Prejdi 4 body krátko — 1 veta na každý
- Pripravené odpovede na otázky:
  - "Nemáme Figmu" → MCP existuje pre veľa nástrojov
  - "Je to bezpečné?" → kód beží lokálne
  - "Nahradí to developerov?" → Nie — menej boilerplate, viac architektúry
  - "Koľko to stojí?" → Claude Code, Cursor, Copilot — rôzne pricing modely
-->
