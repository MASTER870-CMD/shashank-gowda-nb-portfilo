import React from 'react';
import { siteConfig } from '@/config/site';
import { getContactPageSchema, getFAQSchema, getBreadcrumbSchema } from '@/lib/schema';

export const metadata = {
  title: siteConfig.routes.contact.title,
  description: siteConfig.routes.contact.description,
  alternates: {
    canonical: `${siteConfig.siteUrl}/contact`,
  },
  openGraph: {
    title: `${siteConfig.routes.contact.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.contact.description,
    url: `${siteConfig.siteUrl}/contact`,
    images: [siteConfig.ogImage.url],
    type: 'website',
  },
  twitter: {
    card: 'summary_large_image',
    title: `${siteConfig.routes.contact.title} | ${siteConfig.siteName}`,
    description: siteConfig.routes.contact.description,
    images: [siteConfig.ogImage.url],
  },
};

export default function ContactLayout({ children }) {
  const jsonLd = [
    getContactPageSchema(),
    getFAQSchema(siteConfig.faqs),
    getBreadcrumbSchema([
      { name: 'Home', path: '/' },
      { name: 'Contact', path: '/contact' },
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
