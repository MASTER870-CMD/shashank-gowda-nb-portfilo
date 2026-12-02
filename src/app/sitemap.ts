import fs from 'fs';
import path from 'path';
import type { MetadataRoute } from 'next';
import { siteConfig } from '@/config/site';

const EXCLUDED_SEGMENTS = new Set(['admin', 'api', 'skills']);

function discoverStaticRoutes(appDir: string, currentPrefix = ''): string[] {
  const routes: string[] = [];
  const entries = fs.readdirSync(appDir, { withFileTypes: true });

  const hasPage = entries.some(
    (e) => e.isFile() && /^page\.(js|jsx|ts|tsx)$/.test(e.name)
  );
  if (hasPage) {
    routes.push(currentPrefix || '/');
  }

  for (const entry of entries) {
    if (!entry.isDirectory()) continue;
    const name = entry.name;
    if (name.startsWith('[') || name.startsWith('_') || name.startsWith('.') || EXCLUDED_SEGMENTS.has(name)) {
      continue;
    }
    routes.push(...discoverStaticRoutes(path.join(appDir, name), `${currentPrefix}/${name}`));
  }

  return routes;
}

const routeMetaMap: Record<string, { lastmod: string; images?: string[] }> = {
  '/': {
    lastmod: siteConfig.routes.home.dateModified,
    images: [`${siteConfig.siteUrl}${siteConfig.person.image}`, `${siteConfig.siteUrl}${siteConfig.ogImage.url}`],
  },
  '/about': {
    lastmod: siteConfig.routes.about.dateModified,
    images: [`${siteConfig.siteUrl}${siteConfig.person.image}`],
  },
  '/projects': {
    lastmod: siteConfig.routes.projects.dateModified,
  },
  '/matrix': {
    lastmod: siteConfig.routes.matrix.dateModified,
  },
  '/contact': {
    lastmod: siteConfig.routes.contact.dateModified,
  },
};

export default function sitemap(): MetadataRoute.Sitemap {
  const appDir = path.join(process.cwd(), 'src', 'app');
  const discoveredRoutes = discoverStaticRoutes(appDir);

  const staticEntries: MetadataRoute.Sitemap = discoveredRoutes.map((routePath) => {
    const meta = routeMetaMap[routePath];
    return {
      url: routePath === '/' ? siteConfig.siteUrl : `${siteConfig.siteUrl}${routePath}`,
      lastModified: new Date(meta?.lastmod || siteConfig.lastUpdated),
      ...(meta?.images ? { images: meta.images } : {}),
    };
  });

  const projectEntries: MetadataRoute.Sitemap = siteConfig.projects.map((project) => ({
    url: `${siteConfig.siteUrl}/projects/${project.slug}`,
    lastModified: new Date(project.dateModified),
    images: [`${siteConfig.siteUrl}${project.image}`],
  }));

  return [...staticEntries, ...projectEntries];
}
