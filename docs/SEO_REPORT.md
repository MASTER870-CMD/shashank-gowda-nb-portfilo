# Technical SEO, AEO, GEO & Performance Overhaul Report

**Site:** `https://shashank-gowda-nb-portfilo.vercel.app`  
**Branch:** `seo-auto`  
**Date:** 2026-12-02  

---

## 1. Recon Summary (Before)

- **Framework & Router:** Next.js `14.2.35` App Router (`src/app/`) with Tailwind CSS `3.4.16`.
- **Routes Audited:** `/`, `/about`, `/projects`, `/projects/[id]`, `/matrix`, `/skills` (redirect), `/contact`, `/admin` (`noindex`).
- **Critical Gaps Found:**
  - `/` ("Selected Work") and `/projects` fetched projects client-side via `useProjects()`, shipping empty `<SkeletonGrid />` placeholders in raw HTML (`27` words on `/projects`).
  - `/projects/[id]` had no `generateStaticParams()`, embedded 300KB–768KB base64 images directly in HTML/JSON-LD (up to `2.92 MB` raw HTML), and returned `404` for `Voktra OS`.
  - Email conflict across files (`shashankgowdanb50@gmail.com` vs `shashankgowdanb166@gmail.com`) and dead `href="#"` Twitter/X link in `Footer.jsx`.
  - `meta keywords` stuffed with 33 terms; `preview.png` was `746x953` instead of `1200x630`; missing favicons (`404`), `site.webmanifest` (`404`), `/llms.txt` (`404`), `/llms-full.txt` (`404`), and security headers.
  - `Footer.jsx` rendered live `new Date().toLocaleTimeString()` during SSR, causing React hydration errors (`#418/#423/#425`) on every page.
  - `#C1603A` on `#FAF6F0` failed WCAG AA contrast (`3.89:1`).

---

## 2. What Changed

1. **Single Source of Truth (`src/config/site.ts`):** Centralized `siteUrl` (reading `NEXT_PUBLIC_SITE_URL`), person facts, confirmed email (`shashankgowdanb50@gmail.com`), education (`NTTF, Bengaluru`), socials (removed dead `#` X link), aligned skills across `/` and `/matrix`, FAQs, and all **28 real projects** (26 from Firestore + `Voktra OS` + `Midas Banking Core`). Extracted all 26 inline base64 Firestore images to static files in `public/images/projects/`. Stripped fabricated `**Business Impact Metrics:**` bullets.
2. **Server-Rendered Content & Static Case Studies:**
   - `/` (`ProjectGrid.jsx`) and `/projects` (`ProjectsArchiveClient.jsx` fed by Server Component `src/app/projects/page.jsx`) now render all projects in static HTML with zero client-side loading skeletons.
   - Created `src/app/projects/[slug]/page.jsx` with `generateStaticParams()` pre-building all 28 project case studies (`Problem`, `What I Built`, `Outcome & Verification`, tech stack, role, `Last updated`, GitHub/live links, breadcrumbs, related projects, and descriptive anchor text).
3. **On-Page Technical SEO, Headers & Assets:**
   - Removed `meta keywords`, added `%s | Shashank Gowda NB` title template, unique titles/descriptions, self-referencing absolute canonicals, and `<html lang="en-IN">`.
   - Generated a real `1200x630` OG image (`public/images/og-image.png`), full favicon set (`favicon.ico`, `icon.svg`, `apple-touch-icon.png`, `icon-192.png`, `icon-512.png`), and `public/site.webmanifest`.
   - Added security & immutable caching headers, `trailingSlash: false`, and permanent `/skills -> /matrix` redirect in `next.config.mjs` and `vercel.json`.
   - Upgraded `src/app/not-found.jsx` with `noindex` and site navigation.
