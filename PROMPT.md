# Build Prompt — KiMZ.Dev Website

> **Version:** 2.5 — 7 August 2026
> Use this prompt with an AI coding assistant (GitHub Copilot, Claude, ChatGPT, etc.) to recreate or extend this website.

### Revision History

| Version | Date | Changes |
|---------|------|---------|
| 2.5 | 2026-08-07 | Bilingual **Experience timeline** (role titles, notes and the "Professional Skills" label now translate) plus an **icon-/markup-safe i18n pattern** (labels that sit beside an inline SVG, and mid-sentence emphasis, wrap each text run in its own `<span data-i18n>` so child markup survives the `textContent` swap); **accessibility** — desktop nav `aria-hidden` managed responsively (removed on desktop, applied only to the collapsed mobile panel, kept correct on resize) + a `<noscript>` fallback that forces `.reveal` content and skill-bar widths visible without JS; renamed **"Cloud & Azure" → "Cloud Computing"** (hero chip + skills bar, EN/AR); footer gains an **"Explore" nav column mirroring the header**; training footer **emphasises "90-minute briefings"** (bold gold) to spotlight short-format delivery; contact eyebrow spacing aligned with the other section headers |
| 2.4 | 2026-08-06 | Synced spec to the current site: homepage rebuilt on the bespoke **KiMZ** design system (`css/kimz.css` + `js/kimz.js`) with an embers-canvas hero + "At a glance" stats panel (Clark now powers only the blog/training subpages); standalone **training outline** pages in `training/` with `Course` JSON-LD; new **"Agentic AI in 90 Minutes"** short-format programme + flexible-formats footer line; "Professional Skills" timeline chip cloud; tighter section rhythm + scroll-cue fix. **Security hardening** (Content-Security-Policy + hardened headers in `staticwebapp.config.json`, `/*.md` → 404 so repo docs aren't served, CI `permissions: contents: read`, Permissions-Policy incl. `payment`/`usb`). **PR-based deploy workflow** (feature branch → PR → squash-merge → auto-deploy) |
| 2.3 | 2026-07-31 | Functional blog (first article + reusable template in `blog/`), homepage Blog nav/footer links, post media support (images, figures, inline SVG, 16:9 YouTube embeds), blog nav/language bug fixes |
| 2.2 | 2026-07-30 | Functional Web3Forms contact form, hCaptcha protection, business Gmail address, privacy wording updated |
| 2.1 | 2026-06-19 | Repo cleanup, inline handlers removed, hero dots as buttons, SVG hamburger, pause/play, GitHub Actions CI, SWA 404 fix, placeholder policy added |
| 2.0 | 2026-06-19 | Audience pathways, credibility section, accessibility (skip link, focus-visible, reduced-motion, progressive enhancement), SEO platform files, bilingual expansion, contact form expansion |
| 1.2 | 2026-06-18 | README + PROMPT documentation added |
| 1.1 | 2026-06-18 | Optimized images, hero backgrounds |
| 1.0 | 2026-06-17 | Initial Clark single-page build |

---

## Prompt

Build me a single-page portfolio and training website with the following specifications:

### Identity

- **Brand:** KiMZ.Dev (ورشة كيمز — Warshet KiMZ)
- **Owner:** Karim Khidr — AI & Cybersecurity Trainer, Senior Engineer, 20+ years in tech
- **Tagline (AR):** مساحة للتجربة والتعلّم
- **Tagline (EN):** Learn. Build. Secure.

### Design System

- **Design systems:** the **homepage** runs on a bespoke **KiMZ** system (`css/kimz.css` + `js/kimz.js`); the **blog and training-outline** subpages reuse a **Clark**-derived system (`css/clark.css` + `js/clark.js`, Clark by Colorlib). Both share the palette, fonts and inline-SVG icon style below
- **Color palette:**
  - Primary: Amber Gold `#D89D2A`
  - Background: Dark Charcoal `#1A1A1A`
  - Text: Soft White `#F5F5F5`
  - Secondary surfaces: `#242424`, `#333333`
  - Accent dim: `#b8860b`
  - Accent bright: `#f0b840`
- **Fonts:** Poppins (English), Cairo (Arabic) — loaded via `<link>` in `<head>`, NOT `@import`
- **Style:** Premium, minimal, cinematic, dark theme, creator-focused
- **Icons:** Custom inline SVG only — no emoji, no icon fonts
- **No frameworks:** No JavaScript frameworks or build dependencies (Google Fonts is an external runtime dependency loaded via CDN)

### Sections (single-page, scroll-based navigation)

Nav order: **Home · About · Experience · Training · Skills · Blog · Contact.**

1. **Navbar** — Fixed, transparent → solid on scroll. Brand "KiMZ.Dev" top-left. Scroll-spy highlights the active section. Language toggle button ("ع" ↔ "EN"). Mobile hamburger with ARIA attributes (`aria-expanded`, `aria-controls`, `aria-hidden`), Escape key to close.

2. **Hero** (`#home`) — Full-height single view (no slider). Animated ember particles on a `<canvas id="embers">` plus soft glow blobs and a faint grid overlay (all `aria-hidden`, suppressed under `prefers-reduced-motion`). **Left:** eyebrow ("Karim Khidr · AI & Cybersecurity Trainer"), headline "Turning complex technology into *practical skills*.", lede, tagline "Learn. Build. Secure.", two CTAs ("Explore training" → `#training`; "Watch on YouTube"), and a row of meta chips (AI · Cybersecurity · Cloud Computing · Bilingual EN/AR · Dublin · Remote). **Right:** an **"At a glance"** glass panel with four count-up stats — 20+ Years in tech, 1st First-Class MSc, 6+ Programmes delivered, EN·AR Bilingual delivery — plus an availability pill ("Available for new training"). A scroll cue sits at the bottom.

3. **About** (`#about`) — Two-column: framed portrait with a floating "20+ Years" badge (left) + bio (right): eyebrow, "An engineer who teaches — not just talks", lede, a supporting paragraph, and chips (Dublin, Ireland · Arabic·English · First-Class Honours MSc). Animated 20+ counter.

4. **Experience** (`#experience`) — Balanced two-column timeline:
   - **Career:** three Microsoft roles — Senior Service Engineer (2024–present), Service Engineer II (2020–2024), Service Engineer (2017–2020) — then Orange Business Services (2007–2017) and Alexandria University, Technical Instructor (2005–2007)
   - **Education & Research:** MSc Cybersecurity, Trust & Privacy (2023, First-Class Honours, 82% overall / 91% dissertation on adversarial ML in intrusion detection); BEng Electronics & Communications; and a **"Professional Skills"** entry ("A current, hands-on skillset") shown as a chip cloud of ~10 named skills — Prompt Engineering, Responsible AI, Agentic AI Solutions, Copilot & Agents, Microsoft Azure, DevOps, Cloud Computing, Workflow Automation, ITIL Service Management, Leadership Principles
   - **No "GPA"** — use "overall result: 82%"

5. **Training** (`#training`) — Six programme cards ("Programmes I've designed & delivered") in a responsive grid; each has an SVG icon, a category tag, a title, a description, and a **"View outline →"** link to a standalone page in `training/`:
   - Securing Agentic AI Systems (AI Security)
   - AI Foundations for Business Leaders (Leadership)
   - AI-Powered Business Process Automation (Automation)
   - Cyber Career Kickstart — AI Integrated (Careers)
   - CyberSmart Camp (Schools)
   - Agentic AI in 90 Minutes (Short Format) — flagship short/briefing format
   - A footer line offers custom corporate & university programmes "in flexible formats, from **90-minute briefings** to multi-day bootcamps" — with **"90-minute briefings" emphasised in bold gold** to spotlight short-format delivery — and a "Request a custom program" CTA

6. **Why Learn** (`#why`) — 4-card grid ("Training you can trust"): Real-world engineering, Proven research, Bilingual delivery, Active practitioner.

7. **Skills** (`#skills`) — Six proficiency bars ("Evidence-based expertise", "levels rated honestly"), each with a plain-language level label that animates its width in on scroll:
   - AI & Automation → "Advanced"
   - Cybersecurity → "Strong Applied"
   - Cloud Computing → "Advanced · 7+ yrs"
   - Incident Management → "Advanced"
   - Leadership & Training → "Strong Applied"
   - Technical Writing & Research → "Applied"

8. **Pathways** (`#pathways`) — 3-card grid ("A path for every audience"): Students & individuals (→ YouTube), Universities (→ plan a lecture), Organisations (→ request a program). Each card: number key, heading, description, CTA link.

9. **Contact** (`#contact`) — Two-column: info list (left) + Web3Forms form (right)
    - Info: Location (Dublin), Email, LinkedIn, YouTube
    - Form: Name, Organisation, Email, Enquiry Type dropdown, Message, Submit
    - Enquiry types (8): University lecture / guest session, University curriculum / workshop, Corporate team training, Executive / leadership AI briefing, Schools / youth programme, Train-the-trainer, Speaking / podcast, Something else
    - Submits to Web3Forms (Free) and sends notifications to the business inbox
    - Required browser validation, hCaptcha protection, accessible success/error messages
    - Visible `<label>` above every input

10. **Footer** — Brand "KiMZ.Dev", Arabic tagline, an **"Explore" nav column that mirrors the header** (Home · About · Experience · Training · Skills · Blog · Contact), social SVG icons (YouTube, Instagram, LinkedIn, Email), copyright ("© 2026 KiMZ.Dev · Karim Khidr · Privacy"), and the employer disclaimer.

> **Retired sections:** the earlier standalone **Projects** grid and the on-homepage **Blog preview** section have been removed — Projects is gone, and the Blog now lives on its own page reached from the navbar and footer.

### Bilingual (i18n) System

- Language toggle button in navbar (no inline handlers — `addEventListener` only)
- Stores preference in `localStorage` key `kimz-lang`
- All translatable elements have `data-i18n="section.key"` attributes
- **Icon-/markup-safe translation** — the homepage engine applies text via `textContent`, so any translated element that also holds child markup wraps its text in an inner `<span data-i18n>` with the markup as a sibling: e.g. the hero CTAs (SVG arrow/play icon preserved) and the training footer's emphasised run (one `data-i18n` key per text segment so the inline `<strong>` survives the language swap)
- Full EN and AR translation objects in JavaScript
- AR mode: sets `document.documentElement.lang` and `document.documentElement.dir`
- Dropdown options translated on language switch
- Translations cover: navbar, hero (copy, meta chips, "At a glance" stats), about, experience timeline (role titles, notes and the "Professional Skills" label), training cards, why-learn, skills, pathways, contact (incl. dropdown options), footer (Explore nav + disclaimer); subpage nav/footer chrome is bilingual via `js/clark.js`

### Accessibility (WCAG 2.1/2.2 AA principles)

- **Skip-to-content** link targets `<main id="main">`
- **`:focus-visible`** outlines on all interactive elements (2px amber)
- **`prefers-reduced-motion`** disables transitions/animations, halts the hero ember canvas, and reveals scroll-in content immediately
- **Progressive enhancement** — `.js` class on `<html>`; scroll-reveal and count-up effects only apply when JS loads (content is fully visible without JS)
- **No inline event handlers** — all interactions via `addEventListener` (`js/kimz.js` on the homepage, `js/clark.js` on subpages)
- **Responsive nav semantics** — SVG hamburger/close icons, `aria-expanded`, `aria-controls`; `aria-hidden` reflects the collapsed **mobile** panel's open/closed state and is **removed on desktop** (menu always visible), kept correct across viewport resizes via `matchMedia`; Escape closes nav and returns focus
- **Decorative layers** — hero canvas, glow blobs and grid overlay are `aria-hidden`
- **Reveal-on-scroll** — `.reveal` elements fade/slide in via IntersectionObserver, with a **`<noscript>` fallback** that forces `.reveal` content and skill-bar widths visible when JavaScript is disabled
- **Visible labels** on all form inputs
- **Semantic HTML** — `<main>`, `<nav>`, `<section>`, `<footer>` landmark regions

### SEO & Platform Files

- `robots.txt` — Allow all, reference sitemap
- `sitemap.xml` — All public URLs (index, blog + articles, six training outlines, privacy)
- `site.webmanifest` — PWA-ready with brand colors and icons
- `404.html` — Styled custom error page
- `privacy.html` — Static privacy policy covering contact-form processing, hCaptcha, Google Fonts, and Azure hosting
- `staticwebapp.config.json` — Content-Security-Policy + hardened security headers, `/*.md` → 404 (repo docs never served), navigation fallback + custom 404 override
- Structured data (JSON-LD): `ProfessionalService` on the homepage, `Course` on training outlines, `BlogPosting` on articles
- Open Graph + Twitter Card meta tags
- Canonical URLs on all pages
- `<meta name="theme-color" content="#D89D2A">`

### Security Hardening

- **Content-Security-Policy** in `staticwebapp.config.json`: `default-src 'self'` with explicit allowances only for the runtime dependencies — Google Fonts (`style-src`/`font-src`), the Web3Forms API (`connect-src`/`form-action`), and hCaptcha (`script-src`/`frame-src`/`connect-src`); `object-src`, `base-uri` and `frame-ancestors` locked to `'none'`
- **Security headers:** `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`, and a `Permissions-Policy` disabling `camera`, `microphone`, `geolocation`, `payment` and `usb`
- **`/*.md` is rewritten to the branded `404.html` page** so repository source docs (README, PROMPT, CHANGELOG) are never served from the live site — the request resolves to the 404 page rather than the document body
- **Least-privilege CI:** both GitHub Actions workflows declare `permissions: contents: read` — no write token in the deploy or quality pipelines

### Animations & Interactions

- **Scroll spy:** Highlights active nav link based on scroll position
- **Navbar shrink:** Reduces padding and adds a solid background on scroll
- **Hero embers:** Lightweight particle animation on `<canvas id="embers">` (paused under `prefers-reduced-motion`)
- **Reveal on scroll:** Elements with `.reveal` (plus `.d1`/`.d2`/`.d3` stagger delays) fade in + slide up when entering the viewport (IntersectionObserver), only when JS is loaded (`.js` class present)
- **Skill bars:** Animate their width (`--w`) in on scroll
- **Counters:** `data-count` numbers animate from 0 to target on scroll (e.g. 20+, 6+)
- **Section rhythm:** `.eyebrow` + heading pattern per section; alternating tinted sections (`.section-tint`) and a shared spacing scale keep the page reading as one connected flow

### Blog (`blog.html` + `blog/`)

- Same navbar (links back to `index.html#section`) and Clark design system (clark.css + clark.js)
- Section heading with big-text background; blog cards with SVG icons (same inline-SVG icon style as the rest of the site)
- `blog.html` is the **listing**: one linked article card plus "coming soon" placeholders
- Each article is a **standalone HTML file in `blog/`** (e.g. `blog/ai-assisted-workflows.html`), styled by the `.post-*` prose rules in `clark.css`, with full meta / Open Graph / JSON-LD and a `dir="ltr"` body so the AR toggle only re-flows the nav/footer chrome, not the English prose
- The first article doubles as a **reusable template** — copy it to a new slug, update the meta and body, then add a linked card in `blog.html`
- **Media support** (no build step, no cost): links, images via `<figure>`/`<figcaption>`, inline SVG diagrams, and responsive 16:9 YouTube embeds (`.post-embed`); post images live in `assets/img/blog/`
- **Homepage discoverability** — a Blog link in both the navbar and footer (bilingual EN/AR)
- Subscribe CTA replaced with "Follow on LinkedIn / Subscribe on YouTube" links; same footer with disclaimer

### Training Outlines (`training/`)

- Every course card on the homepage links to a **standalone outline page** in `training/` (e.g. `training/agentic-ai-90.html`), built on the same `.post-*` prose rules and subpage design system as the blog (`css/clark.css` + `js/clark.js`), with a `dir="ltr"` body so the AR toggle only re-flows the nav/footer chrome
- Each outline carries full meta / Open Graph, a `Course` JSON-LD block (`name`, `description`, `provider` = KiMZ.Dev, `instructor` = Karim Khidr), an **audience → outcomes → module/agenda breakdown → how it's delivered** structure, and a "← Back to all programmes" link to `index.html#training`
- Formats span full multi-session programmes and a short **"Agentic AI in 90 Minutes"** briefing — reinforcing that delivery ranges from 90-minute sessions to multi-day bootcamps
- Any outline doubles as a reusable template — copy it to a new slug, update the meta / JSON-LD / body, add a `.course-link` card in the Training section of `index.html`, and add the URL to `sitemap.xml`

### Favicon

- Amber gold letter "K" on dark charcoal rounded rectangle
- Formats: SVG (scalable), ICO (16/32/48px), Apple Touch Icon (180px PNG)

### Image Optimization

- All images in `assets/img/optimized/` as WebP (primary) + PNG (fallback)
- Avatar images: 400×400px, ~20KB WebP
- Hero background: 1920×1080 max, ~60KB WebP
- Banner: 1200×400 max, ~44KB WebP
- Use `loading="lazy"` on non-critical images
- Explicit `width` and `height` attributes on all `<img>` tags (prevents CLS)

### Hosting & Deployment

- Azure Static Web Apps (Free tier)
- No build step — `--skipAppBuild true`
- **Deploys via GitHub Actions on push to `main`; changes land through pull requests** (feature branch → PR → squash-merge → auto-deploy on `main`), not direct pushes
- Two workflows — a **Quality Checks** job (HTMLHint, `node --check`, Stylelint) and the **Azure Static Web Apps** deploy — both scoped to least-privilege `permissions: contents: read`
- `staticwebapp.config.json` provides routing, CSP + security headers, `/*.md` → 404, navigation fallback and the custom 404
- Also works on any static host: GitHub Pages, Netlify, Vercel

### Content Rules

- No internal/confidential company references
- No emoji as icons (use SVG)
- No fabricated content — use placeholders where user hasn't provided material
- Employer disclaimer in footer: "Views expressed are personal..."
- Accessibility: designed toward WCAG 2.1/2.2 AA principles, subject to automated and manual testing
- Responsive: mobile-first with breakpoints at 768px, 992px, 1200px
- Colorlib attribution (CC BY 3.0) applies to the Clark-derived blog/training subpage styles
- All external links must have `rel="noopener noreferrer"`

### Content Placeholder Policy

The six **training programmes** and their outline pages are real, owner-approved
content. Any *additional* case studies, project write-ups or blog articles remain
placeholders until reviewed and approved by the site owner — AI coding assistants
must not invent or publish missing content.

### Owner Validation Notes

- TODO(owner): Confirm whether Senior Service Engineer began in 2023 or 2024 (currently set to 2024).
- Review and approve any new blog articles before publication.

---

## File Output Expected

```
index.html                  (~36KB) — Homepage (KiMZ design system)
blog.html                   (~10KB) — Blog listing page
blog/*.html                 (~14KB) — One standalone article per file (first: ai-assisted-workflows.html)
training/*.html             (~11KB) — One standalone course outline per programme (Course JSON-LD)
privacy.html                (~4KB)  — Privacy policy
404.html                    (~1KB)  — Custom error page
css/kimz.css                (~29KB) — Homepage design system
css/clark.css               (~25KB) — Blog + training subpage design system
js/kimz.js                  (~27KB) — Homepage interactions, i18n, a11y
js/clark.js                 (~25KB) — Subpage interactions, i18n, a11y
favicon.svg                 (<1KB)  — SVG favicon
robots.txt                  (<1KB)  — Crawl directives
sitemap.xml                 (~1KB)  — XML sitemap
site.webmanifest            (<1KB)  — PWA manifest
staticwebapp.config.json    (~1KB)  — Azure SWA config: CSP, security headers, md-404, custom 404
```

## Social Links

- YouTube: https://youtube.com/@warshetkimz
- Instagram: https://instagram.com/warshetkimz
- LinkedIn: https://linkedin.com/in/karim-khidr-39a57123
- Email: hello.kimzdev@gmail.com
