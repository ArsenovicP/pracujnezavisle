# Product Plan — PracujNezávisle.sk

> **Status:** ✅ Planning complete — `v0.1.0-planning` tag
> **Research:** ✅ Legal research complete — see [`RESEARCH.md`](./RESEARCH.md) and [`LEGAL_BASIS.md`](./LEGAL_BASIS.md)
> **Scaffold:** ✅ Backend + Frontend scaffolded — ready for feature development
> **Next:** Fill `.env`, install deps, run `prisma migrate dev`, start building

---

## Vision

A self-service tool that tells Slovak IT contractors and freelancers:
- **Am I at legal risk?** (free, instant)
- **What exactly do I need to change?** (paid, AI-personalized)
- **Is my actual contract safe?** (paid, AI-reviewed)

The product removes the need to hire a daňový poradca or advokát just to get a basic risk assessment.
It does not provide legal advice — it provides information, scenarios, and law references that allow the
user to make their own informed decisions.

> All output carries a disclaimer: "Tento nástroj poskytuje informácie, nie právne poradenstvo.
> Pre konkrétne právne otázky sa poraďte s advokátom alebo daňovým poradcom."

---

## Why Now

**The government is actively auditing.** In 2026, the Slovak Ministry of Labour launched mass
inspections targeting the IT sector specifically. The 2026 amendment to Zákonník práce tightened
the definition of závislá práca. Front-page news coverage (Pravda, SME, Hospodárske noviny)
means awareness is high — demand is there.

**No existing tool addresses this.** Every Slovak contractor either ignores the risk, pays €100+/hour
for a lawyer consultation, or googles for answers and gets confused by legal text.

---

## Target Users

### Primary: Slovak IT contractors (živnostník / s.r.o.)
- Software developers, designers, QA engineers, DevOps
- Typically work for 1–2 clients long-term
- Income: €2,000–€8,000/month
- Already comfortable using SaaS tools
- Will pay €10–20 for immediate peace of mind

### Secondary: Companies using contractors
- HR/legal teams who want to audit their contractor arrangements
- Can buy in bulk (multiple contractor assessments)
- Future: B2B tier for companies assessing their whole contractor pool

### Tertiary: Slovak accountants / daňoví poradcovia
- Use the tool with their clients
- Future: white-label or partner tier

---

## Freemium Funnel

```
Organic traffic (SEO, IT communities, word-of-mouth)
        ↓
Free risk check (no registration required)
        ↓
Score: Nízke riziko → Full free report → Newsletter/upsell
Score: Stredné/Vysoké → Paywall → €9.99 action plan
        ↓
Post-plan CTA: "Get your contract reviewed" → €14.99
        ↓
Email sequence: upsell to Účtomat Platform (invoicing + tax tools)
```

---

## Revenue Model

### One-time payments only. No subscription.

| Product | Price | Notes |
|---------|-------|-------|
| Questionnaire | Free | All 10 questions + context fields |
| Kompletná analýza | €9.99 | Generated after payment only |
| Assessment + Contract Review bundle | €19.99 | Best value, shown as recommended |
| Contract Review add-on | €14.99 | Available after assessment payment |

### Future: B2B (v2)
- Companies assess their entire contractor pool
- Per-contractor pricing (€9.99 each, bulk discounts)
- Company-wide risk dashboard
- Custom report branding

---

## Key Legal Boundaries

| What we do | What we don't do |
|------------|-----------------|
| Show relevant law § citations | Give personalized legal advice |
| Describe risk factors objectively | Make legal conclusions about a specific case |
| Suggest general contract improvements | Draft legally binding documents |
| Show calculations and scenarios | Guarantee a specific legal outcome |
| Recommend consulting a professional | Act as legal representative |

Every report includes: "Tento nástroj poskytuje informácie, nie právne poradenstvo.
Pre záväzné právne stanovisko sa poraďte s licencovaným advokátom alebo daňovým poradcom."

---

## Competitive Landscape

| Competitor | Gap |
|-----------|-----|
| Slovak lawyers (€80-200/hr) | Expensive, slow, intimidating |
| Daňoví poradcovia | Great but expensive, not self-service |
| Google + SLOV-LEX | Legal text is hard to parse |
| HR portals (Profesia, etc.) | No risk assessment tools |
| General AI chatbots | No Slovak law specificity, no questionnaire structure |

**Our moat:** Slovak law specificity + structured questionnaire + instant personalized report at a price
that's 10x cheaper than a professional consultation.
