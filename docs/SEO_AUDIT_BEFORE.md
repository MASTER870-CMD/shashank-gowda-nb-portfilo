# Pre-Overhaul Technical SEO, AEO, GEO & Performance Audit (`docs/SEO_AUDIT_BEFORE.md`)

**Site Audited:** `https://shashank-gowda-nb-portfilo.vercel.app` (local production build of `main` @ `afc698b`)  
**Audit Date:** 2026-12-02  
**Branch:** `seo-aeo-geo-overhaul`

---

## 1. Repository & Framework Map

- **Framework & Router:** Next.js `14.2.35` (`"next": "^14.2.20"` in `package.json`) using the **App Router** (`src/app/`), plus an optional Express API in `server/` (proxied in `next.config.mjs` via `/api/:path* -> http://localhost:5000/api/:path*`).
- **Styling & Fonts:** Tailwind CSS `3.4.16` (`tailwind.config.js`, `src/app/globals.css`). Active pages use warm cream/charcoal/terracotta styling (`#FAF6F0`, `#24211E`, `#3C4A3E`, `#C1603A`) referencing `font-['Epilogue']` and `font-['Literata']`, whereas `src/app/layout.jsx` currently imports unused fonts (`Outfit`, `Space_Grotesk`, `Fraunces`, `Inter`).
- **Routes Discovered (`src/app/`):**
  - `/` (`src/app/page.jsx`) — Static prerendered (`○`), renders `Navbar`, `Hero`, `Vision`, `ProjectGrid` (`'use client'`), `SkillsTeaser`, `ContactTeaser`, `Footer`.
  - `/about` (`src/app/about/page.jsx` + `layout.jsx`) — Static prerendered (`○`), `'use client'` page with server layout metadata + `ProfilePage` JSON-LD.
  - `/projects` (`src/app/projects/page.jsx` + `layout.jsx`) — Static prerendered (`○`), `'use client'` page using `useProjects()` hook.
  - `/projects/[id]` (`src/app/projects/[id]/page.jsx` + `CaseStudyClient.jsx`) — Dynamic SSR (`ƒ`), no `generateStaticParams()`. Resolves by Firestore ID or slugified title.
  - `/matrix` (`src/app/matrix/page.jsx` + `layout.jsx`) — Static prerendered (`○`), `'use client'` skills matrix page.
  - `/skills` (`src/app/skills/page.jsx`) — Permanent/temporary Next `redirect('/matrix')` returning HTTP `307`.
  - `/contact` (`src/app/contact/page.jsx` + `layout.jsx`) — Static prerendered (`○`), `'use client'` contact form (`onSubmit={(e) => e.preventDefault()}`) + email link.
  - `/admin` (`src/app/admin/page.jsx` + `layout.jsx`) — Static prerendered (`○`), `noindex, nofollow` CMS panel.
  - `/api/projects` (`src/app/api/projects/route.js`) — Dynamic API route (`force-dynamic`) reading from Firebase Firestore.
  - `/sitemap.xml` (`src/app/sitemap.js`) — App Router sitemap route.
  - `/robots.txt` (`src/app/robots.js`) — App Router robots route.
- **Metadata Definitions:** Scattered across `src/app/layout.jsx`, `src/app/about/layout.jsx`, `src/app/projects/layout.jsx`, `src/app/matrix/layout.jsx`, `src/app/contact/layout.jsx`, `src/app/admin/layout.jsx`, and `src/app/projects/[id]/page.jsx` (`generateMetadata`).
- **Project Data Sources:**
  1. Firebase Firestore `projects` collection (26 live documents via `.env`), fetched client-side via `useProjects()` -> `/api/projects` -> `src/lib/projects.service.js`, and server-side in `sitemap.js` and `/projects/[id]`.
  2. Hardcoded `FALLBACK_PROJECTS` in `src/lib/projects.service.js` (includes `ELIVORA`, `DocuChat AI`, `Voktra OS`, `Project Nexus AI`, etc.) and `server/src/controllers/projects.controller.js`.
  3. Legacy static HTML files in repo root and `more_project/` (including `more_project/jpmc-project.html` for `Midas Banking Core`, `index.html`, `index old but real.html`, `more_project/projects.html`).
  4. Note on Firestore quality: `scripts/update-business-impact.js` previously injected synthetic/cycled `**Business Impact Metrics:**` strings (e.g., `"Achieved 60fps rendering, resulting in a 40% drop in bounce rate."`, `"Optimized bundle size by 40%, scoring 98/100 on Google Lighthouse."`, `"Secured enterprise-grade access control, passing rigorous penetration tests."`) into Firestore `learned` fields, and `scripts/update-case-studies.js` populated `problem`/`built`/`learned`.
- **How `/projects` & Home "Selected Work" Render:**
  - Both `ProjectGrid` (on `/`) and `ProjectsArchivePage` (on `/projects`) are `'use client'` components calling `useProjects()`.
  - During SSR / static HTML generation, `loading` is `true`, so both pages ship `<SkeletonGrid />` shimmer placeholders and **zero real project content in raw HTML**.

---

## 2. Raw HTML Crawler Audit (`curl` / No JavaScript)

