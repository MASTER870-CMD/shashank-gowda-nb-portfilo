#!/usr/bin/env node
/**
 * Postbuild SEO / AEO / GEO Guard
 * Boots the built Next.js server on a local port and fails the build (exit 1) if:
 * - Any indexable route or project detail page is missing from sitemap.xml
 * - Any sitemap URL does not return HTTP 200
 * - Any page lacks title, meta description, canonical, or exactly 1 H1
 * - Any page still contains <meta name="keywords">
 * - Any JSON-LD block is invalid JSON or missing @context/@type
 * - Any internal link is broken (>= 400)
 * - robots.txt, llms.txt, llms-full.txt, favicon.ico, site.webmanifest fail
 * - 404 page does not return HTTP 404 + noindex
 */
import fs from 'fs';
import path from 'path';
import { spawn } from 'child_process';

const PORT = 3099;
const BASE_URL = `http://127.0.0.1:${PORT}`;
const EXCLUDED_DIRS = new Set(['admin', 'api', 'skills']);

function discoverRoutes(appDir, prefix = '') {
  const routes = [];
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (entry.isFile() && /^page\.(js|jsx|ts|tsx)$/.test(entry.name)) {
      routes.push(prefix || '/');
    }
  }
  for (const entry of fs.readdirSync(appDir, { withFileTypes: true })) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (name.startsWith('[') || name.startsWith('_') || name.startsWith('.') || EXCLUDED_DIRS.has(name)) {
      continue;
    }
    routes.push(...discoverRoutes(path.join(appDir, name), `${prefix}/${name}`));
  }
  return routes;
}

function getExpectedProjectSlugs() {
  const siteTs = fs.readFileSync(path.join(process.cwd(), 'src', 'config', 'site.ts'), 'utf8');
  return [...siteTs.matchAll(/"slug":\s*"([^"]+)"/g)].map((m) => m[1]);
}

function getConfiguredSiteUrl() {
  const siteTs = fs.readFileSync(path.join(process.cwd(), 'src', 'config', 'site.ts'), 'utf8');
  const m = siteTs.match(/RAW_SITE_URL\s*=\s*[\s\S]*?'(https?:\/\/[^']+)'/);
  return (process.env.NEXT_PUBLIC_SITE_URL || m?.[1] || 'https://shashank-gowda-nb-portfilo.vercel.app').replace(/\/+$/, '');
}

async function waitForServer(timeoutMs = 30000) {
  const start = Date.now();
  while (Date.now() - start < timeoutMs) {
    try {
      const res = await fetch(`${BASE_URL}/robots.txt`);
      if (res.ok) return;
    } catch {
      // retry
    }
    await new Promise((r) => setTimeout(r, 300));
  }
  throw new Error('Timed out waiting for next start on port ' + PORT);
}

