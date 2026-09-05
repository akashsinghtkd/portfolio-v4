# Akash Singh — Portfolio

Personal portfolio and CV site for a Senior Full Stack Developer & Tech Lead.
Built with Next.js 16 (App Router), React 19, Tailwind CSS v4, Framer Motion,
GSAP and react-three-fiber.

## Getting started

```bash
npm install
cp .env.example .env.local   # optional — see Environment below
npm run dev                  # http://localhost:3000
```

```bash
npm run build && npm start   # production build
npm run lint
```

## Architecture

```
src/
  app/
    layout.tsx        Metadata, Person JSON-LD, skip link, no-JS fallback
    page.tsx          Server Component — all content ships in the initial HTML
    sitemap.ts        /sitemap.xml
    robots.ts         /robots.txt
    api/contact/      Contact form endpoint (validation, honeypot, rate limit)
    globals.css       Design tokens, component classes, reduced-motion rules
  components/
    SiteChrome.tsx    Decorative layer: preloader, cursor, grain, particles
    ...               One component per page section
  lib/
    data.ts           Single source of truth for all content
    site.ts           Canonical URL resolution
```

Two rules keep this maintainable:

1. **Content lives in `src/lib/data.ts`.** Nothing else hardcodes copy, links or
   project details. Update the CV, update that file.
2. **Content is server-rendered; effects are not.** `page.tsx` is a Server
   Component so search engines, LLM crawlers and link previews read the full
   page without running JavaScript. Everything decorative sits in `SiteChrome`,
   which never gates the content — the preloader is an overlay, not a switch.

## Environment

| Variable | Required | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | no | Canonical URL. Inferred from `VERCEL_PROJECT_PRODUCTION_URL` on Vercel. |
| `RESEND_API_KEY` | no | Enables real delivery for the contact form. |
| `CONTACT_FROM_EMAIL` | no | Verified sender address for Resend. |

Without `RESEND_API_KEY` the contact endpoint returns `503 not_configured` and
the form falls back to opening the visitor's mail client — it never pretends a
message was delivered.

## Accessibility & motion

- Skip-to-content link, labelled controls, visible focus rings.
- `prefers-reduced-motion` disables the preloader, custom cursor, particle
  canvas, film grain and the hero's split-text reveal.
- The 3D canvas and audio toggle never load on mobile.
- A `no-js` class on `<html>` (removed by an inline script) forces entry
  animations visible for visitors without JavaScript.

## Deployment

Deploys to Vercel with no configuration. Set `NEXT_PUBLIC_SITE_URL` once a
custom domain is attached so canonical URLs, `robots.txt` and `sitemap.xml`
point at the real host.
