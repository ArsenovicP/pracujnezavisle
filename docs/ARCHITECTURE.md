# Technical Architecture — PracujNezávisle.sk

## Overview

```
┌─────────────────────────────────────────────────────────┐
│                    pracujnezavisle.sk                    │
│                                                         │
│  ┌──────────────┐     ┌──────────────┐                  │
│  │   Frontend   │────▶│   Backend    │                  │
│  │  Vue 3 SPA   │     │  Express API │                  │
│  │  + Vite      │     │  + Prisma    │                  │
│  └──────────────┘     └──────┬───────┘                  │
│                              │                          │
│                    ┌─────────▼──────────┐               │
│                    │    PostgreSQL       │               │
│                    │    (shared with     │               │
│                    │     Účtomat)        │               │
│                    └────────────────────┘               │
└─────────────────────────────────────────────────────────┘
          │                    │
          ▼                    ▼
   ┌────────────┐      ┌────────────────┐
   │   Stripe   │      │ Anthropic API  │
   │  Payments  │      │ Claude claude-3│
   └────────────┘      └────────────────┘
          │
          ▼
   ┌────────────┐
   │   Resend   │
   │   Email    │
   └────────────┘
```

---

## Frontend

**Framework:** Vue 3 + Vite + TypeScript  
**Routing:** Vue Router  
**State:** Pinia (questionnaire state, report storage)  
**UI:** TailwindCSS (utility-first, fast to build)  
**No SSR needed for v1** — SPA is fine; SEO handled via meta tags + landing page copy

### Key pages
| Route | Component | Description |
|-------|-----------|-------------|
| `/` | `LandingPage.vue` | Hero, fear section, how it works, pricing |
| `/checker` | `QuestionnaireView.vue` | 10-question form with progress bar |
| `/result` | `ResultView.vue` | Risk score display + paywall |
| `/success` | `SuccessView.vue` | Post-payment report view |
| `/report/:token` | `ReportView.vue` | Shareable report link (90-day access) |
| `/zmluva` | `ContractReviewView.vue` | File upload + payment for contract review |

---

## Backend

**Runtime:** Node.js 20  
**Framework:** Express + TypeScript  
**ORM:** Prisma  
**Database:** PostgreSQL 16

### API routes
| Method | Path | Description |
|--------|------|-------------|
| POST | `/api/assessment` | Submit questionnaire answers, get risk score |
| POST | `/api/checkout` | Create Stripe checkout session |
| POST | `/api/webhook/stripe` | Stripe payment webhook (generate report) |
| GET | `/api/report/:token` | Retrieve generated report |
| POST | `/api/contract` | Create Stripe checkout for contract review |
| POST | `/api/webhook/stripe` | Same webhook, handles contract reviews too |

### Services
```
src/services/
├── scoring-service.ts       — risk score calculation from answers
├── claude-service.ts        — Anthropic API integration, report generation
├── stripe-service.ts        — checkout session creation, webhook handling
├── email-service.ts         — Resend integration, email templates
├── pdf-service.ts           — PDF report generation (same puppeteer setup as Účtomat)
└── contract-service.ts      — PDF/DOCX text extraction + contract review
```

---

## Database Schema

```sql
-- Questionnaire sessions (anonymous)
CREATE TABLE assessments (
  id            UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  answers       JSONB NOT NULL,           -- raw questionnaire answers
  score         INTEGER NOT NULL,          -- calculated risk score
  risk_level    VARCHAR(10) NOT NULL,      -- NIZKE / STREDNE / VYSOKE
  risk_factors  JSONB NOT NULL,            -- which factors triggered
  created_at    TIMESTAMP DEFAULT NOW(),
  expires_at    TIMESTAMP DEFAULT NOW() + INTERVAL '30 days'
);

-- Paid reports
CREATE TABLE reports (
  id                UUID PRIMARY KEY DEFAULT gen_random_uuid(),
  assessment_id     UUID REFERENCES assessments(id),
  stripe_session_id VARCHAR(255) UNIQUE NOT NULL,
  stripe_payment_id VARCHAR(255),
  product_type      VARCHAR(20) NOT NULL,  -- PLAN / CONTRACT / BUNDLE
  email             VARCHAR(255),          -- from Stripe checkout
  content           TEXT,                  -- generated report markdown
  contract_content  TEXT,                  -- generated contract review markdown
  status            VARCHAR(20) DEFAULT 'PENDING',  -- PENDING / COMPLETE / FAILED
  created_at        TIMESTAMP DEFAULT NOW(),
  expires_at        TIMESTAMP DEFAULT NOW() + INTERVAL '90 days'
);
```

No user accounts in v1. The Stripe session_id is the access token.

---

## External Services

### Stripe
- Checkout Sessions API (hosted payment page, no card data on our server)
- Webhook: `checkout.session.completed` event triggers report generation
- Products: 3 price IDs (plan, contract, bundle)
- Test mode first, live mode at launch

### Anthropic (Claude)
- Model: `claude-opus-4-5` for reports (highest quality, worth the cost at €9.99/report)
- Estimated cost per report: ~€0.05–0.15 (report generation ~2,000 tokens in, ~3,000 out)
- Estimated cost per contract review: ~€0.10–0.30 (contract text can be long)
- Margin at €9.99: very healthy

### Resend (Email)
- Transactional emails only
- 3,000 emails/month free tier
- Templates: action plan delivery, contract review delivery, bundle delivery