async function main() {
  const nextBin = path.join(process.cwd(), 'node_modules', 'next', 'dist', 'bin', 'next');
  const server = spawn(process.execPath, [nextBin, 'start', '-p', String(PORT)], {
    stdio: ['ignore', 'pipe', 'pipe'],
    env: { ...process.env, NODE_ENV: 'production' },
  });

  const errors = [];
  try {
    await waitForServer();

    const siteUrl = getConfiguredSiteUrl();
    const expectedRoutes = discoverRoutes(path.join(process.cwd(), 'src', 'app'));
    const expectedSlugs = getExpectedProjectSlugs();

    // 1. Check required static & GEO endpoints
    for (const p of ['/robots.txt', '/llms.txt', '/llms-full.txt', '/favicon.ico', '/site.webmanifest']) {
      const res = await fetch(`${BASE_URL}${p}`);
      if (res.status !== 200) errors.push(`Endpoint ${p} returned HTTP ${res.status} (expected 200)`);
    }

    // 2. Check 404 status + noindex
    const res404 = await fetch(`${BASE_URL}/__seo_guard_nonexistent_404__`);
    const html404 = await res404.text();
    if (res404.status !== 404) errors.push(`404 test route returned HTTP ${res404.status} (expected 404)`);
    if (!/noindex/i.test(html404)) errors.push('404 page is missing noindex meta tag');

    // 3. Check sitemap.xml
    const smRes = await fetch(`${BASE_URL}/sitemap.xml`);
    if (smRes.status !== 200) {
      errors.push(`/sitemap.xml returned HTTP ${smRes.status}`);
    }
    const smXml = await smRes.text();
    const smUrls = [...smXml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
    const smPathSet = new Set(
      smUrls.map((u) => {
        const pathname = new URL(u).pathname;
        return pathname === '/' ? '/' : pathname.replace(/\/+$/, '');
      })
    );

    for (const r of expectedRoutes) {
      if (!smPathSet.has(r)) errors.push(`Route ${r} is missing from /sitemap.xml`);
    }
    for (const slug of expectedSlugs) {
      if (!smPathSet.has(`/projects/${slug}`)) {
        errors.push(`Project detail page /projects/${slug} is missing from /sitemap.xml`);
      }
    }

    // 4. Crawl every sitemap URL and collect internal links
    const internalLinks = new Set();
    for (const fullUrl of smUrls) {
      const pathname = new URL(fullUrl).pathname || '/';
      const res = await fetch(`${BASE_URL}${pathname}`, { redirect: 'manual' });
      if (res.status !== 200) {
        errors.push(`Sitemap URL ${pathname} returned HTTP ${res.status} (expected 200)`);
        continue;
      }
      const html = await res.text();
      const titleMatch = html.match(/<title[^>]*>([\s\S]*?)<\/title>/i);
      const descMatch = html.match(/<meta[^>]*name=["']description["'][^>]*content=["']([^"']*)["']/i);
      const canonicalMatch = html.match(/<link[^>]*rel=["']canonical["'][^>]*href=["']([^"']*)["']/i);
      const keywordsMatch = html.match(/<meta[^>]*name=["']keywords["']/i);
      const h1Matches = [...html.matchAll(/<h1[^>]*>([\s\S]*?)<\/h1>/gi)];

      if (!titleMatch || !titleMatch[1].trim()) errors.push(`${pathname}: missing <title>`);
      if (!descMatch || !descMatch[1].trim()) errors.push(`${pathname}: missing meta description`);
      if (!canonicalMatch || !canonicalMatch[1].startsWith(siteUrl)) {
        errors.push(`${pathname}: missing or non-absolute canonical (${canonicalMatch?.[1] || 'none'})`);
      }
      if (keywordsMatch) errors.push(`${pathname}: forbidden <meta name="keywords"> present`);
      if (h1Matches.length !== 1) errors.push(`${pathname}: expected exactly 1 <h1>, found ${h1Matches.length}`);

      const jsonLds = [...html.matchAll(/<script[^>]*type=["']application\/ld\+json["'][^>]*>([\s\S]*?)<\/script>/gi)];
      if (jsonLds.length === 0) errors.push(`${pathname}: missing JSON-LD structured data`);
      for (const block of jsonLds) {
        try {
          const parsed = JSON.parse(block[1]);
          const items = Array.isArray(parsed) ? parsed : [parsed];
          for (const item of items) {
            if (!item['@context'] || !item['@type']) {
              errors.push(`${pathname}: JSON-LD item missing @context or @type`);
            }
          }
        } catch (e) {
          errors.push(`${pathname}: invalid JSON-LD (${e.message})`);
        }
      }

      for (const hrefMatch of html.matchAll(/<a[^>]*href=["'](\/[^"'#?]*)["']/gi)) {
        const target = hrefMatch[1];
        if (!target.startsWith('/_next/')) internalLinks.add(target);
      }
    }

    // 5. Verify all internal links resolve without 4xx/5xx
    for (const linkPath of internalLinks) {
      const res = await fetch(`${BASE_URL}${linkPath}`, { redirect: 'follow' });
      if (res.status >= 400) {
        errors.push(`Broken internal link ${linkPath} -> HTTP ${res.status}`);
      }
    }

    if (errors.length > 0) {
      console.error('\n[SEO-GUARD FAILED] Found', errors.length, 'issue(s):');
      for (const err of errors) console.error(' -', err);
      process.exitCode = 1;
    } else {
      console.log(`\n[SEO-GUARD PASSED] Verified ${smUrls.length} sitemap URLs, ${internalLinks.size} internal links, JSON-LD, meta tags, robots.txt, llms.txt, and 404 handling.`);
    }
  } finally {
    server.kill('SIGTERM');
  }
}

main().catch((err) => {
  console.error('[SEO-GUARD ERROR]', err);
  process.exit(1);
});
