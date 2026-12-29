# AegisCloud

Marketing website for a fictional AI-powered cloud security company, built as a portfolio project. Company names, quotes, figures and dashboard data are invented.

**Live site:** https://aegiscloud-snowy.vercel.app

## Features

- Responsive pages: Home, Platform, Solutions, Resources, About, Contact, Privacy and Terms
- Interactive Three.js hero with mouse response, a WebGL fallback and reduced-motion support
- GSAP entrance and scroll animations
- Demo booking form validated in the browser and on the server
- Sanity CMS with block-based pages and Next.js Draft Mode preview
- Google Analytics 4 `generate_lead` event, loaded only after consent
- Clickjacking and Cross-Origin-Opener-Policy headers
- Sitemap, robots rules and social preview image

## Tech stack

Next.js 16, TypeScript, Tailwind CSS 4, GSAP, React Three Fiber, Sanity, React Hook Form, Zod, Vercel

## Setup

Requires Node.js 24 (the version used to build this).

```bash
git clone https://github.com/DannyphantomX2/aegiscloud.git
cd aegiscloud
npm install
npm run dev
```

### Environment variables (`.env.local`)

| Name | Purpose |
|---|---|
| `NEXT_PUBLIC_SANITY_PROJECT_ID` | Sanity project ID |
| `SANITY_API_READ_TOKEN` | Viewer token for reading drafts (keep secret) |
| `DRAFT_SECRET` | Protects the preview link (keep secret) |
| `NEXT_PUBLIC_GA_ID` | Google Analytics measurement ID |

### Sanity Studio

```bash
cd studio
npm install
npm run dev
```

Published pages appear at `/p/<slug>`. Preview drafts with `/api/draft?secret=<DRAFT_SECRET>&slug=<slug>` and leave preview with `/api/draft/disable`.

## Animation notes

- Animations use `useGSAP`, which cleans them up when components unmount.
- `gsap.matchMedia` skips GSAP motion for reduced-motion users.
- The 3D scene loads separately, uses fewer particles on small screens and stops rendering when out of view.

## Lighthouse (PageSpeed Insights, home page)

| Category | Desktop | Mobile |
|---|---|---|
| Performance | 94 | 96 |
| Accessibility | 100 | 100 |
| Best Practices | 100 | 100 |
| SEO | 100 | 100 |

Desktop was measured on 28 December 2026, before the CMS and analytics changes.

## Screenshots

![Desktop home](screenshots/desktop.png)
![Mobile home](screenshots/mobile.png)
![Lighthouse desktop](screenshots/lighthouse-desktop.png)
![Lighthouse mobile](screenshots/lighthouse-mobile.png)

## Known limitations

- Demo requests are not delivered or stored. Only company size and area of interest are logged.
- The Content-Security-Policy restricts framing only, not scripts.
- The preview secret is passed in the URL, so treat preview links as private.
- `npm audit` reported vulnerabilities in the Studio dependencies that are not yet reviewed.
- The form has no spam protection or rate limiting.

## Future improvements

Email delivery for demo requests, spam protection, a stricter CSP and automated tests.