---

## File Processing (Contract Review)

```
User uploads PDF/DOCX
        ↓
Size check (max 10MB)
        ↓
Format detection (mimetype)
        ↓
PDF (text-based) → pdf-parse → raw text
PDF (scanned/image) → detect → return error
DOCX → mammoth → raw text
        ↓
Text cleaned + truncated to ~15,000 tokens
        ↓
Sent to Claude with review prompt
        ↓
File deleted from server immediately
        ↓
Report stored in DB
```

---

## Security

- HTTPS only (Caddy handles TLS)
- Stripe webhook signature verification (no spoofed payment events)
- Rate limiting: 10 assessments/hour per IP, 5 checkouts/hour per IP
- File uploads: mime type validation, size limit, immediate deletion post-processing
- No PII in assessment table (only JSONB answers, no names, no emails)
- Email stored only in reports table, deleted after 90 days

---

## Infrastructure

See [HOSTING.md](HOSTING.md) for options.

Recommended for launch: **same homelab server as Účtomat**, separate Docker service.

```yaml
# Additions to docker-compose
services:
  pracujnezavisle-backend:
    image: ghcr.io/arsenovicp/pracujnezavisle/backend:latest
    container_name: pracujnezavisle-backend
    environment:
      DATABASE_URL: ...
      ANTHROPIC_API_KEY: ...
      STRIPE_SECRET_KEY: ...
      STRIPE_WEBHOOK_SECRET: ...
      RESEND_API_KEY: ...
    networks:
      - frontend
      - internal

  pracujnezavisle-frontend:
    image: ghcr.io/arsenovicp/pracujnezavisle/frontend:latest
    container_name: pracujnezavisle-frontend
    networks:
      - frontend
```

```
# Caddy config addition
pracujnezavisle.sk {
    reverse_proxy /api/* pracujnezavisle-backend:3000
    reverse_proxy pracujnezavisle-frontend:80
}
```

---

## Monorepo Structure

```
pracujnezavisle/
├── frontend/
│   ├── src/
│   │   ├── views/
│   │   │   ├── LandingView.vue
│   │   │   ├── QuestionnaireView.vue
│   │   │   ├── ResultView.vue
│   │   │   ├── SuccessView.vue
│   │   │   ├── ReportView.vue
│   │   │   └── ContractReviewView.vue
│   │   ├── components/
│   │   │   ├── RiskBadge.vue
│   │   │   ├── QuestionCard.vue
│   │   │   ├── PaywallCard.vue
│   │   │   ├── ReportSection.vue
│   │   │   └── PricingTable.vue
│   │   ├── stores/
│   │   │   ├── assessment.ts
│   │   │   └── report.ts
│   │   └── router/index.ts
│   ├── public/
│   ├── package.json
│   └── vite.config.ts
├── backend/
│   ├── src/
│   │   ├── routes/
│   │   │   ├── assessment-routes.ts
│   │   │   ├── checkout-routes.ts
│   │   │   ├── report-routes.ts
│   │   │   └── webhook-routes.ts
│   │   ├── services/
│   │   │   ├── scoring-service.ts
│   │   │   ├── claude-service.ts
│   │   │   ├── stripe-service.ts
│   │   │   ├── email-service.ts
│   │   │   ├── pdf-service.ts
│   │   │   └── contract-service.ts
│   │   ├── middleware/
│   │   └── server.ts
│   ├── prisma/
│   │   ├── schema.prisma
│   │   └── migrations/
│   ├── Dockerfile
│   └── package.json
├── docs/
├── .GitHub Actions/workflows/ci.yml
├── docker-compose.prod.yml
└── README.md
```

---

## Analysis Backend — n8n vs. Custom Agent vs. Direct SDK

### Decision: Direct Anthropic SDK in Express backend ✅

**Option considered: n8n**
- Visual workflow builder, good for complex multi-step pipelines
- Requires separate hosting, another infra dependency
- Version control of prompts is harder (stored in DB, not git)
- Overkill for a linear workflow: questionnaire → one API call → report
- Good choice IF: workflow has many branches, many integrations, non-technical team editing prompts

**Option considered: OpenClaw custom agent**
- OpenClaw is a personal assistant, not a production API backend
- Not designed for serving anonymous public users at scale
- Adds coupling between a personal tool and a production product

**Chosen: Direct Anthropic SDK call in Express service**

Reasons:
1. The workflow is completely linear — no branching, no retries, one API call
2. Prompts live in version-controlled `.ts` files (git history, PR review)
3. No extra infrastructure — same server, same pattern as everything else
4. Cost: €0 extra infrastructure, just Anthropic API usage (~€0.05–0.15/report)
5. Simplest to debug, test, and scale

```typescript
// services/report-service.ts
import Anthropic from '@anthropic-ai/sdk';

const client = new Anthropic({ apiKey: process.env.ANTHROPIC_API_KEY });

export async function generateReport(session: AssessmentSession): Promise<string> {
  const message = await client.messages.create({
    model: 'claude-opus-4-5',
    max_tokens: 4096,
    system: SYSTEM_PROMPT, // Slovak law context + instructions
    messages: [{ role: 'user', content: buildUserPrompt(session) }]
  });
  return message.content[0].text;
}
```

**When to revisit n8n:** if you add email automations, law change monitoring,
multi-step approval workflows, or want non-technical staff to edit prompts.
