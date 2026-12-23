# Vimal Malam — 3D Full Stack Developer Portfolio

Interactive, SEO-ready personal portfolio built with **Next.js (App Router)**, **React Three Fiber**, **GSAP ScrollTrigger**, **Lenis**, and **Tailwind CSS**, deployed on **Vercel**.

- **Live site (Vercel):** https://vimal-malam.vercel.app
- **GitHub:** https://github.com/VimalMalam
- **LinkedIn:** https://www.linkedin.com/in/vimal-malam
- **Email:** vimalmalam.dev@gmail.com

---

## Concept: "The Stack"

The centerpiece of the site is an interactive 3D exploded view of a full-stack web application made of four floating glass layers:

1. **Interface** — React
2. **API** — Node.js, Express
3. **Data** — MySQL
4. **Notifications** — Firebase

Amber request pulses travel between layers. On desktop, layers feature chrome-beveled physical glass reflections and selective bloom; on mobile, they switch to lightweight `MeshStandardMaterial` slabs with crisp `EdgesGeometry` rims. Devices with no WebGL, low power, reduced motion, or disabled JavaScript receive a clean, server-rendered static Stack fallback.

---

## Tech Stack

| Category | Packages |
| --- | --- |
| Framework | Next.js `16.5.2` (App Router, Turbopack), React `19.3.1` |
| Styling & Type | Tailwind CSS `4.3.5`, `next/font` (Bricolage Grotesque, Instrument Sans, JetBrains Mono), `lucide-react` |
| 3D & Motion | `three` `0.187.0`, `@react-three/fiber` `9.8.2`, `@react-three/drei` `10.7.9`, `@react-three/postprocessing` `3.2.2`, `gsap` `3.15.1`, `lenis` `1.3.30` |
| Analytics | `@vercel/analytics` `2.0.1`, `@vercel/speed-insights` `2.1.1` |
| Hosting | Vercel (Hobby plan) |

Requires **Node.js >= 20.9.0**.

---

## Features

- **Server-rendered HTML first:** Every section, case study, and resume entry is statically generated real HTML (readable with JavaScript disabled).
- **Intro overlay:** Skippable wireframe Stack animation (`< 1.5s`, once per session) over rendered HTML.
- **Full-screen numbered index menu (`01`–`08`):** Accessible keyboard navigation (`Tab`, `Escape`, focus restoration), scroll progress bar, and short route transitions.
- **Theme & motion controls:** Dark default (`#0B1424` Ink, `#15243A` Slab, `#2BB3B8` Teal, `#FFB454` Amber, `#E8F0F4` Mist) plus AA-compliant light theme and a **Reduce motion** toggle.
- **Portfolio sections:** Hero, Statement, About (3D tilt portrait), pinned Stack Explained, pinned How I Work (`Understand`, `Build`, `Test`), Projects showcase, hover-reactive Skills + marquee, scroll-drawn Experience timeline, lazy-loaded interactive terminal (`help`, `about`, `skills`, `projects`, `resume`, `contact`, `clear`), and Contact with live IST time and copy-email button.
- **Dedicated routes:**
  - `/` — Home portfolio
  - `/projects/[slug]` — Case study pages with Role & Stack table and Next Project navigation
  - `/resume` — HTML resume with print styles
  - `/contact/success` — Post-submission confirmation (`noindex`, omitted from sitemap)
  - Custom 404 page
- **Technical SEO:** Next.js Metadata API (`metadataBase`, unique canonicals/titles/descriptions), dynamic 1200×630 Open Graph & Twitter `summary_large_image` cards, JSON-LD (`ProfilePage`/`Person` on `/` and `BreadcrumbList` on project pages), `sitemap.xml`, `robots.txt`, web manifest, `favicon.ico`, `icon`, and `apple-icon`.
- **Privacy-friendly analytics:** Vercel Web Analytics & Speed Insights with a no-PII `trackEvent()` helper in `lib/analytics.js` (no-ops unless `NEXT_PUBLIC_ANALYTICS_CUSTOM_EVENTS=true`).

