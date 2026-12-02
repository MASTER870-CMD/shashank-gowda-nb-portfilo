import React from 'react';
import { siteConfig } from '@/config/site';
import { getMatrixPageSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: siteConfig.routes.matrix.title,
  description: siteConfig.routes.matrix.description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/matrix`,
  },
  openGraph: {
    title: `${siteConfig.routes.matrix.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.matrix.description,
    url: `${siteConfig.siteUrl}/matrix`,
    images: [siteConfig.ogImage.url],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.routes.matrix.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.matrix.description,
    images: [siteConfig.ogImage.url],
  },
};

export default function MatrixLayout({ children }) {
  const jsonLd = [
    getMatrixPageSchema(),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Skills & Toolkit', path: '/matrix' },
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
