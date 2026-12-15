import type { Metadata } from 'next';
import { Header } from '@/components/layout/Header';
import { Footer } from '@/components/layout/Footer';
import { AnalyticsProvider } from '@/lib/analytics';
import { SITE_NAME, SITE_TAGLINE, SITE_DESCRIPTION, SITE_URL } from '@/lib/constants';
import './globals.css';

export const metadata: Metadata = {
  title: {
    template: `%s | ${SITE_NAME}`,
    default: `${SITE_NAME} — ${SITE_TAGLINE}`,
  },
  description: SITE_DESCRIPTION,
  metadataBase: new URL(SITE_URL),
  alternates: {
    canonical: SITE_URL,
  },
  openGraph: {
    siteName: SITE_NAME,
    type: 'website',
    locale: 'en_IN',
  },
  twitter: {
    card: 'summary_large_image',
  },
  robots: {
    index: true,
    follow: true,
  },
  icons: {
    icon: [
      { url: '/favicon.ico' },
      { url: '/icon.png', type: 'image/png', sizes: '512x512' },
      { url: '/favicon-32x32.png', type: 'image/png', sizes: '32x32' },
      { url: '/favicon-16x16.png', type: 'image/png', sizes: '16x16' },
    ],
    apple: [
      { url: '/apple-touch-icon.png', sizes: '180x180', type: 'image/png' },
    ],
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          rel="stylesheet"
          href="https://fonts.googleapis.com/css2?family=Cormorant+Garamond:ital,wght@0,400;0,500;0,600;0,700;1,400;1,500;1,600;1,700&family=Plus+Jakarta+Sans:wght@300;400;500;600;700&display=swap"
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'Organization',
              name: 'Inspire Excellence',
              url: 'https://inspirexcellence.org',
              description: SITE_DESCRIPTION,
              foundingDate: '2017',
              founder: {
                '@type': 'Person',
                name: 'Prerona Roy',
                jobTitle: 'Founder & Leadership Coach',
              },
              address: {
                '@type': 'PostalAddress',
                streetAddress: '3rd Floor, Star Lilly Apartment, 2 Dum Dum Park',
                addressLocality: 'Kolkata',
                addressRegion: 'West Bengal',
                postalCode: '700055',
                addressCountry: 'IN',
              },
              contactPoint: {
                '@type': 'ContactPoint',
                telephone: '+91 81002 11066',
                contactType: 'customer service',
                email: 'admin@inspirexcellence.org',
              },
              sameAs: [
                'https://www.facebook.com/inspirexcellenceofficial/',
                'https://www.youtube.com/@inspirexcellenceofficial',
                'https://www.linkedin.com/company/inspirexcellence/posts/?feedView=all',
                'https://www.instagram.com/inspirexcellenceofficial/',
              ],
            }),
          }}
        />
        <script
          type="application/ld+json"
          dangerouslySetInnerHTML={{
            __html: JSON.stringify({
              '@context': 'https://schema.org',
              '@type': 'WebSite',
              name: 'Inspire Excellence',
              url: 'https://inspirexcellence.org',
            }),
          }}
        />
      </head>
      <body className="font-sans bg-ivory text-charcoal antialiased flex flex-col min-h-screen selection:bg-lavender/20 selection:text-navy">
        <AnalyticsProvider />
        <Header />
        <main className="flex-grow">{children}</main>
        <Footer />
      </body>
    </html>
  );
}