4. **Automatic Sitemap, Robots & IndexNow:**
   - `src/app/sitemap.ts` scans `src/app/` routes at build time + `siteConfig.projects` (33 indexable URLs, real `lastmod`, image sitemap entries, excluding `/admin`, `/api`, `/skills`, `404`).
   - `src/app/robots.ts` explicitly allows `Googlebot`, `Bingbot`, `GPTBot`, `OAI-SearchBot`, `ChatGPT-User`, `ClaudeBot`, `Claude-SearchBot`, `PerplexityBot`, `Google-Extended`, `Applebot`, `Applebot-Extended`, `CCBot`.
   - Added IndexNow key file (`public/a8f4c2e91b7d40358e6f1a2b9c3d4e5f.txt`) and `npm run indexnow` (`scripts/indexnow.mjs`). **Note:** IndexNow notifies Bing and Yandex; Google does not support IndexNow, and Google's Indexing API is restricted solely to `JobPosting` and `BroadcastEvent` (livestream) pages.
5. **GEO (`/llms.txt` & `/llms-full.txt`):**
   - Static route handlers (`src/app/llms.txt/route.ts` and `src/app/llms-full.txt/route.ts`) generated from `siteConfig` at build time. *(Note: `llms.txt` is an emerging convention and not a guaranteed ranking factor.)*
6. **Connected JSON-LD Structured Data (`src/lib/schema.ts`):**
   - Server-rendered JSON-LD linked by `@id: https://shashank-gowda-nb-portfilo.vercel.app/#person` (`Person` + `WebSite` on `/`, `ProfilePage` + `FAQPage` on `/about`, `CollectionPage` + `ItemList` on `/projects`, `SoftwareSourceCode`/`CreativeWork` on `/projects/[slug]`, `WebPage` on `/matrix`, `ContactPage` + `FAQPage` on `/contact`, and `BreadcrumbList` on all non-home pages).
7. **AEO:** Added Quick Facts, 40–60 word direct answer to `"Who is Shashank Gowda NB?"`, domain comparison table, 7 visible Q&As with matching `FAQPage` JSON-LD, and `Last updated` dates on `/about` and project pages.
8. **Postbuild Guard & CI (`scripts/seo-guard.mjs`, `.github/workflows/seo.yml`):**
   - Runs automatically on `postbuild` (`npm run build`) and fails the build if any route/project is missing from `sitemap.xml`, any URL returns non-200, any page lacks `title`/`description`/`canonical`/`<h1>`, `meta keywords` exists, JSON-LD is invalid, or any internal link is broken.
9. **Performance & Accessibility:**
   - Self-hosted `Epilogue` & `Literata` via `next/font/google` (`display: 'swap'`), `next/image` with explicit dimensions & `priority` on Hero LCP, `prefers-reduced-motion` support, skip-to-content link, form `htmlFor`/`id` labels, `#AA4B27` WCAG AA contrast (`5.21:1`), and fixed `Footer.jsx` React hydration mismatch.

---

## 3. Before / After Comparison

### Raw HTML & Indexability (`curl`, No JavaScript)

| Metric | Before | After |
| --- | --- | --- |
| Indexable URLs in `sitemap.xml` | 31 (with fake `lastmod = now`) | **33** (auto-scanned routes + 28 projects, real `lastmod`) |
| `/` Raw HTML Words / Selected Work | 255 words / Empty `<SkeletonGrid />` | **620 words** / 4 projects in raw HTML |
| `/projects` Raw HTML Words | **27 words** (empty skeleton) | **1,547 words** (all 28 projects in raw HTML) |
| `/projects/cloudforge-...` Raw HTML Size | **1.13 MB** (inline base64 PNG) | **75.5 KB** (static `/images/projects/...`) |
| `/projects/razorrecover-...` Raw HTML Size | **2.92 MB** (inline base64 PNG) | **90.4 KB** (static `/images/projects/...`) |
| `/projects/voktra-os` | `404` | **`200`** (SSG) |
| `/llms.txt` & `/llms-full.txt` | `404` | **`200`** (703 & 8,656 words) |
| `/favicon.ico` & `/site.webmanifest` | `404` | **`200`** |

### Lighthouse Scores (Mobile Default, Local Production Build)

