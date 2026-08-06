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
- 🎓 **Training** — Curated preview of real delivered programmes (AI, AI security, cyber, schools, short formats) + custom-programme CTA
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
├── blog.html                  # Blog listing (links to articles in blog/)
├── blog/                      # Blog articles — one static HTML file per post
│   └── ai-assisted-workflows.html
├── training/                  # Course outline pages — one static HTML file per programme
│   ├── securing-agentic-ai.html
│   ├── ai-foundations-business-leaders.html
│   ├── ai-process-automation.html
│   ├── cyber-career-kickstart.html
│   ├── cybersmart-camp.html
│   └── agentic-ai-90.html
├── privacy.html               # Privacy policy
├── 404.html                   # Custom error page
├── favicon.svg                # SVG favicon (amber K on charcoal)
├── favicon.ico                # ICO multi-size (16/32/48px)
├── apple-touch-icon.png       # iOS bookmark icon (180px)
├── robots.txt                 # Search engine crawl directives
├── sitemap.xml                # XML sitemap (10 URLs)
├── site.webmanifest           # PWA manifest
├── css/
│   ├── kimz.css              # Homepage design system — cinematic gold glassmorphism
│   └── clark.css             # Legacy system (blog, training, privacy, 404)
├── js/
│   ├── kimz.js               # Homepage: nav, reveal, i18n, custom select, embers
│   └── clark.js              # Legacy: slider, i18n, a11y (blog, training, privacy, 404)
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

## Blog

The blog is plain static HTML — no build step, no database, no cost. The listing lives in
`blog.html`; each article is a standalone file in `blog/` styled by the `.post` rules in `css/clark.css`.

**To add a new post:**

1. Copy `blog/ai-assisted-workflows.html` to `blog/<your-slug>.html`.
2. Update the `<title>`, `<meta name="description">`, `<link rel="canonical">`, the Open Graph
   tags, and the JSON-LD `headline` / `datePublished`.
3. Replace the `<h1>`, the `.post-meta` line (date · reading time · tags) and the `.post-body`
   content. Write normal HTML (`<h2>`, `<p>`, `<ul>`, `<blockquote>`) — no classes needed.
4. In `blog.html`, copy the first `.blog-card` (the linked one) and update its title, meta and
   `href` to point at your new file. Remove a `.is-soon` placeholder if you like.
5. Commit on a feature branch, open a pull request, and merge — GitHub Actions deploys `main` automatically.

Article bodies are English for now; the nav/footer chrome stays bilingual (EN/AR) via `js/clark.js`.
Keep `dir="ltr"` on the `<article>` so switching to Arabic only re-flows the chrome, not the prose.

### Adding media to a post

Posts are plain HTML, so links, images, video embeds and downloadable files all work — no
plugins, no cost. Drop these inside the `.post-body`; styling (responsive sizing, rounded
corners, 16:9 video) is handled by the `.post-*` rules in `css/clark.css`.

**Link:**
```html
<a href="https://example.com" target="_blank" rel="noopener noreferrer">link text</a>
```

**Image (put the file in `assets/img/blog/`):**
```html
<figure>
  <img src="../assets/img/blog/my-photo.jpg" alt="What the image shows"
       loading="lazy" width="1200" height="675">
  <figcaption>Optional caption.</figcaption>
</figure>
```

**Embedded YouTube video** (responsive 16:9; `-nocookie` is the privacy-friendly domain):
```html
<div class="post-embed">
  <iframe src="https://www.youtube-nocookie.com/embed/VIDEO_ID"
          title="Video title" loading="lazy"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
          allowfullscreen></iframe>
</div>
```
Replace `VIDEO_ID` with the part after `watch?v=` in the video URL.
> If you embed videos, add a one-line YouTube-embed note to `privacy.html` (embeds can set cookies).

**Downloadable file (e.g. a PDF in `assets/`):**
```html
<a href="../assets/slides.pdf" download>Download the slides (PDF)</a>
```

## Training outlines

Each training programme on the homepage links to a standalone outline page in `training/`,
built on the same `.post` styles as the blog (`css/clark.css`, `js/clark.js`). The pages are
KiMZ-branded summaries — audience, learning outcomes, module breakdown, format — with a
`Course` JSON-LD block and a link back to `index.html#training`.

**To add or edit an outline:**

1. Copy an existing file in `training/` (e.g. `securing-agentic-ai.html`) to `training/<slug>.html`.
2. Update the `<title>`, `<meta name="description">`, `<link rel="canonical">`, the Open Graph
   tags, and the JSON-LD `name` / `description`.
3. Replace the `<h1>`, the `.post-meta` line (category · format · audience) and the `.post-body`
   content (`<h2>` / `<h3>` / `<p>` / `<ul>`).
4. On the homepage, add a `.course-link` (`View outline →`) inside the matching `.course-card`
   in the Training section of `index.html`, and add the URL to `sitemap.xml`.
5. Commit on a feature branch, open a pull request, and merge — GitHub Actions deploys `main` automatically.

The `View outline` label is bilingual (EN/AR) via the `tc.outline` key in `js/kimz.js`.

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
