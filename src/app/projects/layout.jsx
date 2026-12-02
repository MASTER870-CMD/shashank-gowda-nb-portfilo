import React from 'react';
import { siteConfig } from '@/config/site';
import { getProjectsCollectionSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: siteConfig.routes.projects.title,
  description: siteConfig.routes.projects.description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/projects`,
  },
  openGraph: {
    title: `${siteConfig.routes.projects.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.projects.description,
    url: `${siteConfig.siteUrl}/projects`,
    images: [siteConfig.ogImage.url],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.routes.projects.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.projects.description,
    images: [siteConfig.ogImage.url],
  },
};

export default function ProjectsLayout({ children }) {
  const jsonLd = [
    getProjectsCollectionSchema(siteConfig.projects),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Projects', path: '/projects' },
    ]),
  ];

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />
      {children}
    </>
  );
}
