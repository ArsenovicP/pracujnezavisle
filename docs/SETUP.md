# Setup Checklist — PracujNezávisle.sk

> **Last updated:** 23.02.2026
> Planning phase complete. This checklist tracks what's needed to move into active development and launch.

Items marked **✅** are done. Items marked **[YOU]** need your action.

---

## Phase 1 — Foundation (COMPLETE ✅)

| Item | Status | Notes |
|------|--------|-------|
| Gitea repo created | ✅ | `arsenovic/pracujnezavisle` on ghcr.io |
| `openclaw-bot` access | ✅ | Write access confirmed, push working |
| Legal research complete | ✅ | ZP §1,§9,§11,§13,§43,§47 + Zákon 82/2005 + 125/2006 |
| Questionnaire design | ✅ | 10 questions mapped to specific §§ |
| Claude prompt written | ✅ | Full statutory text embedded in system prompt |
| Planning docs | ✅ | README, PRODUCT_PLAN, FEATURES, USER_FLOWS, ARCHITECTURE, HOSTING, QUESTIONNAIRE, RESEARCH, LEGAL_BASIS |
| Backend scaffolded | ✅ | Express + Prisma, routes and services |
| Frontend scaffolded | ✅ | Vue 3 + Vite + TailwindCSS, all pages and components |
| DB schema | ✅ | Assessment + AnalyticsEvent models |
| Stripe keys in `.env` | ✅ | Test keys present |
| `.env.example` committed | ✅ | All variables documented |
| docker-compose.yml | ✅ | Postgres + backend + frontend |
| Git tag `v0.1.0-planning` | ✅ | Planning phase complete |

---

## Phase 2 — Active Development [YOU + ME]

### Immediate blocking items

#### 2.1 Anthropic API Key [YOU — BLOCKING]

Needed before report generation can be tested.

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Log in or sign up
3. Go to **Billing** → add payment method + credits (€20–50 to start)
4. Go to **API Keys** → Create Key
5. Paste into `.env`:
   ```
   ANTHROPIC_API_KEY=sk-ant-...
   ```

Estimated cost per report: €0.05–0.20 (Claude Opus, ~5k input + 2k output tokens)

---

#### 2.2 Stripe Products — create 3 price objects [YOU — BLOCKING]

Stripe secret key is already in `.env`. You need to create the products:

1. Go to [dashboard.stripe.com/test/products](https://dashboard.stripe.com/test/products)
2. Create 3 products (one-time prices):

| Product | Description | Price |
|---------|-------------|-------|
| AI Akčný plán | Kompletná analýza švarcsystém rizika + obranná stratégia | €9.99 |
| Bundle — Analýza + Zmluva | Kompletná analýza + kontrola zmluvy | €19.99 |
| Kontrola zmluvy (add-on) | Kontrola existujúcej zmluvy s klientom | €14.99 |

3. For each, copy the **Price ID** (`price_...`) and fill into `.env`:
   ```
   STRIPE_PRICE_ASSESSMENT=price_...
   STRIPE_PRICE_BUNDLE=price_...
   STRIPE_PRICE_CONTRACT_ADDON=price_...
   ```

---

#### 2.3 Stripe Webhook Secret [YOU/ME — BLOCKING for payments]

**Dev (local):**
```bash
stripe listen --forward-to localhost:3001/api/webhook/stripe
# Copy the whsec_... secret it prints
```

**Production (later):**
Register webhook in Stripe Dashboard → Developers → Webhooks:
- URL: `https://pracujnezavisle.sk/api/webhook/stripe`
- Events: `checkout.session.completed`

Paste into `.env`:
```
STRIPE_WEBHOOK_SECRET=whsec_...
```

---

#### 2.4 Resend API Key [YOU — needed for email delivery]

1. Go to [resend.com](https://resend.com) and sign up (free)
2. Add domain `pracujnezavisle.sk` for email sending (DNS TXT verification)
3. Create API key → paste into `.env`:
   ```
   RESEND_API_KEY=re_...
   ```

Used to email the report link after payment.

---

### Development steps (in order)

```bash
# 1. Install backend deps
cd backend && npm install

# 2. Generate Prisma client
npx prisma generate

# 3. Run DB migrations
npx prisma migrate dev --name init

# 4. Start dev backend
npm run dev
# → http://localhost:3001

# 5. Install and start frontend
cd ../frontend && npm install && npm run dev
# → http://localhost:5173

# 6. Run Stripe webhook listener (separate terminal)
stripe listen --forward-to localhost:3001/api/webhook/stripe
```

---

## Phase 3 — Pre-launch [YOU]

| Item | Status | Notes |
|------|--------|-------|
| Register `pracujnezavisle.sk` | ⬜ | Websupport.sk or your registrar, ~€10/year |
| DNS pointing to homelab | ⬜ | After domain registered |
| Caddy vhost configured | ⬜ | New vhost: `pracujnezavisle.sk` → docker container |
| GitHub Actions CI/CD pipeline | ⬜ | `/.GitHub Actions/workflows/ci.yml` — mirror uctomat pattern |
| Swap Stripe test → live keys | ⬜ | After Stripe identity verification complete |
| GDPR / legal text pages | ⬜ | Ochrana osobných údajov, Podmienky používania |
| Cookie/analytics notice | ⬜ | Only server-side analytics used — minimal GDPR exposure |
| Verify disclaimer wording | ⬜ | With advokát or daňový poradca friend |

---

## Domain Registration

Register `pracujnezavisle.sk` through a Slovak registrar:
- [websupport.sk](https://www.websupport.sk/domeny) — most popular, easy DNS management
- [webglobe.sk](https://www.webglobe.sk) — alternative
- Cost: ~€8–12/year

---

## Summary: Your To-Do List (in priority order)

| # | Task | Time | Blocking? |
|---|------|------|-----------|
| 1 | Paste Anthropic API key into `.env` | 10 min | ✋ Blocks reports |
| 2 | Create 3 Stripe products, paste price IDs | 15 min | ✋ Blocks payments |
| 3 | Run `stripe listen`, paste webhook secret | 5 min | ✋ Blocks payment flow |
| 4 | Run `npm install` + `prisma migrate dev` | 5 min | ✋ Blocks local dev |
| 5 | Resend API key | 15 min | Needed for email |
| 6 | Register pracujnezavisle.sk | 10 min | Needed for production |