| Route | Before (Perf / A11y / BP / SEO) | After (Perf / A11y / BP / SEO) | LCP Before -> After |
| --- | --- | --- | --- |
| `/` | 95 / 96 / 96 / 100 | **94 / 100 / 100 / 100** | 2.7 s -> 3.1 s (TBT 120ms -> 30ms, CLS 0) |
| `/about` | 95 / 100 / 96 / 100 | **99 / 100 / 100 / 100** | 2.5 s -> **0.8 s** |
| `/projects` | **62 / 94 / 96 / 100** | **98 / 100 / 100 / 100** | 14.4 s -> **1.1 s** |
| `/matrix` | 99 / 95 / 96 / 100 | **98 / 100 / 100 / 100** | 0.9 s -> **0.8 s** |
| `/contact` | 99 / 95 / 96 / 100 | **99 / 100 / 100 / 100** | 2.2 s -> **0.8 s** |
| `/projects/cloudforge-...` | **64 / 100 / 96 / 100** | **99 / 100 / 100 / 100** | 6.3 s -> **0.8 s** |

---

## 4. Assumptions & TODOs

- **Primary Email:** Standardized on `shashankgowdanb50@gmail.com` everywhere per your confirmation; `shashankgowdanb166@gmail.com` was removed.
- **X / Twitter Link:** Removed the dead `href="#"` link in `Footer.jsx` since no X handle was provided. **TODO:** Add `socials.x` in `src/config/site.ts` if you create/confirm an X profile.
- **Contact Form:** `/contact` currently handles submission client-side with a confirmation banner and direct email fallback (`shashankgowdanb50@gmail.com`) because the Express backend (`server/`) is not deployed as part of the Vercel Next.js build. **TODO:** Wire `/contact` to an email service (e.g., Resend/Formspree) or deployed API if you want server-side form delivery.
- **Legacy Static Files:** Legacy HTML files (`index.html`, `more_project/*`, `admin.html`) were left untouched in the repo outside `src/` and `public/`.

---

## 5. Entity Consistency Checklist

Keep these identical across **GitHub**, **LinkedIn**, and **Portfolio (`src/config/site.ts`)**:
- **Name:** `Shashank Gowda NB`
- **Headline / Role:** `AI Engineer & Full-Stack Developer`
- **Location:** `Bengaluru, Karnataka, India`
- **Education:** `Nettur Technical Training Foundation (NTTF), Bengaluru`
- **Email:** `shashankgowdanb50@gmail.com`
- **Canonical URL:** `https://shashank-gowda-nb-portfilo.vercel.app`

---

## 6. Manual Checklist (Requires Your Action)

- [ ] **Google Search Console:** Add `https://shashank-gowda-nb-portfilo.vercel.app` as a property, submit `/sitemap.xml`, and use **URL Inspection → Request Indexing** once for `/`, `/about`, `/projects`, `/matrix`, and `/contact`.
- [ ] **Bing Webmaster Tools:** Add the site (or import directly from Google Search Console) and submit `/sitemap.xml`. After each production deploy, run `npm run indexnow` to notify Bing/Yandex.
- [ ] **GitHub:** Set the Website field on your GitHub profile (`MASTER870-CMD`) and on each project repository to `https://shashank-gowda-nb-portfilo.vercel.app` (or the specific `/projects/<slug>` URL).
- [ ] **LinkedIn:** Add the portfolio URL to your LinkedIn **Contact Info** and **Featured** section.
- [ ] **Custom Domain Migration (when ready):** Connect your custom domain (e.g. `shashankgowdanb.dev`) in Vercel, update `NEXT_PUBLIC_SITE_URL` / `RAW_SITE_URL` in `src/config/site.ts`, and configure `301` redirects from `shashank-gowda-nb-portfilo.vercel.app` to the custom domain.
- [ ] **Post-Deploy Schema Check:** Run Google Rich Results Test and Schema Markup Validator on `/`, `/about`, `/projects`, and a `/projects/[slug]` page after Vercel deploys.
