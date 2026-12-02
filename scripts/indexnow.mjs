#!/usr/bin/env node
/**
 * IndexNow submission script for Bing & Yandex.
 * Note: Google does NOT support IndexNow, and Google's Indexing API is strictly
 * restricted to JobPosting and BroadcastEvent (livestream) pages.
 */
import fs from 'fs';
import path from 'path';

function getSiteConfigValues() {
  const siteTs = fs.readFileSync(path.join(process.cwd(), 'src', 'config', 'site.ts'), 'utf8');
  const urlMatch = siteTs.match(/RAW_SITE_URL\s*=\s*[\s\S]*?'(https?:\/\/[^']+)'/);
  const keyMatch = siteTs.match(/indexNowKey:\s*'([a-f0-9]+)'/);
  const siteUrl = (process.env.NEXT_PUBLIC_SITE_URL || urlMatch?.[1] || 'https://shashank-gowda-nb-portfilo.vercel.app').replace(/\/+$/, '');
  const key = keyMatch?.[1] || 'a8f4c2e91b7d40358e6f1a2b9c3d4e5f';
  return { siteUrl, key };
}

async function getSitemapUrls(siteUrl) {
  const res = await fetch(`${siteUrl}/sitemap.xml`);
  if (!res.ok) {
    throw new Error(`Failed to fetch ${siteUrl}/sitemap.xml (HTTP ${res.status})`);
  }
  const xml = await res.text();
  return [...xml.matchAll(/<loc>(.*?)<\/loc>/g)].map((m) => m[1].trim());
}

async function main() {
  const { siteUrl, key } = getSiteConfigValues();
  const host = new URL(siteUrl).host;
  const keyLocation = `${siteUrl}/${key}.txt`;

  const urlList = await getSitemapUrls(siteUrl);
  if (urlList.length === 0) {
    throw new Error('No URLs found in sitemap.xml');
  }

  console.log(`Submitting ${urlList.length} URLs to IndexNow for host ${host}...`);
  const payload = {
    host,
    key,
    keyLocation,
    urlList,
  };

  const res = await fetch('https://api.indexnow.org/indexnow', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json; charset=utf-8' },
    body: JSON.stringify(payload),
  });

  if (res.status === 200 || res.status === 202) {
    console.log(`IndexNow accepted ${urlList.length} URLs (HTTP ${res.status}).`);
  } else {
    const body = await res.text();
    throw new Error(`IndexNow failed with HTTP ${res.status}: ${body}`);
  }
}

main().catch((err) => {
  console.error('[INDEXNOW_ERROR]', err.message);
  process.exit(1);
});