---

## Project Structure

```text
app/
  layout.js                 # Root layout, fonts, theme/motion init, global metadata, Analytics/SpeedInsights
  page.js                   # Home page + ProfilePage/Person JSON-LD
  globals.css               # Design tokens (dark/light), print rules, marquee keyframes
  resume/page.js            # Print-ready HTML resume
  contact/success/page.js   # noindex confirmation page
  not-found.js              # Custom 404
  projects/[slug]/          # Case study pages + per-project OG/Twitter images
  opengraph-image.js        # Home 1200x630 OG image
  twitter-image.js          # Home 1200x630 Twitter image
  icon.js, apple-icon.js    # Generated PNG app icons
  favicon.ico               # Multi-size 16x16 & 32x32 favicon
  manifest.js               # Web App Manifest (/manifest.webmanifest)
  robots.js                 # /robots.txt
  sitemap.js                # /sitemap.xml
components/
  hero/                     # IntroOverlay
  layout/                   # Navbar, Footer, ScrollProgressBar, PageTransition
  providers/                # PreferencesProvider, SmoothScrollProvider
  resume/                   # ResumeActions
  sections/                 # Page sections (Hero, Statement, About, Stack, How I Work, Projects, Skills, Experience, Terminal, Contact)
  seo/                      # JsonLd
  stack/                    # SharedStackProvider, SharedStackCanvas, SharedStackAssembly, DesktopEffects, StackStaticPreview, stackTextures
  terminal/                 # Lazy-loaded InteractiveTerminal
  ui/                       # CopyEmailButton, IstClock, MagneticButton, ProjectCaseStudyLink, ProjectShowcaseCard, SocialIcons, TiltPortraitCard
content/
  site.js                   # Site config, getSiteUrl(), navigation, SEO defaults, placeholder tracker
  profile.js                # Summary, experience, education, certifications, how-i-work steps, resume PDF config
  skills.js                 # The Stack layers and grouped skill lists
  projects.js               # Project case studies and published flags
lib/
  analytics.js              # No-PII trackEvent() wrapper
  scheduleScroll.js         # Idle ScrollTrigger setup and coalesced refresh
  seo.js                    # JSON-LD builders & safe serializer
  useDeviceTier.js          # desktop / mobile / static rendering tier detection
public/
  images/                   # MalamVimal-profile.webp & .png
next.config.mjs             # Permanent redirects and security headers
```

Unpublished project screenshots stay outside `public/` (e.g. `assets-unpublished/`) until approved for publication.

---

## Local Setup

1. **Install dependencies**

   ```bash
   npm install
   ```

2. **Configure local environment variables**

   ```bash
   cp .env.example .env.local
   ```

   Update `.env.local` (never commit `.env.local` — it is ignored by Git).

3. **Run the development server**

   ```bash
   npm run dev
   ```

   Open http://localhost:3000.

4. **Lint and build for production**

   ```bash
   npm run lint
   npm run build
   npm run start
   ```

---

## Environment Variables

Configure these in `.env.local` for development and in **Vercel → Project Settings → Environment Variables** for **Production** and **Preview**.

| Variable | Example / Default | Purpose |
| --- | --- | --- |
| `NEXT_PUBLIC_SITE_URL` | `https://vimal-malam.vercel.app` | Canonical production URL used for `metadataBase`, canonicals, OG images, `sitemap.xml`, `robots.txt`, and JSON-LD. Never hardcoded. |
| `RESEND_API_KEY` | *(secret)* | Resend API key for the `/api/contact` route (Phase 4). Create the Resend account with `CONTACT_TO_EMAIL` when using the test sender. |
| `CONTACT_TO_EMAIL` | `vimalmalam.dev@gmail.com` | Destination inbox for contact form submissions. |
| `CONTACT_FROM_EMAIL` | `onboarding@resend.dev` | Sender address used by Resend. |
| `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` | *(optional)* | Google Search Console HTML verification token (emitted only when set). |
| `NEXT_PUBLIC_ANALYTICS_CUSTOM_EVENTS` | `false` | Keep `false` on Vercel Hobby plan; set `true` only if custom events are enabled on your plan. |

