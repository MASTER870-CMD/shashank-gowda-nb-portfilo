import './globals.css';
import localFont from 'next/font/local';
import { siteConfig } from '@/config/site';
import { getPersonSchema, getWebSiteSchema } from '@/lib/schema';

const epilogue = localFont({
  src: './fonts/epilogue-latin.woff2',
  weight: '400 700',
  style: 'normal',
  variable: '--font-epilogue',
  display: 'swap',
});

const literata = localFont({
  src: [
    { path: './fonts/literata-latin.woff2', weight: '400 700', style: 'normal' },
    { path: './fonts/literata-latin-italic.woff2', weight: '400 700', style: 'italic' },
  ],
  variable: '--font-literata',
  display: 'swap',
});

export const viewport = {
  themeColor: siteConfig.themeColor,
};

export const metadata = {
  metadataBase: new URL(siteConfig.siteUrl),
  title: {
    default: siteConfig.routes.home.title,
    template: siteConfig.titleTemplate,
  },
  description: siteConfig.routes.home.description,
  authors: [{ name: siteConfig.person.name, url: siteConfig.siteUrl }],
  creator: siteConfig.person.name,
  manifest: '/site.webmanifest',
  icons: {
    icon: [
      { url: '/favicon.ico', sizes: '32x32' },
      { url: '/icon.svg', type: 'image/svg+xml' },
      { url: '/icon-192.png', sizes: '192x192', type: 'image/png' },
      { url: '/icon-512.png', sizes: '512x512', type: 'image/png' },
    ],
    apple: [{ url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' }],
  },
  openGraph: {
    type: 'website',
    locale: siteConfig.locale,
    url: siteConfig.siteUrl,
    title: siteConfig.routes.home.title,
    description: siteConfig.routes.home.description,
    siteName: `${siteConfig.siteName} Portfolio`,
    images: [
      {
        url: siteConfig.ogImage.url,
        width: siteConfig.ogImage.width,
        height: siteConfig.ogImage.height,
        alt: siteConfig.ogImage.alt,
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: siteConfig.routes.home.title,
    description: siteConfig.routes.home.description,
    images: [siteConfig.ogImage.url],
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
};

export default function RootLayout({ children }) {
  const jsonLd = [getPersonSchema(), getWebSiteSchema()];

  return (
    <html lang={siteConfig.language} className={`${epilogue.variable} ${literata.variable}`}>
      <head>
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
        />
      </head>
      <body className="bg-[#FAF6F0] text-[#24211E] min-h-screen selection:bg-[#AA4B27] selection:text-[#FAF6F0] font-sans antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-[100] focus:px-4 focus:py-2 focus:bg-[#24211E] focus:text-[#FAF6F0] focus:font-bold focus:text-sm"
        >
          Skip to main content
        </a>
        {children}
      </body>
    </html>
  );
}
