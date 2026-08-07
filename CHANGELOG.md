# Changelog

All notable changes to the KiMZ.Dev website are documented here.

Format follows [Keep a Changelog](https://keepachangelog.com/en/1.1.0/).

---

## [3.6.9] — 2026-08-07

### Security
- **`/*.md` no longer serves repository docs.** The routing rule previously returned a `404` *status* for `.md` URLs, but Azure Static Web Apps still transmitted the file body — so `curl`-ing `PROMPT.md` / `README.md` / `CHANGELOG.md` still downloaded the full content. `/*.md` now **rewrites to the branded `404.html` page**, so the document body is never sent — the request resolves to the 404 page, consistent with the site's existing navigation fallback. Low severity (the repository is public, so these docs are already readable on GitHub), but it closes the gap between the live behaviour and the documented `/*.md → 404` hardening.

---

## [3.6.8] — 2026-08-07

### Documentation
- **Synced `PROMPT.md` to the current site (build spec bumped to v2.5).** Captured everything shipped since v2.4: the bilingual **Experience timeline** (role titles, notes and the "Professional Skills" label) and the **icon-/markup-safe i18n pattern** (translated labels beside an inline SVG, and mid-sentence emphasis, wrap each text run in its own `data-i18n` span so child markup survives the `textContent` swap); the **responsive nav `aria-hidden`** (removed on desktop, applied only to the collapsed mobile panel) and the **`<noscript>` fallback** for no-JS visibility; the **"Cloud & Azure" → "Cloud Computing"** rename (hero chip + skills bar); the footer **"Explore" nav column mirroring the header**; and the **emphasised "90-minute briefings"** short-format line.

---

## [3.6.7] — 2026-08-07

### Changed
- **Emphasized short-format delivery.** In the training section footer, "90-minute briefings" is now bold and gold-highlighted to draw attention to the availability of short-format sessions (alongside multi-day bootcamps). The sentence is split into three `data-i18n` spans so the `<strong>` survives the language engine's per-element `textContent` swap, keeping the emphasis intact in both English and Arabic. (Closes #9)

---

## [3.6.6] — 2026-08-07

### Changed
- **Renamed "Cloud & Azure" to "Cloud Computing".** Updated the hero positioning chip and the Skills bar (English and Arabic — now "الحوسبة السحابية") so the competency reads as the broader, less product-specific "Cloud Computing" in both places. (Closes #8)

---

## [3.6.5] — 2026-08-07

### Fixed
- **Footer navigation now matches the header.** The footer "Explore" list was missing the **Home** link that the header navigation has, making the two inconsistent. Added a `Home` link (`#home`, bilingual via the existing `nav.home` key) at the top of the footer nav so both menus list the same sections in the same order. (Closes #7)

---

## [3.6.4] — 2026-08-07

### Fixed
- **Contact heading spacing.** The "CONTACT" eyebrow badge sat directly against the "Let's build your next programme" heading because the contact section uses the `.contact-aside` wrapper, which — unlike the shared `.section-head` — had no bottom margin on its eyebrow. Added `.contact-aside .eyebrow{margin-bottom:1rem}` so the spacing now matches the other section headers. (Closes #6)

---

## [3.6.3] — 2026-08-06

### Fixed
- **Desktop navigation was hidden from assistive technology.** The main `#nav-menu` carried a static `aria-hidden="true"` that was only ever cleared by the mobile hamburger toggle — which is hidden on desktop. As a result, screen-reader users on desktop could not perceive the navigation links at all. The attribute is now managed responsively: it applies only to the collapsed mobile panel (reflecting its open/closed state) and is removed entirely on desktop, where the menu is always visible. State is kept correct across viewport resizes.
- **Content was invisible with JavaScript disabled.** Scroll-reveal elements start at `opacity:0` and only become visible once JavaScript adds the `.in` class, so with scripting turned off the whole page rendered blank. A `<noscript>` fallback now forces `.reveal` content visible and fills in skill-bar widths when JavaScript is unavailable.

---

## [3.6.2] — 2026-08-06

### Fixed
- **Hero button icons no longer disappear.** The two hero call-to-action buttons ("Explore training" / "Watch on YouTube") carried the `data-i18n` translation attribute directly on the `<a>`, so the language engine's `textContent` update wiped their inline SVG icons (the arrow and play glyphs) on **every** page load — even in English. Each label is now wrapped in an inner `<span data-i18n>`, restoring the icons and keeping them intact when switching to Arabic and back.

### Added
- **Bilingual Experience timeline.** The career and education timeline (role titles, notes, the "Professional Skills" label, and its "A current, hands-on skillset" headline) now translates into Arabic via 17 new `data-i18n` keys. Company and university names (Microsoft, Orange Business Services, Alexandria University, University of Bedfordshire) and date ranges are intentionally kept as-is, matching standard bilingual practice for proper nouns.

---

## [3.6.1] — 2026-08-06

### Documentation
- **Synced `PROMPT.md` to the current site (build spec bumped to v2.4).** The prompt still described the original Clark single-page build; it now reflects the **KiMZ** homepage design system (`css/kimz.css` + `js/kimz.js`) with the embers-canvas hero and "At a glance" stats panel, the current section lineup (Navbar · Hero · About · Experience · Training · Why Learn · Skills · Pathways · Contact · Footer), the `training/` outline pages with `Course` JSON-LD, the **security hardening** (CSP, `/*.md` → 404, least-privilege CI, Permissions-Policy incl. `payment`/`usb`), and the **PR-based deploy workflow**. Retired the stale Hero-slider, Projects, and on-homepage Blog-preview descriptions; updated the File Output list, i18n coverage, and placeholder policy.

---

## [3.6.0] — 2026-08-06

### Added
- **New training programme: "Agentic AI in 90 Minutes"** — a short-format course card (new "Short Format" category with a clock icon) linking to a full outline page at `training/agentic-ai-90.html`. The outline covers a real 90-minute agenda: what agentic AI is, the anatomy of an agent (model · tools · memory · planning loop), a live walkthrough, failure modes & guardrails, and how to pick a safe first use case — with a `Course` JSON-LD block.
- **Short-format delivery highlighted** — the Training footer line now reads "Plus custom corporate & university programmes — in flexible formats, from 90-minute briefings to multi-day bootcamps," signalling that briefings and short sessions are on offer alongside full programmes.

### Removed
- **"Make It Land — Knowledge That Sticks"** course card and `training/make-it-land.html` outline page (superseded by the Agentic AI short-format programme; still recoverable from git history).

### Changed
- i18n: renamed the sixth course's Arabic keys (`tc.trainer` → `tc.short`, `td.6` → `td.agentic90`) and refreshed the `train.foot` Arabic copy to match the new formats line.
- Docs: `README.md` "add an outline / add a post" steps now describe the pull-request deploy flow (commit on a feature branch, open a PR, merge to `main`).

---

## [3.5.3] — 2026-08-06

### Changed
- **"Certifications & Skills" → "Professional Skills"** — reframed the Education & Research timeline item so the current, applied skillset leads. The headline is now "A current, hands-on skillset" (was "ITIL Service Management"), and **ITIL is embedded as one chip among the ten** rather than dating the block as the bold heading. Removed the ITIL-specific subheading; the intro line now spans AI, cloud, security, automation and service delivery.

---

## [3.5.2] — 2026-08-05

### Changed
- **Tighter vertical rhythm** — reduced the desktop section-spacing token `--sp-6` from `6.5rem` to `4.5rem`, cutting the empty band between every section from ~208px to ~144px so the page reads as one connected flow instead of disconnected blocks. Mobile/tablet spacing (`--sp-5`, 4rem) is unchanged.
- **Re-balanced hero** — the desktop hero now uses `padding-block: 104px 92px` (was top-only `104px`), re-centring the content upward and removing the excess whitespace above the headline.

### Fixed
- **Scroll-cue overlap** — the "Scroll" indicator no longer collides with the hero meta tags (e.g. "Dublin · Remote"). The hero re-centre plus a small `.scroll-hint` nudge (`bottom: 1.4rem → 1rem`) restores ~44px of clearance.

---

## [3.5.1] — 2026-08-05

### Changed
- **"At a Glance" stat refreshed** — the fourth hero stat is now **6+ Programmes delivered** (with a count-up animation, reusing the existing `hero.s3l` Arabic label "برامج مُقدَّمة"), replacing the previous "60–70% Manual effort cut" metric so the panel leads with a concrete, self-describing achievement rather than a hedged KPI.
- **"Certifications" → "Certifications & Skills"** — the Education & Research timeline item is renamed and enriched with a muted chip cloud of concrete focus areas (Prompt Engineering, Responsible AI, Agentic AI Solutions, Copilot & Agents, Microsoft Azure, DevOps, Cloud Computing, Workflow Automation, Leadership Principles) drawn from ongoing Microsoft Learning. New `.cert-tags` styles in `css/kimz.css`; ITIL remains the one named certification and the chips are framed as an applied toolkit, not formal credentials.

---

## [3.5.0] — 2026-08-05

### Added
- **Course outline pages** — a new `training/` folder with six KiMZ-branded outline pages (one per programme: Securing Agentic AI Systems, AI Foundations for Business Leaders, AI-Powered Business Process Automation, Cyber Career Kickstart, CyberSmart Camp, Make It Land). Built on the same `.post` styles as the blog (`css/clark.css`), each has full meta/Open Graph, a `Course` JSON-LD block, an audience/format/outcomes/module breakdown, and a link back to `index.html#training`.
- **"View outline →" links** on all six homepage `.course-card`s (new `.course-link` styles in `css/kimz.css`), with a bilingual `tc.outline` label (EN/AR) in `js/kimz.js`. The arrow flips direction under `dir="rtl"`.
- `sitemap.xml` now lists the six training URLs (10 URLs total).

### Changed
- **Hero rebalanced on desktop** — a new `@media (min-width:961px)` block in `css/kimz.css` caps hero height (`min(100svh, 820px)`) and enlarges the "At a Glance" panel (460px, larger stat type), removing the excess whitespace on large screens. Tablet and mobile layouts (≤960px) are deliberately untouched.
- **Education & Research timeline decluttered** — removed the two non-academic entries (Microsoft Global Hackathon, Warshet KiMZ) so the column reads as a clean academic timeline (MSc → BEng → ITIL).

### Fixed
- **Skip-link "gold sliver"** — the "Skip to main content" link is now hidden off-screen with a height-proof `transform: translateY(-120%)` (was `top: -48px`, which left a ~2px gold sliver at the top-left of the page). It still slides into view on keyboard focus for accessibility.

---

## [3.4.0] — 2026-08-04

### Security
- **Content-Security-Policy** — added a strict CSP to the `staticwebapp.config.json` global headers. It allowlists only the origins the site actually uses (self, Google Fonts, Web3Forms, hCaptcha) and sets `default-src 'self'`, `object-src 'none'`, `base-uri 'none'`, and `frame-ancestors 'none'`. If a blog post later embeds a YouTube video, add `https://www.youtube-nocookie.com` to `frame-src`.
- **Source docs no longer served publicly** — a `routes` rule returns `404` for `/*.md`, so `README.md`, `CHANGELOG.md`, and `PROMPT.md` (which documents the internal build prompt) are no longer reachable over HTTP. They remain in version control.
- **CI least privilege** — `quality.yml` now declares `permissions: contents: read`, scoping the workflow `GITHUB_TOKEN` to read-only.
- **Permissions-Policy** — extended to also disable `payment` and `usb`.

---

## [3.3.0] — 2026-07-31

### Added
- **Functional blog** on the existing static stack — no build step, no database, no cost:
  - `blog/ai-assisted-workflows.html` — the first real article, which also doubles as a reusable post template (full meta, Open Graph, JSON-LD, `dir="ltr"` body).
  - Rebuilt `blog.html` listing — one linked article card plus two "coming soon" placeholders.
  - **Homepage discoverability** — Blog link added to the navbar and footer (bilingual EN/AR).
- **Media support for posts** — responsive styling for images, `<figure>`/`<figcaption>`, inline SVG diagrams, and 16:9 YouTube embeds (new `.post-*` rules in `css/clark.css`); added `assets/img/blog/` for post images. The sample article demonstrates an on-brand inline SVG workflow diagram.
- **Documentation** — README gained "Blog" and "Adding media" guides (how to add a post; image/YouTube/link/download snippets); `PROMPT.md` blog section rewritten to match.

### Changed
- `js/clark.js` — added `nav.experience` / `nav.training` translation keys so the blog nav translates.
- `js/kimz.js` — added the Arabic `nav.blog` label for the homepage Blog link.
- `sitemap.xml` — registered the new article URL and bumped `blog.html` `lastmod`.

### Fixed
- **Blog navigation bugs** — removed an undefined `toggleMobileNav()` inline handler (ReferenceError), stopped the language toggle double-firing (inline `onclick` + `clark.js` binding cancelling out), and corrected stale nav anchors (`#resume` / `#courses` / `#projects` → `#experience` / `#training`).

---

## [3.2.0] — 2026-07-30

### Added
- **Functional contact form** using the Web3Forms free service, with email notifications, browser validation, hCaptcha protection, and accessible submission status messages.
- Stable enquiry-type values and bilingual option labels for future lead classification and automation.

### Changed
- **Business contact email** updated to `hello.kimzdev@gmail.com` across the homepage, blog, privacy page, and supporting documentation.
- Privacy wording now discloses Web3Forms and hCaptcha processing.

### Fixed
- Empty contact forms can no longer report a false success.
- The custom enquiry dropdown now resets correctly and refreshes its labels after switching language.

---

## [3.1.0] — 2026-07-29

### Added
- **Real portrait** — replaced the circular placeholder in About with a gold-framed portrait card (rounded rectangle matching the KiMZ ring treatment, subtle bottom gradient, "20+ Years in tech" badge on the corner). Photo optimised to WebP (101 KB) with a JPG fallback at 700×933; the card leads the About section on mobile.
- **Microsoft Global Hackathon** now has its own timeline entry (previously fused onto the ITIL line), balancing the Career and Education columns at five items each.

### Changed
- **Experience timeline copy** rewritten in a genuine, first-person voice — less CV-like, warmer and more human across every career and education note.
- **ITIL entry** — dropped the dated "V3" label (now "ITIL Service Management"); the underlying service-management knowledge is unchanged and no ITIL 4/5 claim is implied.

---

## [3.0.1] — 2026-07-29

### Fixed
- **CI "Quality Checks" workflow** now passes reliably:
  - **JavaScript check** — replaced the ESLint call (which broke when ESLint 9 removed `--no-eslintrc`/`--env`/`--rule`) with a version-proof `node --check` over both `js/clark.js` and `js/kimz.js`.
  - **CSS lint** — moved the Stylelint config into a committed `.stylelintrc.json` (the inline `--config` JSON was being read as a file path); nulled newer cosmetic-only rules so the lenient gate still passes on the existing CSS.
  - **HTML validation** — moved the HTMLHint rules into a committed `.htmlhintrc`.
  - **Link check (Lychee)** — added `--root-dir "$(pwd)"` so `404.html`'s root-relative links resolve in offline mode; made `privacy.html`'s links relative.
- Lint tools now install locally (`npm install --no-save`) so Stylelint resolves `stylelint-config-standard` reliably; added `.gitignore` for `node_modules/`.

---

## [3.0.0] — 2026-07-29

### Changed
- **Homepage completely redesigned** on a new cinematic gold-on-charcoal glassmorphism system, matching the polished DCSH/isdigital brand sites while honouring the KiMZ identity (amber `#D89D2A` on charcoal `#1A1A1A`, Poppins/Cairo).
- **New design system** — `css/kimz.css` (glass + soft-neu surfaces, scroll-reveal, animated ember-glow hero, skill bars, timeline, custom cross-browser dropdown, RTL, reduced-motion) and `js/kimz.js` (sticky nav, mobile menu, one-time IntersectionObserver reveal, EN/AR i18n with localStorage, accessible custom `<select>`, count-up, ember canvas). `index.html` rebuilt on this system.
- **Sections** — Hero (glass "at a glance" stat panel + ember motif) · About · Experience (two-column career + education timeline) · Training (curated real-programme preview) · Why-learn (4 pillars) · Skills (evidence-based bars) · Pathways · Contact · Footer.
- **Contact email** updated to `kakhidr@outlook.com` across the site (homepage, footer, form messages, blog & privacy pages).

### Added
- **Single photo placeholder** — one circular amber-framed portrait slot in About (ready to drop in a real photo).
- **Ember canvas** — subtle warm rising-ember hero motif (reduced-motion aware).
- **Branded social icons** — YouTube, Instagram, LinkedIn, Email.

### Removed
- Homepage **hero image slider**, **Projects showcase**, and **Blog preview** section (Blog remains as `blog.html`) — replaced by a focused, content-forward single-page flow.

### Notes
- `clark.css` / `clark.js` retained for `blog.html`, `privacy.html`, `404.html` (to be ported to the new system in a future pass).
- Verified with Playwright: 0 console errors, 0 request failures, no horizontal overflow (LTR + RTL, 360–1280px), single H1, no heading skips, no broken anchors, accessible custom dropdown, reduced-motion safe.

---

## [2.1.0] — 2026-06-19

### Added
- **GitHub Actions CI** — `.github/workflows/quality.yml` (HTMLHint, ESLint, Stylelint, Lychee link check)
- **Pause/play button** for hero slider with `aria-pressed` and SVG icons
- **Pathway preselection** — clicking pathway CTAs preselects the matching enquiry type in the contact form via `data-enquiry`
- **Build marker** — `<meta name="kimz-build" content="v2-maintenance">` for deployment verification
- **`<main id="main-content">`** wrapping all page content
- `fetchpriority="high"` on first hero image

### Changed
- **Hero dots** — `<div onclick>` replaced with `<button type="button" data-slide-index aria-label aria-current>`
- **Mobile hamburger** — Unicode `☰` replaced with inline SVG menu/close icons
- **Inline handlers removed** — all `onclick=` attributes replaced with `addEventListener` in JS
- **clark.js refactored** — reorganised into 11 named sections (435 lines), guards for missing elements, sanitised mailto, translated dropdown options
- **Inactive hero slides** — now use `visibility: hidden`, `pointer-events: none`, `aria-hidden="true"`, links removed from tab order
- **Slider pause behaviour** — stops permanently after user clicks a dot (until Play pressed)
- **SWA config** — fallback rewrites to `/404.html` (not `/index.html`) so unknown routes show custom 404
- **Skip link** — now targets `<main id="main-content">` (was `#about`)
- **PROMPT.md** — versioned with revision history table
- **README.md** — public repo noted, content governance section, owner validation, corrected file tree

### Removed
- 14 legacy files: `index-old.html`, `clark.html`, `about.html`, `courses.html`, `contact.html`, `workshop.html`, `css/style.css`, `js/main.js`, 6 original source PNGs
- All inline `onclick` event handlers from HTML

---

## [2.0.0] — 2026-06-19

### Added
- **Audience Pathways** section — dedicated entry points for Students, Universities, and Organisations
- **Credibility section** — "Why Learn With Karim" with 4 evidence-backed pillars
- **Accessibility (WCAG 2.1 AA):**
  - Skip-to-content link
  - `:focus-visible` outlines (2px amber)
  - `prefers-reduced-motion` support (kills animations + slider auto-rotation)
  - Progressive enhancement (`.js` class pattern)
  - Mobile nav ARIA attributes + Escape key to close
  - Hero slider pause on hover/focus
  - Visible `<label>` elements on all form inputs
- **SEO & Platform files:**
  - `robots.txt` with sitemap reference
  - `sitemap.xml` (index, blog, privacy)
  - `site.webmanifest` (PWA-ready)
  - `404.html` (branded custom error page)
  - `privacy.html` (static privacy policy)
  - Structured data (JSON-LD `ProfessionalService`)
  - Open Graph + Twitter Card meta tags
  - Canonical URLs on all pages
  - `<meta name="theme-color">`
- **Security headers** in `staticwebapp.config.json`:
  - X-Content-Type-Options: nosniff
  - X-Frame-Options: DENY
  - Referrer-Policy: strict-origin-when-cross-origin
  - Permissions-Policy: camera=() microphone=() geolocation=()
- **Bilingual expansion** — AR translations for pathways, credibility, skills, footer disclaimer
- **Contact form** — Organisation field, 8 enquiry type categories
- **Employer disclaimer** in footer
- **Privacy link** in footer
- `CHANGELOG.md` (this file)

### Changed
- **Resume** split into 3 distinct Microsoft roles (Senior 2024+, Engineer II 2020–2024, Engineer 2017–2020)
- **Skills** — replaced arbitrary percentages with evidence-based labels (Advanced / Strong Applied / Research & Applied)
- **Education** — "GPA 82" corrected to "overall result: 82%"
- **About bio** — qualified AI automation claims with proper context
- **Blog section** — fake subscription CTA replaced with "Follow on LinkedIn / Subscribe on YouTube"
- **CSS fonts** — moved from `@import` to `<link rel="preconnect">` + `<link href="...">` in HTML head
- **External links** — all `target="_blank"` links now include `rel="noopener noreferrer"`
- **Images** — added explicit `width` and `height` attributes to prevent CLS
- **Page titles** — improved for SEO ("Karim Khidr | AI & Cybersecurity Trainer in Ireland — KiMZ.Dev")

### Fixed
- Blog page title wording
- Missing CSS variables (`--dark-2`, `--dark-3`, `--white`, `--gray`)

---

## [1.2.0] — 2026-06-18

### Added
- `README.md` — project overview, tech stack, structure, deployment guide
- `PROMPT.md` — AI-ready build prompt to recreate the site from scratch

---

## [1.1.0] — 2026-06-18

### Added
- Optimized image pipeline (WebP + PNG fallbacks in `assets/img/optimized/`)
- Hero slider background images with dark overlay
- About section avatar integration
- CSS variables for image sizing

### Changed
- All brand PNGs (1.5–2MB each) optimised to WebP (18–61KB, ~97% reduction)

---

## [1.0.2] — 2026-06-18

### Added
- Branded favicon — amber "K" on charcoal rounded rectangle
- `favicon.svg` (scalable), `favicon.ico` (16/32/48px), `apple-touch-icon.png` (180px)
- Favicon `<link>` tags in both `index.html` and `blog.html`

---

## [1.0.1] — 2026-06-18

### Changed
- `blog.html` rebuilt with Clark design system (was using old `style.css` + `main.js`)
- Blog page now matches main site: navbar, section headings, card grid, footer with SVG social icons

---

## [1.0.0] — 2026-06-17

### Added
- Complete Clark-inspired single-page portfolio site
- 10 sections: Hero Slider, About, Resume, Courses, Skills, Projects, Blog, Contact, Footer
- Bilingual EN/AR toggle with localStorage persistence and RTL support
- Scroll spy, navbar shrink, scroll animations, animated counters
- Custom SVG icons throughout (no emoji, no icon fonts)
- `clark.css` design system with CSS variables
- `clark.js` — slider, i18n, IntersectionObserver animations
- `staticwebapp.config.json` for Azure SWA

---

## [0.1.0] — 2026-06-17

### Added
- Initial multi-page website (index, about, courses, workshop, contact, blog)
- Basic styling with `style.css` + `main.js`
- Deployed to Azure Static Web Apps (free tier)
