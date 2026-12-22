# Team Don't Panic (`teamdontpanic.eu`)

> **Disclaimer:** Team Don't Panic is **not a real company**. This is a public, satirical demo website built by [Vioro](https://vioro.io) (Cyze AS) to showcase outside-in website security and compliance monitoring in action.

## What Is This?

**Team Don't Panic** is *"Europe's #1 Vibe-Coded Software Consultancy"* — a fictional pan-European consultancy proudly championing software worst practices across FinTech, public transit, healthcare, and EU compliance.

This site intentionally ships **safe, passive outside-in misconfigurations** so visitors and prospects can inspect the source, open DevTools (`F12`), or scan `teamdontpanic.eu` with [Vioro](https://vioro.io) to see realistic findings:

- Intentionally missing HTTP security headers (`Content-Security-Policy`, `Strict-Transport-Security`, `X-Content-Type-Options`, `Referrer-Policy`)
- Custom tongue-in-cheek HTTP headers (e.g., `X-Security-Strategy: Thoughts-And-Prayers`)
- Outdated, unused static frontend JavaScript libraries
- Exposed source maps and HTML/console DevTools Easter eggs
- Intentionally weak or missing DNS email authentication (`SPF` / `DMARC`)

## Safety Boundary

This is **not** an exploitable pentest lab (such as OWASP Juice Shop):

- Purely static site — no backend, no database, no user accounts, no real exploitable endpoints.
- No real credentials, API keys, or personal data. Any tokens shown in source are clearly synthetic demo values.

## Deployment

Static files in this repository are designed to deploy automatically to `https://teamdontpanic.eu` (via Plesk Git webhook, GitHub Actions SFTP/FTPS, or static edge hosting with custom header support).
