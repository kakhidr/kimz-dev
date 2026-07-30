# KiMZ.Dev — Personal Brand & Training Website

> **Live:** [brave-sea-000870403.7.azurestaticapps.net](https://brave-sea-000870403.7.azurestaticapps.net)

A single-page portfolio and training website for **Karim Khidr (KiMZ)** — AI & Cybersecurity trainer, Senior Engineer, and creator of Warshet KiMZ (ورشة كيمز).

---

## Tech Stack

| Layer | Technology |
|-------|-----------|
| **Frontend** | HTML, CSS, vanilla JavaScript — no frameworks, no required build step |
| **Design** | Cinematic gold-on-charcoal glassmorphism system — homepage: `css/kimz.css` + `js/kimz.js`; Clark/Colorlib (CC BY 3.0) retained for blog & privacy subpages |
| **Hosting** | Azure Static Web Apps (Free tier) |
| **Source** | GitHub (public repo) |
| **Domain** | kimz.dev (planned) |
| **i18n** | Bilingual EN/AR toggle (localStorage-persisted) |
| **SEO** | Structured data (JSON-LD), Open Graph, Twitter Cards |
| **External** | Google Fonts, Web3Forms, and hCaptcha (runtime dependencies) |

## Features

- 🎬 **Cinematic Hero** — Glassmorphism "at a glance" stat panel, animated warm ember motif, gradient headline
- 👤 **About** — Bio with a single circular amber-framed photo placeholder + experience counter
- 🗓️ **Experience** — Two-column timeline: career (Microsoft, Orange, Alexandria) + education & research (MSc First-Class, certifications, Warshet KiMZ)
- 🎓 **Training** — Curated preview of real delivered programmes (AI, AI security, cyber, schools, train-the-trainer) + custom-programme CTA
- 📊 **Skills** — Evidence-based levels with animated proficiency bars
- 🛤️ **Pathways** — Dedicated entry points for Students, Universities, and Organisations
- ✅ **Why Learn With Karim** — 4 evidence-backed credibility pillars
- 📬 **Contact** — Validated Web3Forms submission, hCaptcha protection, accessible custom dropdown, and email notifications
- 🌐 **Bilingual** — Full EN/AR toggle with RTL mirroring (localStorage-persisted)
- ⚡ **Performance** — No frameworks, no build step, Google Fonts only
- ♿ **Accessibility** — Skip link, `:focus-visible`, `prefers-reduced-motion`, ARIA, accessible custom select
- 🔒 **Security** — Security headers (X-Content-Type-Options, X-Frame-Options, Permissions-Policy, Referrer-Policy)
- 🧭 **SEO** — Sitemap, robots.txt, structured data, canonical URLs, OG/Twitter meta
- ✍️ **Blog** — Standalone blog page (`blog.html`)

## Brand Palette

| Token | Value | Usage |
|-------|-------|-------|
| `--gold` | `#D89D2A` | Primary accent, headings, CTAs |
| `--bg` | `#1A1A1A` | Main background |
| `--text` | `#F5F5F5` | Body text |
| `--gold-dim` | `#b8860b` | Borders, secondary accent |
| Font (EN) | Poppins | All English text |
| Font (AR) | Cairo | Arabic text, taglines |

## Project Structure

```
kimz-dev/
├── index.html                 # Main single-page site
├── blog.html                  # Standalone blog listing
├── privacy.html               # Privacy policy
├── 404.html                   # Custom error page
├── favicon.svg                # SVG favicon (amber K on charcoal)
├── favicon.ico                # ICO multi-size (16/32/48px)
├── apple-touch-icon.png       # iOS bookmark icon (180px)
├── robots.txt                 # Search engine crawl directives
├── sitemap.xml                # XML sitemap (3 URLs)
├── site.webmanifest           # PWA manifest
├── css/
│   ├── kimz.css              # Homepage design system — cinematic gold glassmorphism
│   └── clark.css             # Legacy system (blog, privacy, 404)
├── js/
│   ├── kimz.js               # Homepage: nav, reveal, i18n, custom select, embers
│   └── clark.js              # Legacy: slider, i18n, a11y (blog, privacy, 404)
├── assets/
│   └── img/
│       └── optimized/         # WebP + PNG fallbacks (production-ready)
│           ├── avatar-night.webp
│           ├── avatar-warm.webp
│           ├── avatar-vector.webp
│           ├── hero-bg.webp
│           └── banner-youtube.webp
├── staticwebapp.config.json   # Azure SWA routing + security headers + 404 fallback
├── .github/
│   └── workflows/
│       └── quality.yml        # CI: HTMLHint, ESLint, Stylelint, Lychee
├── PROMPT.md                  # Versioned build prompt for AI assistants
├── CHANGELOG.md               # Version history
└── README.md                  # This file
```

> **Note:** Legacy files (old multi-page HTML, `css/style.css`, `js/main.js`) were removed in v2.1.
> Git history retains them if needed for reference.

## Deployment

### Azure Static Web Apps

```bash
# Get deployment token
az staticwebapp secrets list --name kimz-dev --resource-group karim-profile-rg --query "properties.apiKey" -o tsv

# Deploy (using StaticSitesClient directly, skip build)
StaticSitesClient.exe upload --app ./kimz-dev --outputLocation ./kimz-dev --apiToken <TOKEN> --skipAppBuild true
```

### Local preview

Just open `index.html` in a browser — no build step needed.

```bash
# Or use any static server
npx serve .
# or
python -m http.server 8000
```

## Accessibility

The site is designed toward WCAG 2.1/2.2 AA principles. Automated checks and manual keyboard, screen-reader and contrast testing are required before claiming conformance.

Current implementations:

- Skip-to-content link (targets `<main id="main-content">`)
- `:focus-visible` outlines on all interactive elements (2px amber)
- `prefers-reduced-motion` disables all transitions/animations AND stops hero auto-rotation
- Progressive enhancement — `.js` class on `<html>`, animations only apply when JS loads
- Mobile nav SVG icons with `aria-expanded`, `aria-controls`, `aria-hidden`, Escape closes
- Hero slider dots are `<button>` elements with `aria-label` and `aria-current`
- Pause/play button for hero slider; stops permanently after direct dot interaction
- Inactive slides use `visibility: hidden` and `pointer-events: none`
- Visible form labels on all inputs
- Semantic HTML — `<main>`, `<nav>`, `<section>`, `<footer>` landmark regions

## Content Governance

Courses, projects, case studies and blog articles remain placeholders until
reviewed and approved by the site owner. Contributors and AI coding assistants
must not invent or publish missing content. New content should be added only
after factual, confidentiality and quality review.

## Contact Form

The contact form submits securely to Web3Forms and notifies `hello.kimzdev@gmail.com`. It includes browser validation, a required enquiry category, hCaptcha protection, accessible status messages, and explicit success/error handling.

Web3Forms provides 250 monthly submissions and limited submission history on its free plan. Contact-form processing and hCaptcha are disclosed in `privacy.html`.

hCaptcha must also be enabled for the form in the Web3Forms dashboard; otherwise the service will not enforce CAPTCHA verification.

## Owner Validation Required

- Confirm Senior Service Engineer start year: 2023 or 2024 (currently 2024).
- Review and approve course content before publication.
- Review and approve project case studies before publication.
- Review and approve blog articles before publication.
- Confirm any future analytics implementation and privacy wording.

## License & Credits

- Website code: Personal project by Karim Khidr
- Design inspired by [Clark template](https://colorlib.com) (CC BY 3.0 — attribution in footer)
- Brand assets: Warshet KiMZ © 2026

---

*Built with GitHub Copilot CLI · Hosted on Azure Static Web Apps (Free tier)*