---

## Editing Content

All copy lives inside `content/` so you can update the site without editing React components:

- **`content/site.js`** — name, email, GitHub/LinkedIn links, navigation, SEO titles/descriptions, and tracked placeholders.
- **`content/profile.js`** — hero summary, experience, education, certification, working process, and `resume.pdfUrl`.
- **`content/skills.js`** — The Stack layers and grouped skills.
- **`content/projects.js`** — project case studies. Only projects with `published: true` appear on `/` and `/projects/[slug]` and inside `sitemap.xml`. Set `permissionGranted: true` only after confirming permission to display screenshots.

---

## Deployment (Vercel)

Current branch setup keeps the legacy static site safe while the rebuild runs on Vercel:

- **`main`** — legacy static GitHub Pages site (kept intact until final merge).
- **`legacy-portfolio`** — backup pointer to the legacy static site.
- **`backup-static-wip`** — snapshot of prior uncommitted static work.
- **`rebuild-nextjs-3d`** — active Next.js 3D portfolio currently tracked by Vercel Production (`https://vimal-malam.vercel.app`).

### Vercel Dashboard Settings

- **Framework Preset:** Next.js
- **Root Directory:** `./`
- **Production Branch:** `rebuild-nextjs-3d` (switch back to `main` after merging)
- **Web Analytics & Speed Insights:** Enable both under the project sidebar.
- **Preview Indexing:** Handled automatically by Vercel (`noindex` on Preview deployments).

### Final Cutover (When Ready)

1. Confirm the legacy site works from branch `legacy-portfolio` in **GitHub → Settings → Pages**.
2. Merge `rebuild-nextjs-3d` into `main` and switch Vercel's **Production Branch** back to `main`.
3. Create an orphan `pages-redirect` branch containing only `index.html`, `404.html`, and `.nojekyll` redirecting `vimalmalam.github.io` to `https://vimal-malam.vercel.app` (preserving `#section` anchors and with a `<noscript>` meta refresh), then switch GitHub Pages source to `pages-redirect`.
4. Update your portfolio URL on GitHub and LinkedIn.

### Rollback

- **Vercel release:** Use **Instant Rollback** in **Vercel → Deployments**.
- **Legacy GitHub Pages:** Switch **GitHub → Settings → Pages** back to `legacy-portfolio`.

---

## Google Search Console Submission

1. Open [Google Search Console](https://search.google.com/search-console) and add property `https://vimal-malam.vercel.app` (URL prefix).
2. Choose **HTML tag** verification and copy the `content` value.
3. Add `NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION` in **Vercel → Settings → Environment Variables** (Production & Preview) and redeploy.
4. Return to Search Console and click **Verify**.
5. Open **Sitemaps** and submit `sitemap.xml` (`https://vimal-malam.vercel.app/sitemap.xml`).

---

## Pre-Launch Checklist

- [ ] Confirm exact **B.Sc. IT** degree wording on your certificate (`content/profile.js`).
- [ ] Replace the existing resume PDF (ensure it lists **B.Sc. IT / MCA** and **never** `B.Tech`), save to `public/resume/Vimal-Malam-Resume.pdf`, and set `resume.pdfUrl` in `content/profile.js`.
- [ ] Add GK Quiz screenshots, permission confirmation, and public links if applicable (`content/projects.js`).
- [ ] Fill in **ResumeUp** details before setting `published: true` (keep **GymOwl** and **Social Hub** `published: false` until approved).
- [ ] Wire Phase 4 **Resend Contact API** (`/api/contact`), set `RESEND_API_KEY` in Vercel, and add a Vercel WAF rate-limit rule (`5 requests / 10 min / IP` on `/api/contact`).
- [ ] Verify site in Google Search Console and submit `sitemap.xml`.

---

## License

MIT License — see [LICENSE](LICENSE).
