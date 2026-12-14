import type { Metadata, Viewport } from 'next';
import { Inter, Onest } from 'next/font/google';
import './globals.css';
import { ShortlistProvider } from '@/components/ShortlistContext';
import JsonLd from '@/components/JsonLd';
import AnalyticsScripts from '@/components/AnalyticsScripts';
import {
  BRAND_ENTITY,
  buildLocalBusinessSchema,
  buildOrganizationSchema,
  buildWebSiteSchema,
  getSiteUrl,
} from '@/lib/seo';

const onest = Onest({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700', '800', '900'],
  variable: '--font-onest',
  display: 'swap',
});

const inter = Inter({
  subsets: ['latin'],
  weight: ['400', '500', '600', '700'],
  variable: '--font-inter',
  display: 'swap',
});

export const viewport: Viewport = {
  themeColor: BRAND_ENTITY.themeColor,
  width: 'device-width',
  initialScale: 1,
};

const googleVerification = process.env.GOOGLE_SITE_VERIFICATION?.trim();
const yandexVerification = process.env.YANDEX_SITE_VERIFICATION?.trim();
const bingVerification = process.env.BING_SITE_VERIFICATION?.trim();

export const metadata: Metadata = {
  metadataBase: new URL(getSiteUrl()),
  applicationName: `${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
  title: {
    default: 'NEST — Gen Z Creator-Led Agency in New Delhi',
    template: '%s',
  },
  description: BRAND_ENTITY.description,
  keywords: [
    'NEST agency',
    'Hey NEST',
    'influencer marketing agency New Delhi',
    'Gen Z creator agency India',
    'UGC agency India',
    'Instagram Reels agency Delhi',
    'creator talent management Delhi',
    'social media agency CR Park',
  ],
  authors: [{ name: BRAND_ENTITY.legalName, url: getSiteUrl() }],
  creator: BRAND_ENTITY.legalName,
  publisher: BRAND_ENTITY.legalName,
  category: 'Marketing & Advertising',
  manifest: '/site.webmanifest',
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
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
  openGraph: {
    type: 'website',
    locale: BRAND_ENTITY.locale,
    siteName: `${BRAND_ENTITY.name} — ${BRAND_ENTITY.tagline}`,
    title: 'NEST — Gen Z Creator-Led Agency in New Delhi',
    description: BRAND_ENTITY.description,
    url: getSiteUrl(),
    images: [
      {
        url: '/opengraph-image',
        width: 1200,
        height: 630,
        alt: 'NEST — Gen Z Creator-Led Agency in New Delhi',
      },
    ],
  },
  twitter: {
    card: 'summary_large_image',
    title: 'NEST — Gen Z Creator-Led Agency in New Delhi',
    description: BRAND_ENTITY.description,
    images: ['/opengraph-image'],
  },
  ...(googleVerification || yandexVerification || bingVerification
    ? {
        verification: {
          ...(googleVerification ? { google: googleVerification } : {}),
          ...(yandexVerification ? { yandex: yandexVerification } : {}),
          ...(bingVerification
            ? { other: { 'msvalidate.01': bingVerification } }
            : {}),
        },
      }
    : {}),
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en-IN" className={`${onest.variable} ${inter.variable}`}>
      <body className="font-body bg-[#0C0C0C] text-[#0C0C0C] antialiased">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[100] focus:rounded-full focus:bg-[#C6FF3D] focus:px-5 focus:py-3 focus:font-bold focus:text-[#0C0C0C] focus:shadow-lg"
        >
          Skip to main content
        </a>
        <JsonLd data={buildOrganizationSchema()} />
        <JsonLd data={buildLocalBusinessSchema()} />
        <JsonLd data={buildWebSiteSchema()} />
        <ShortlistProvider>{children}</ShortlistProvider>
        <AnalyticsScripts />
      </body>
    </html>
  );
}
