import type { Metadata } from 'next';
import { Inter, Onest } from 'next/font/google';
import './globals.css';
import { ShortlistProvider } from '@/components/ShortlistContext';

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

export const metadata: Metadata = {
  title: 'NEST — Creator-Led Agency',
  description:
    'NEST is a creator-led agency in New Delhi: influencer campaigns, UGC, creator management and social media.',
  openGraph: {
    title: 'NEST — Creator-Led Agency',
    description:
      'NEST is a creator-led agency in New Delhi: influencer campaigns, UGC, creator management and social media.',
    type: 'website',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${onest.variable} ${inter.variable}`}>
      <body className="font-body bg-[#0C0C0C] text-[#0C0C0C] antialiased">
        <ShortlistProvider>{children}</ShortlistProvider>
      </body>
    </html>
  );
}
