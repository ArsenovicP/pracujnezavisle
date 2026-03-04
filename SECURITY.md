# Security Policy

## Reporting a Vulnerability

If you discover a security vulnerability in this project, please report it responsibly.

**Email:** [Open a private GitHub issue or contact the maintainer directly]

Please include:
- Description of the vulnerability
- Steps to reproduce
- Potential impact

## Response Timeline

- **Acknowledgment:** Within 48 hours
- **Fix:** Best effort, typically within 7 days for critical issues

## Scope

This project handles:
- User assessment data (legal risk scoring)
- Stripe payment processing (via Stripe's hosted checkout — no card data touches our servers)
- Email delivery (via Resend)

## Best Practices for Deployment

- Never use default/fallback database passwords in production
- Always set all required environment variables (see `.env.example`)
- Keep dependencies updated (Dependabot is configured)
- Run behind a reverse proxy with TLS (e.g., Caddy)