Tested against production build (`npm run build && npm run start` on `http://localhost:3000`):

| Route | HTTP Status | Title (len) | Desc Len | Meta Keywords? | Canonical | H1s | JSON-LD Blocks | Raw HTML Project Content / Words |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | `200` | `Shashank Gowda NB \| AI Engineer & Full Stack Developer Bengaluru` (68) | 227 | Yes (33 terms) | `https://shashank-gowda-nb-portfilo.vercel.app` | 1 (`Shashank Gowda NB`) | 1 (`Person` + `WebSite` array) | 255 words; Selected Work ships `<SkeletonGrid />` (`hasCloudForge: false`, `hasShimmerSkeleton: true`) |
| `/about` | `200` | `About Shashank Gowda NB \| AI Engineer & Full-Stack Developer` (64) | 174 | Inherited? (Wait: Next merges/omits only if overridden; `keywords` inherited from root layout!) | `.../about` | 1 (`About Shashank Gowda NB`) | 2 (Root + `ProfilePage`) | 227 words; mentions Voktra OS, CloudForge, RazorRecover AI |
| `/projects` | `200` | `Projects by Shashank Gowda NB \| AI, Full-Stack & Cloud` (58) | 143 | Yes (inherited) | `.../projects` | 1 (`The Archive.`) | 2 (Root + `CollectionPage`) | **27 words**; ZERO project cards/links in raw HTML (`hasShimmerSkeleton: true`) |
| `/matrix` | `200` | `Skills & Technologies \| Shashank Gowda NB` (45) | 153 | Yes (inherited) | `.../matrix` | 1 (`What I work with.`) | 2 (Root + `WebPage`) | 366 words; includes `Kubernetes` mismatch vs `/` |
| `/contact` | `200` | `Contact Shashank Gowda NB \| AI Engineer & Developer` (55) | 148 | Yes (inherited) | `.../contact` | 1 (`Initiate Contact`) | 2 (Root + `ContactPage`) | 95 words; email `shashankgowdanb50@gmail.com` |
| `/skills` | `307` | Root title | — | — | Root canonical | — | — | Redirects to `/matrix` (`307`) |
| `/admin` | `200` | `Admin \| Shashank Gowda NB` (25) | 227 | Yes (inherited) | **Root canonical (`/`)** | 1 (`Admin Access`) | 1 | `robots: noindex, nofollow` |
| `/projects/cloudforge-ai-powered-devops-cloud-automation-platform` | `200` | `CloudForge — AI-Powered DevOps & Cloud Automation Platform \| Shashank Gowda NB` (82) | 322 | Yes | `.../projects/cloudforge-...` | 1 | 3 (`Person+WebSite`, `SoftwareApplication`, `BreadcrumbList`) | **1.13 MB raw HTML** due to inline base64 PNG in DOM + RSC payload + JSON-LD (`image: data:image/png;base64,...`) |
| `/projects/5wvJJCL5SYvKFe2T91py` | `200` | Same as above | 322 | Yes | `.../projects/cloudforge-...` | 1 | 3 | Duplicate 200 URL accessible by raw Firestore ID |
| `/projects/razorrecover-ai-ai-powered-payment-failure-recovery-revenue-risk-platform` | `200` | 101 chars | 319 | Yes | `.../projects/razorrecover-...` | 1 | 3 | **2.92 MB raw HTML** due to inline base64 PNG |
| `/projects/voktra-os` | **`404`** | Projects title | 143 | Yes | `.../projects` | 0 | 0 | **Not found** even though Voktra OS is cited in `/about`, `/matrix`, and fallback |
| `/non-existent-test-404` | `404` | Root title (68) | 227 | Yes | **Root canonical (`/`)** | 1 (`404`) | 1 | `robots: noindex` (Next default for `not-found`), renders without Navbar/Footer |

---

## 3. Technical SEO, AEO & GEO Asset Checklist

