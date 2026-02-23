# The Brainstorm — How PracujNezávisle Was Born

> **Date:** Monday, 23 February 2026, ~12:05–13:02 UTC
> **Context:** A quick conversation that started with a news link and turned into a full product plan in under an hour.

---

## 12:05 — The spark

**Petar:**
> [Shared a link: Pravda article — "Štát rozbieha masívne kontroly" — the government is launching mass inspections of švarcsystém arrangements]
>
> Have you seen this? The Slovak government is launching mass inspections targeting švarcsystém — freelancers working as SZČO but essentially doing dependent work. Can we make a tool to help people check if they're at risk? Like a self-service checker — answer some questions, get a risk score, find out what to fix?

**Assistant response highlights:**
- Fetched the Pravda article — confirmed mass audits targeting IT sector specifically in 2026
- IT contractors are the primary audit target
- Most work exclusively for one client, at the client's premises, with the client's equipment — classic risk flags
- A questionnaire → risk score → mitigation advice tool could be live in a week
- The legal basis is clear: §1 ods. 2 Zákonníka práce defines závislá práca, Zákon 125/2006 §19 sets fines at €4,000–€200,000 for the client company

---

## 12:25 — Shaping the product

**Petar:**
> So I'm thinking: a simple questionnaire that checks the key legal markers — who controls the work, who sets the hours, whose equipment, that kind of thing. Each question maps to a specific paragraph of the law. If someone scores high risk, they need to know what to change. That's where the value is.

**Assistant response highlights:**
- Identified the **Závislostný Checker** concept as high-urgency, fast-to-ship:
  - The fear is real and immediate (fines up to €200,000)
  - The law has clear, testable markers (10 specific indicators)
  - No existing Slovak tool addresses this in a simple self-service format
- Proposed the core loop: **free risk questionnaire → score → paid AI-generated action plan**
- The free tier hooks users (fear is the motivator), the paid tier delivers value (hope + concrete steps)
- Mapped out 10 questions, each anchored to a specific § of Slovak labor law

---

## 12:37 — The monetization model clicks

**Petar:**
> Okay, I like it. So: if the check scores **Stredné / Vysoké riziko**, we give advice on how to reduce the risk. The user gets questioned in more detail and AI tailors the solution for their specific situation. The solution is what they pay for. One-time payment. Also allow reviewing their zmluva for an additional fee.

**Assistant response highlights:**
- Confirmed the model: **free risk score → paywall → paid AI action plan**
- Proposed pricing: €9.99 for the action plan
- Contract review as natural upsell at €14.99
- Bundle (plan + contract review) at €19.99
- "Information, not advice" framing — no daňový poradca license needed

---

## 12:55 — Naming and tech decisions

**Petar:**
> I want to use Stripe for payments but I don't have it set up yet. For AI provider: use Claude for now, we might switch later. It should be a standalone product. I don't like "závislostný checker" as a name — suggest something better. I don't have anything set up yet — I was hoping you can help me set it all up.

**Assistant response — name suggestions:**

| Name | Angle |
|------|-------|
| StatusFreelancera.sk | "Freelancer status" — direct, searchable |
| **PracujNezávisle.sk** | "Work independently" — the aspiration, not the fear |
| ZmluvaCheck.sk | "Contract check" — functional, covers both features |
| BezRizika.sk | "Without risk" — benefit-focused |
| FreelanceCheck.sk | English/Slovak hybrid — IT crowd immediately understands |

**Pricing structure defined:**

| Product | Price |
|---------|-------|
| Risk questionnaire + score | Free |
| AI action plan | €9.99 one-time |
| Zmluva (contract) review | €14.99 one-time |
| Bundle: plan + contract review | €19.99 one-time |

**Setup checklist provided:**
- Stripe account (15-minute setup) → `sk_test_` / `pk_test_` keys needed
- Anthropic API → `sk-ant-...` key
- Resend.com for email delivery (free tier: 3,000 emails/month)
- .sk domain registration via SK-NIC or Websupport

---

## 13:02 — The name is chosen, the project is born

**Petar:**
> Okay, create a new git project. I want it to be called **pracujnezavisle** and I will buy a domain **pracujnezavisle.sk**. In that git project just create a plan on how to do it — what to build and what are the features. I might want to adjust some of the features before building, so just start with analysis, create flowcharts etc.

**What happened next:**
- Git repo initialized: `arsenovic/pracujnezavisle` on `git.arsenovic.sk`
- Planning documents created:
  - `README.md` — project overview
  - `docs/PRODUCT_PLAN.md` — vision, funnel, revenue model, legal boundaries
  - `docs/FEATURES.md` — full feature spec (MVP + v2 + v3)
  - `docs/USER_FLOWS.md` — 6 Mermaid flowcharts (main journey, questionnaire, scoring, payments, contract review, landing page)
  - `docs/ARCHITECTURE.md` — technical stack (Vue 3 + Express + Prisma + PostgreSQL)
  - `docs/QUESTIONNAIRE.md` — all 10 questions with legal citations
- Initial commit tagged: `v0.1.0-planning` (`da1dfdd`)

---

## The Core Insight

A news article about mass government inspections revealed a burning, urgent, legally scary pain that thousands of Slovak IT contractors have RIGHT NOW — and nobody is addressing it with a simple self-service tool.

The švarcsystém crackdown created a market. PracujNezávisle is the product that meets it.

**From idea to v0.1.0-planning tag: approximately 58 minutes.**

---

## Key Decisions Made in This Session

| Decision | Rationale |
|---------|----------|
| Standalone product | Focused, single-purpose tool — ship fast while the topic is hot |
| Free risk check, paid action plan | Fear hooks → paywall → action delivers value |
| One-time payment, not subscription | Lower friction for urgent purchase; subscription in v2 |
| Contract (zmluva) review as upsell | Natural next step after action plan |
| Claude as AI provider | Strong at legal analysis; switch later if needed |
| "PracujNezávisle" over alternatives | The aspiration ("work independently"), not the fear |
| Information not advice | Legal safety; user stays in control; no daňový poradca license needed |
| Launch free checker first | Viral acquisition; email capture; convert to paid |

---

