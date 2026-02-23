# PracujNezávisle.sk

> Slovak freelancer švarcsystém risk checker — legal assessment tool

[![Phase](https://img.shields.io/badge/phase-development_ready-blue)](./docs/)
[![Legal](https://img.shields.io/badge/law-verified_01.01.2026-green)](./docs/LEGAL_BASIS.md)
[![Tag](https://img.shields.io/badge/tag-v0.1.0--planning-orange)](.)

---

## What It Does

A legally-grounded information tool helping Slovak freelancers (SZČO/živnostníci)
understand their risk of being reclassified as employees under §1 ods. 2 Zákonník
práce — the so-called **švarcsystém** problem.

Three-step free questionnaire → paid personalised analysis → defence strategy.

---

## The Legal Problem

**§1 ods. 2 ZP (ver. 01.01.2026):** Závislá práca must not be performed under a
commercial contract (§1 ods. 3 ZP). If a freelancer's arrangement shows signs of
závislá práca, the client faces fines of **€4,000–€200,000** (§19 Zákon 125/2006)
plus retroactive taxes and social contributions (§7a Zákon 82/2005).

**The four statutory markers of závislá práca:**
1. Vzťah nadriadenosti a podriadenosti (§9 ods. 3 ZP)
2. Osobne zamestnancom (§47 ods. 1 písm. b ZP)
3. Pre zamestnávateľa a v jeho mene
4. Podľa pokynov zamestnávateľa

**Target users:** Slovak IT contractors, designers, consultants — working as SZČO for
a single company, often at their premises, under daily direction. Classic risk profile.

---

## Product

| Step | What happens | Cost |
|------|-------------|------|
| Step 1 — Questionnaire | 10 §-mapped multiple-choice questions | Free |
| Step 2 — Preliminary eval | Rule-based risk score (NÍZKE / STREDNÉ / VYSOKÉ) | Free |
| Step 3 — Context form | Elaborate answers, dynamic sub-questions | Free |
| Kompletná analýza | Full Claude-generated report + action plan + defence strategy | €9.99 |
| Analýza + Kontrola zmluvy | Full report + contract review | €19.99 |
| Kontrola zmluvy add-on | Contract review after purchasing analysis | €14.99 |

No subscription. One-time payments only. No "AI" in user-facing copy.

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| Frontend | Vue 3 + Vite + TailwindCSS + Pinia |
| Backend | Express + TypeScript + Prisma |
| Database | PostgreSQL |
| Payments | Stripe Checkout (one-time) |
| Analysis | Anthropic Claude Opus (direct SDK, not n8n) |
| Email | Resend |
| Hosting | Homelab → Hetzner |
| CI/CD | GitHub Actions Actions |

---

## Repo Structure

```
pracujnezavisle/
├── backend/
│   ├── prisma/schema.prisma       # Assessment + AnalyticsEvent models
│   ├── src/routes/                # assessment, checkout, webhook, report
│   ├── src/services/              # scoring, report (Claude), email, analytics
│   └── src/server.ts
├── frontend/
│   ├── src/pages/                 # Landing, Questionnaire, Pricing, Report
│   ├── src/components/            # PreliminaryResult, ContextForm
│   ├── src/data/questions.ts      # All 10 questions with §-mapped options
│   └── src/stores/assessment.ts   # Pinia state for full flow
├── docs/
│   ├── LEGAL_BASIS.md             # Full statutory text, verified 23.02.2026
│   ├── QUESTIONNAIRE.md           # Legal architecture of all 10 questions
│   ├── FEATURES.md                # Full feature spec
│   ├── USER_FLOWS.md              # 7 Mermaid flow diagrams
│   ├── ARCHITECTURE.md            # Tech stack + backend decision rationale
│   ├── PRODUCT_PLAN.md            # Business model and roadmap
│   ├── HOSTING.md                 # Infrastructure options
│   └── SETUP.md                   # Setup checklist for owner
├── .env.example                   # Environment variable template
└── docker-compose.yml             # Postgres + backend + frontend
```

---

## Legal Research

All 10 questionnaire questions are grounded in verified statutory text:

| Question | Legal basis |
|----------|------------|
| Q1 — Riadenie a kontrola | §1(2) ZP — vzťah nadriadenosti; §9(3) ZP — záväzné pokyny |
| Q2 — Pokyny o postupe | §1(2) ZP — podľa pokynov; §47(1)(b) — funkčný test |
| Q3 — Pracovný čas | §47(1)(b) ZP — "v určenom pracovnom čase" |
| Q4 — Osobné plnenie | §1(2) ZP — "osobne zamestnancom"; §47(1)(b) |
| Q5 — Exkluzivita | §13(6) ZP — zamestnávateľ nesmie zakázať inú činnosť |
| Q6 — Miesto práce | §43(1)(b) ZP — povinná náležitosť pracovnej zmluvy |
| Q7 — Zariadenia | Praktický indikátor ZN-1/ZN-3 (judikatúra + inšpekčná prax) |
| Q8 — Odmietnutie | §47(1)(b) — pracovná disciplína; §47(3) — povolené odmietnutie |
| Q9 — Odmena | §43(1)(d) ZP — mzdové podmienky ako povinný prvok zmluvy |
| Q10 — Riziko | §1(2) ZP — "pre zamestnávateľa" = ekonomická závislosť |

Full statutory text with citations → [`docs/LEGAL_BASIS.md`](./docs/LEGAL_BASIS.md)

---

## Development Setup

```bash
# Backend
cd backend
npm install
cp ../.env.example ../.env   # fill in ANTHROPIC_API_KEY, Stripe keys
npx prisma generate
npx prisma migrate dev --name init
npm run dev                  # http://localhost:3001

# Frontend
cd ../frontend
npm install
npm run dev                  # http://localhost:5173

# Stripe webhook (dev)
stripe listen --forward-to localhost:3001/api/webhook/stripe
```

**Prerequisites:** Node 20+, PostgreSQL 16, Stripe CLI (dev only)

---

## Before Going Live

- [ ] Fill `ANTHROPIC_API_KEY` in `.env`
- [ ] Create 3 Stripe products → fill `STRIPE_PRICE_*` in `.env`
- [ ] Set up Resend → fill `RESEND_API_KEY`
- [ ] Register `pracujnezavisle.sk`
- [ ] Configure Stripe webhook → fill `STRIPE_WEBHOOK_SECRET`
- [ ] Write GitHub Actions CI/CD pipeline
- [ ] Add Caddy vhost on homelab

---

## Legal Disclaimer

PracujNezávisle.sk is an **information tool**, not legal advice. No daňový poradca
or advokát license is held or required. All reports carry mandatory disclaimers.
Users are advised to consult a licensed lawyer for binding legal assessment.

---

*Built in collaboration with OpenClaw AI. Research completed 23.02.2026.*
