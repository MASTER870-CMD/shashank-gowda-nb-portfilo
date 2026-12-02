import React from 'react';
import { siteConfig } from '@/config/site';
import { getProfilePageSchema, getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: siteConfig.routes.about.title,
  description: siteConfig.routes.about.description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/about`,
  },
  openGraph: {
    title: `${siteConfig.routes.about.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.about.description,
    url: `${siteConfig.siteUrl}/about`,
    images: [siteConfig.ogImage.url],
    type: 'profile',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.routes.about.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.about.description,
    images: [siteConfig.ogImage.url],
  },
};

export default function AboutLayout({ children }) {
  const jsonLd = [
    getProfilePageSchema(),
    getFAQSchema(siteConfig.faqs),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'About', path: '/about' },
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