| Asset / Check | Status Before | Details / Gaps |
| --- | --- | --- |
| `/sitemap.xml` | Exists (`200`) | Uses `lastModified: new Date()` (fake current timestamp on every request), includes `changefreq`/`priority`, no image sitemap, misses `Voktra OS` / static projects if Firestore offline or unseeded. |
| `/robots.txt` | Exists (`200`) | Only `User-Agent: *` (`Allow: /`, `Disallow: /admin/`). Missing explicit bot rules for `Googlebot`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot`, `Applebot-Extended`, `CCBot`. Note: an unserved draft `robots.txt` exists in repo root outside `public/`. |
| `/llms.txt` & `/llms-full.txt` | **Missing (`404`)** | A draft `llms.txt` with `[FILL: ...]` placeholders exists in repo root (not in `public/`), returning `404` on the live site; `/llms-full.txt` does not exist. |
| JSON-LD Structured Data | Partial / Disconnected | Root layout injects `Person` (`email: shashankgowdanb166@gmail.com` — mismatch!) + `WebSite` with **no `@id` graph linking**. `AboutLayout` duplicates a separate `Person` inside `ProfilePage`. `Projects` / `Matrix` / `Contact` have no `BreadcrumbList`, no `ItemList`, no `FAQPage`. Project pages use `SoftwareApplication` without `offers` (triggers Rich Results warnings) and embed `data:image/...` base64 URIs in `image`. |
| Favicon Set & Manifest | **Missing (`404`)** | `/favicon.ico`, `/site.webmanifest`, `/manifest.webmanifest`, Apple touch icon, 192/512 PNGs all return `404`. |
| OG Image (`/images/preview.png`) | Wrong dimensions | `layout.jsx` declares `1200x630`, but actual `public/images/preview.png` is **`746x953`** (portrait). |
| Security & Caching Headers | **Missing** | `HSTS`, `X-Content-Type-Options`, `Referrer-Policy`, `Permissions-Policy` all `null`. |
| IndexNow | **Missing** | No key file in `public/` and no submission script. |
| 404 Page | Partial | Returns HTTP `404`, inherits homepage title/canonical/JSON-LD from `RootLayout`. |

---

## 4. Baseline Lighthouse Scores (Mobile Default, Local Production Build)

| Route | Performance | Accessibility | Best Practices | SEO | LCP | CLS | TBT | Key Failures |
| --- | --- | --- | --- | --- | --- | --- | --- | --- |
| `/` | 95 | 96 | 96 | 100 | 2.7 s | 0 | 120 ms | LCP > 2.5s (`lcp-discovery-insight`), `#C1603A` contrast (`3.89`), React hydration errors (`#418/#423/#425` from `Footer.jsx` live clock), 404 on `favicon.ico` |
| `/about` | 95 | 100 | 96 | 100 | 2.5 s | 0 | 150 ms | React hydration errors (`Footer.jsx`), 404 on `favicon.ico`, unused JS |
| `/projects` | **62** | **94** | 96 | 100 | **14.4 s** | 0 | **520 ms** | Client-side `/api/projects` fetch + large base64 images, Framer Motion initial `opacity: 0` contrast errors, `#C1603A` contrast (`3.89`), `heading-order` (`h1` -> `h3`), `favicon.ico` 404 |
| `/matrix` | 99 | 95 | 96 | 100 | 0.9 s | 0 | 110 ms | `#C1603A` contrast (`3.89`), React hydration errors (`Footer.jsx`), `favicon.ico` 404 |
| `/contact` | 99 | 95 | 96 | 100 | 2.2 s | 0 | 20 ms | `#C1603A` contrast (`3.89` on labels & button), React hydration errors (`Footer.jsx`), `favicon.ico` 404 |
| `/projects/cloudforge-...` | **64** | 100 | 96 | 100 | **6.3 s** | 0 | 160 ms | 1.13 MB raw HTML from inline base64 PNG + dynamic SSR latency (`server-response-time`), `favicon.ico` 404 |

---

## 5. Additional Entity & Content Gaps Identified

1. **Email Conflict:** `shashankgowdanb50@gmail.com` (`ContactTeaser.jsx`, `/contact`) vs `shashankgowdanb166@gmail.com` (`Footer.jsx`, `layout.jsx` JSON-LD, `ContactAPI.jsx`). Confirmed primary email: **`shashankgowdanb50@gmail.com`**.
2. **Dead Link:** `Footer.jsx` renders `<a href="#">Twitter/X</a>`.
3. **Unverifiable / Synthetic Claims:**
   - `Vision.jsx`: `"The top 1% of engineering isn't just about writing code..."`
   - `scripts/update-business-impact.js` / Firestore `learned` fields: synthetic cycled bullets (`"Achieved 60fps rendering, resulting in a 40% drop in bounce rate."`, `"Reduced latency by 45%..."`, `"Optimized bundle size by 40%, scoring 98/100 on Google Lighthouse."`, etc.).
4. **Skills Drift:** `/` (`SkillsTeaser.jsx`) lists `Kubernetes`, `Supabase`, `Appwrite`, `Java`, `Linux Kernel`, while `/matrix` lists `TensorFlow & PyTorch`, `HuggingFace`, `RAG`, `OpenCV`, `React Native`, `Electron.js`, `PyWebView`, `Flutter`, `Terraform`, `Kali Linux`, etc., omitting `Kubernetes`, `Supabase`, `Appwrite`.
5. **Project Case Study Gaps:**
   - Card links use `"Case Study"`, `"Preview"`, `"GitHub"` (non-descriptive anchor text).
   - `/projects/[id]` lacks `generateStaticParams`, related projects, visible breadcrumbs, role metadata, and real last-updated date; fallback generic boilerplate is injected when `problem`/`built`/`learned` are missing.
   - `Voktra OS` (mentioned in `/about` and `/matrix`) is missing from Firestore and returns `404` at `/projects/voktra-os`.
6. **Accessibility & Hydration Issues:**
   - Missing skip-to-content link.
   - `Footer.jsx` renders live `new Date().toLocaleTimeString(...)` during SSR, triggering React hydration errors #418/#423/#425 on every page.
   - `/contact` inputs lack `id`/`htmlFor` associations.
   - `#C1603A` on `#FAF6F0` fails WCAG AA 4.5:1 (`3.89:1`).
   - `prefers-reduced-motion` is not respected for Framer Motion animations.
