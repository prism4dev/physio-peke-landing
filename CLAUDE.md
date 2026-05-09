# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Commands

All commands run from `physiopeke/` (the project root where `package.json` lives).

```bash
npm run dev       # Start dev server with HMR
npm run build     # Production build → dist/
npm run preview   # Serve the production build locally
npm run lint      # ESLint (flat config, eslint.config.js)
```

## Architecture

**Physio Peke** is a single-page marketing/landing site for a pediatric physiotherapy clinic in Huancayo, Peru.

**Stack**: React 19 · Vite (Rolldown) · Tailwind CSS 4 · Framer Motion · React Helmet Async

### Page composition

`src/App.jsx` composes the full page in scroll order:

```
Navbar
Hero → Benefits → Services → BlogPromo → Process → Testimonials → Team → Contact
Footer
OfferPopup          ← fixed overlay, dismissed via sessionStorage
<motion.a>          ← fixed floating WhatsApp button
```

### Component map

```
src/
├── constants.js                   ← single source of truth: WhatsApp links, address, phone, SITE_URL
├── App.jsx                        ← root: Helmet (SEO/OG/Schema), page layout, floating WA button
├── index.css                      ← @theme brand color tokens, scroll globals
├── components/
│   ├── Logo.jsx                   ← reusable logo+wordmark (used by Navbar & Footer)
│   ├── FadeIn.jsx                 ← Framer Motion scroll-in wrapper; respects prefers-reduced-motion
│   ├── Navbar.jsx                 ← sticky nav, mobile hamburger menu, IntersectionObserver active link
│   ├── Hero.jsx                   ← LCP section; hero image has fetchpriority="high"
│   ├── Benefits.jsx               ← 4-card grid with per-color style lookup objects
│   ├── Services.jsx               ← 4 service cards; ServiceItem primitive defined above parent
│   ├── BlogPromo.jsx              ← promo banner; blog CTA is visually disabled (not yet live)
│   ├── Process.jsx                ← 4-step numbered process; stepStyles lookup
│   ├── Testimonials.jsx           ← TikTok embeds (lazy-loaded via IntersectionObserver) + text cards
│   ├── Team.jsx                   ← staff grid; ⚠️ placeholder data — needs real photos/names
│   ├── Contact.jsx                ← Google Maps iframe + contact cards; ContactCard above Contact
│   ├── Footer.jsx                 ← social links; uses Logo and TikTokIcon components
│   ├── OfferPopup.jsx             ← promotional modal; sessionStorage prevents repeat in same session
│   └── icons/
│       └── TikTokIcon.jsx         ← standalone SVG icon component
```

### Routing & state

No router — single scrollable page. All state is local:
- `Navbar`: `menuOpen` (mobile drawer) + `activeSection` (IntersectionObserver on 5 sections)
- `OfferPopup`: `isOpen` (gated by `sessionStorage.getItem('offer_dismissed')`)
- `Testimonials`: `tiktokVisible` (IntersectionObserver defers TikTok script load)

### Styling conventions

- Tailwind utility classes throughout; no CSS Modules.
- **Dynamic color classes must use complete string lookup objects**, not template literals (`` `bg-${color}-500` `` gets purged in production). See `Benefits.jsx:styles`, `Services.jsx:itemStyles`, `Process.jsx:stepStyles`, `Testimonials.jsx:testimonialStyles`, `Team.jsx:memberStyles`, `Contact.jsx:cardStyles` for the established pattern.
- Brand color tokens live in `src/index.css` under `@theme` (`--color-brand`, `--color-brand-dark`, `--color-cta-whatsapp`, `--color-accent`).
- Responsive breakpoints are mobile-first (`md:`, `lg:`).
- Rounded corners: `rounded-[2rem]` / `rounded-[2.5rem]` / `rounded-[3rem]` for cards and modals.

### Key integration points

- **WhatsApp**: all links and the phone number come from `src/constants.js` → `WHATSAPP_LINKS` and `WHATSAPP_NUMBER`. Never hardcode `wa.me/` URLs in components.
- **SEO**: `App.jsx` owns all `<Helmet>` tags — title, description, Open Graph, Twitter Card, canonical, and `MedicalClinic` Schema.org JSON-LD. Update `SITE_URL` in `constants.js` when the production domain is confirmed.
- **Sitemap / robots**: `public/sitemap.xml` and `public/robots.txt`. Update `<lastmod>` in the sitemap after content changes.
- **TikTok embeds**: script loads lazily in `Testimonials.jsx` only when the section enters the viewport (`rootMargin: 200px`). Do not move the script load back to an unconditional `useEffect`.
- **Google Maps**: `<iframe>` in `Contact.jsx`; `preconnect` hints for Maps domains are in `index.html`.
- **Hero image**: currently served from an external domain (`confiasalud.pe`). Should be migrated to `src/assets/` and the `<link rel="preload">` in `index.html` updated accordingly.

### Pending content (not code)

- `Team.jsx` → `staff` array has placeholder names and all three members use the same photo (`FisioKaren.webp`). Replace with real team data when available.
- `BlogPromo.jsx` → the blog CTA button is intentionally disabled. Enable it by replacing the `<div>` with an `<a href="...">` once the blog URL is live.
- `constants.js` → `SITE_URL` is set to `https://physiopeke.pe`. Verify this is the correct production domain.
- `public/sitemap.xml` → update `<lastmod>` after each content deployment.
