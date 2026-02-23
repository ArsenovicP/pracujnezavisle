# Setup Checklist — Before We Start Building

Items marked **[YOU]** need to be done by you. Items marked **[ME]** I'll handle once you have the above.

---

## 1. Domain [YOU]

Register `pracujnezavisle.sk` through a Slovak registrar:
- Websupport.sk → [websupport.sk/domeny](https://www.websupport.sk/domeny)
- Cost: ~€8–12/year

Point DNS to your server IP once registered.

---

## 2. Git Repository [YOU]

Create a new repo called `pracujnezavisle` on ghcr.io:
1. Log in to ghcr.io
2. Click `+` → New Repository
3. Name: `pracujnezavisle`
4. Description: `PracujNezavisle.sk — Slovak freelance dependency risk checker`
5. Visibility: Private (or public, your choice)
6. Do NOT initialize with README (we'll push our own)
7. After creating: go to Settings → Collaborators → add `openclaw-bot` with Write access

Then tell me the repo URL and I'll push everything immediately.

---

## 3. Stripe Account [YOU]

1. Go to [stripe.com](https://stripe.com) and sign up
2. Use your business details (Slovak s.r.o. or živnostník)
3. Complete the identity verification (takes 1–3 days for full activation)
4. Go to **Developers → API Keys**
5. Copy your keys:
   - `Publishable key` (starts with `pk_test_...`)
   - `Secret key` (starts with `sk_test_...`)
6. We'll use test keys during development, switch to live keys at launch

**Important:** Also create the products in Stripe:
- Go to Products → Add product
- Create 3 products:
  1. "AI Akčný plán" — one-time price €9.99
  2. "Kontrola zmluvy" — one-time price €14.99
  3. "Bundle (plán + zmluva)" — one-time price €19.99
- Copy the Price IDs (start with `price_...`) for each

---

## 4. Anthropic API Key [YOU]

1. Go to [console.anthropic.com](https://console.anthropic.com)
2. Sign up / log in
3. Go to **Billing** → add a payment method
4. Add some credits (€20–50 is plenty to start; cost per report is ~€0.05–0.15)
5. Go to **API Keys** → Create Key
6. Copy the key (starts with `sk-ant-...`)

---

## 5. Resend (Email) [YOU]

1. Go to [resend.com](https://resend.com) and sign up (free)
2. Add your domain `pracujnezavisle.sk` for email sending
3. Follow DNS verification steps (they'll show you TXT records to add)
4. Create an API key
5. Copy the key (starts with `re_...`)

You'll send emails from something like `hello@pracujnezavisle.sk` or `noreply@pracujnezavisle.sk`

---

## 6. Gitea CI Runner Access [ME + YOU]

The CI/CD will use the same GitHub Actions runner as Účtomat. I'll set up the workflow.
You'll need to add repository secrets in Gitea:
- `STRIPE_SECRET_KEY`
- `STRIPE_WEBHOOK_SECRET` (we'll get this when setting up webhook)
- `ANTHROPIC_API_KEY`
- `RESEND_API_KEY`
- `REGISTRY_USERNAME` + `REGISTRY_PASSWORD` (same as uctomat)
- `POSTGRES_PASSWORD` (same as uctomat, we'll use a separate DB)

---

## What I'll Do Once Repo Is Created

1. Push all planning documents (these files)
2. Scaffold the frontend (Vue 3 + Vite + TailwindCSS)
3. Scaffold the backend (Express + Prisma)
4. Implement questionnaire + scoring logic
5. Wire up Stripe checkout
6. Implement Claude report generation
7. Set up email delivery
8. CI/CD pipeline (same pattern as Účtomat)
9. Docker compose for production

---

## Summary: Your To-Do List

| Task | Time needed | Notes |
|------|-------------|-------|
| Register pracujnezavisle.sk | 10 min | ~€10/year |
| Create Gitea repo + add bot access | 5 min | |
| Sign up for Stripe + create products | 15–30 min | Identity verification may take 1–3 days |
| Get Anthropic API key | 10 min | Add €20 credits to start |
| Set up Resend + verify domain | 15 min | Free tier is fine |

**Total: ~1 hour on your end, then I can start building immediately.**
