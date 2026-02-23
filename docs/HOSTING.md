# Hosting Options — PracujNezávisle.sk

## TL;DR Recommendation

**Phase 1 (launch):** Your existing homelab — free, already configured, fast to deploy.  
**Phase 2 (growth):** Hetzner VPS in Germany — €5–15/month, EU datacenter, excellent for Slovak market.

---

## Option A — Homelab (Recommended for launch) ⭐

### What it is
Same server running Účtomat. Add a new Docker Compose service and a Caddy vhost.

### Pros
- **€0/month** — you already own the hardware
- **5 minutes to configure** — Caddy vhost + Docker service, same pattern as Účtomat
- **Shared infrastructure** — same PostgreSQL, same monitoring, same CI/CD
- **Full control** — no cloud vendor risk

### Cons
- Single point of failure (no redundancy)
- Dependent on your home internet connection / UPS
- If you're serious about SaaS, eventually outgrows a homelab

### Setup
```yaml
# Caddy additions
pracujnezavisle.sk, www.pracujnezavisle.sk {
    reverse_proxy /api/* pracujnezavisle-backend:3001
    reverse_proxy * pracujnezavisle-frontend:81
}
```

```yaml
# docker-compose additions (to homelab compose)
pracujnezavisle-backend:
  image: ghcr.io/arsenovicp/pracujnezavisle/backend:latest
  container_name: pracujnezavisle-backend
  restart: unless-stopped
  environment:
    PORT: 3001
    DATABASE_URL: postgresql://uctomat:${POSTGRES_PASSWORD}@uctomat-db:5432/pracujnezavisle
    # (same postgres server, different database)
  networks: [frontend, internal]

pracujnezavisle-frontend:
  image: ghcr.io/arsenovicp/pracujnezavisle/frontend:latest
  container_name: pracujnezavisle-frontend
  restart: unless-stopped
  networks: [frontend]
```

**Cost: €0/month**

---

## Option B — Hetzner VPS (Recommended for scale) ⭐

### What it is
A VPS in Hetzner's Nuremberg or Helsinki datacenter. Popular choice for Slovak/Czech startups.

### Why Hetzner
- **Best price/performance in EU** — consistently better than AWS/GCP/Azure for the price
- **EU datacenter** — GDPR compliance simplified, low latency for Slovak users
- **Simple billing** — €/month, no surprise cloud costs
- **Slovak-friendly** — many Slovak companies use it, good reputation

### Recommended plan for launch
| Plan | CPU | RAM | Storage | Network | Price |
|------|-----|-----|---------|---------|-------|
| CX22 | 2 vCPU | 4 GB | 40 GB | 20 TB | €3.79/mo |
| CX32 | 4 vCPU | 8 GB | 80 GB | 20 TB | €7.99/mo |

CX22 is fine for launch. Upgrade to CX32 when you have real traffic.

### Setup
Same Docker + Caddy stack you already use. Takes ~1 hour to set up fresh.

1. Create VPS (Debian 12 or Ubuntu 24.04)
2. Install Docker + Caddy
3. Clone docker-compose from repo
4. Configure DNS: `pracujnezavisle.sk → Hetzner IP`
5. Done — Caddy auto-provisions TLS

**Cost: €3.79–7.99/month**

---

## Option C — Railway.app (Easiest managed)

### What it is
PaaS platform with free tier and simple deployment. Popular with solo developers.

### Pros
- No server management
- Auto-scaling (within limits)
- Built-in PostgreSQL add-on
- One-click deploy from GitHub/Gitea (via webhook)

### Cons
- **More expensive** at scale — usage-based pricing
- Less control over infrastructure
- No EU datacenter option for PostgreSQL on free tier
- GDPR: data in US unless you pay for EU region

### Pricing
- Hobby plan: $5/month (500 hours CPU, 1 GB RAM)
- Pro plan: $20/month + usage

**Not recommended for Slovak SaaS** due to GDPR/data residency concerns.

---

## Option D — Vercel (Frontend) + Fly.io (Backend)

### What it is
Vercel for the Vue SPA (CDN-served, fast), Fly.io for the Express backend.

### Pros
- Frontend: global CDN, extremely fast, generous free tier
- Backend: Fly.io has EU regions (Amsterdam), Docker-native

### Cons
- Split infrastructure = more complexity
- Fly.io free tier is limited; paid is ~$5–15/month per app
- Cold starts on Fly.io free tier

### Verdict
Overkill for v1. Consider for v2 if you need global CDN performance.

---

## Option E — DigitalOcean App Platform

### What it is
Managed PaaS from DigitalOcean. Docker-native, managed databases.

### Pros
- Simple UI
- Managed PostgreSQL (backups, patching)
- EU region (Amsterdam/Frankfurt)

### Cons
- More expensive than Hetzner raw VPS
- Managed DB = ~€15/month minimum

**Cost: ~€25–40/month for full stack**

---

## DNS Setup (all options)

Register `pracujnezavisle.sk` through any SK registrar:
- [Websupport.sk](https://websupport.sk) — most popular Slovak registrar
- [Gransy.com](https://gransy.com) — competitive pricing
- [Active24.sk](https://active24.sk)
- [Wedos.sk](https://wedos.sk)

**.sk domain cost:** ~€8–12/year

### DNS records
```
A     @              → your server IP
A     www            → your server IP
CNAME api            → @ (optional, if using subdomain for API)
MX    @              → (email records if you set up custom email)
TXT   @              → "v=spf1 include:resend.com ~all" (for email deliverability)
```

---

## Comparison Summary

| Option | Cost/mo | EU? | Complexity | Recommended for |
|--------|---------|-----|------------|-----------------|
| Homelab | €0 | ✅ Yes | ⭐ Low (already set up) | **Launch phase** |
| Hetzner VPS | €4–8 | ✅ Yes | ⭐⭐ Medium | **Growth phase** |
| Railway | $5–20 | ⚠️ Partial | ⭐ Low | Prototyping only |
| Vercel+Fly | $5–15 | ✅ Yes | ⭐⭐⭐ High | Not recommended v1 |
| DigitalOcean | €25–40 | ✅ Yes | ⭐⭐ Medium | Over-engineered v1 |

---

## Migration Path

```
Launch on homelab
        ↓ (when consistent paying users or reliability concerns)
Migrate to Hetzner CX22 (1-day migration, same Docker stack)
        ↓ (when load requires it)
Scale up to CX32 or CX42
        ↓ (if going enterprise/B2B)
Consider Kubernetes (k3s) or managed Postgres
```
