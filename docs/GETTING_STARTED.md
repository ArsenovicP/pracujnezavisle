# Getting Started

Local development setup for PracujNezavisle.sk.

## Prerequisites

- **Node.js** 20+
- **PostgreSQL** 16+ (or use Docker)
- **Stripe CLI** — for local webhook forwarding ([install guide](https://docs.stripe.com/stripe-cli))

## External Services

You need accounts and API keys from these services before the app is fully functional:

| Service | What it does | Required for | Sign up |
|---------|-------------|-------------|---------|
| **Anthropic** | AI-generated legal reports | Report generation | [console.anthropic.com](https://console.anthropic.com) |
| **Stripe** | Payment processing | Checkout + payments | [dashboard.stripe.com](https://dashboard.stripe.com) |
| **Resend** | Transactional email | Sending report links | [resend.com](https://resend.com) |

> The questionnaire and preliminary risk assessment work without any API keys.
> You only need them for the paid report flow.

## 1. Clone and configure environment

```bash
git clone https://github.com/arsenovicp/pracujnezavisle.git
cd pracujnezavisle
cp .env.example .env
```

Edit `.env` and fill in your keys:

```bash
# Required for report generation
ANTHROPIC_API_KEY=sk-ant-...

# Required for payments
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...

# Stripe product price IDs (create in Stripe Dashboard → Products)
STRIPE_PRICE_ASSESSMENT=price_...
STRIPE_PRICE_BUNDLE=price_...
STRIPE_PRICE_CONTRACT_ADDON=price_...

# Required for email delivery
RESEND_API_KEY=re_...

# Frontend (Vite env vars)
VITE_STRIPE_PUBLISHABLE_KEY=pk_test_...
```

### Setting up Stripe products

Create 3 one-time products in [Stripe Dashboard → Products](https://dashboard.stripe.com/test/products):

| Product | Price |
|---------|-------|
| AI Akcny plan (full analysis + defence strategy) | €9.99 |
| Bundle — Analyza + Zmluva (analysis + contract review) | €19.99 |
| Kontrola zmluvy add-on (contract review) | €14.99 |

Copy each **Price ID** (`price_...`) into your `.env`.

## 2. Start the database

**Option A — Docker (recommended):**

```bash
docker compose up -d postgres
```

This starts PostgreSQL on port `5433` (to avoid conflicts with existing instances).

**Option B — Local PostgreSQL:**

Create a database and user matching your `DATABASE_URL`:

```sql
CREATE USER pracujnezavisle WITH PASSWORD 'pracujnezavisle';
CREATE DATABASE pracujnezavisle OWNER pracujnezavisle;
```

## 3. Backend

```bash
cd backend
npm install
npx prisma generate
npx prisma migrate dev --name init
npm run dev
```

Backend runs at **http://localhost:3001**.

## 4. Frontend

```bash
cd frontend
npm install
npm run dev
```

Frontend runs at **http://localhost:5173**.

## 5. Stripe webhooks (for payment flow)

In a separate terminal:

```bash
stripe listen --forward-to localhost:3001/api/webhook/stripe
```

Copy the `whsec_...` secret it prints into your `.env` as `STRIPE_WEBHOOK_SECRET`.

## Running with Docker Compose

To run the entire stack (database + backend + frontend):

```bash
docker compose up --build
```

- Frontend: http://localhost:8080
- Backend API: http://localhost:3001

## Project structure

```
backend/
  src/routes/       # API endpoints (assessment, checkout, webhook, report)
  src/services/     # Business logic (scoring, Claude report, email, analytics)
  prisma/           # Database schema and migrations
frontend/
  src/pages/        # Landing, Questionnaire, Pricing, Report
  src/components/   # UI components
  src/data/         # Questionnaire definitions
  src/stores/       # Pinia state management
docs/               # Planning, architecture, legal basis
```

## Useful commands

```bash
# Backend
cd backend
npm run dev          # Start dev server with hot reload
npm run build        # Type-check and compile

# Frontend
cd frontend
npm run dev          # Start Vite dev server
npm run build        # Type-check and build for production

# Database
cd backend
npx prisma studio    # Visual database browser
npx prisma migrate dev --name <name>  # Create new migration
```
