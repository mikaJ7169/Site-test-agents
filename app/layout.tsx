import type { Metadata, Viewport } from 'next';
import type { ReactNode } from 'react';
import { SiteHeader } from '@/components/site-header';
import { SiteFooter } from '@/components/site-footer';
import './globals.css';

const siteUrl = process.env.NEXT_PUBLIC_SITE_URL ?? 'https://robostral-concept.example';

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: { default: 'Robostral — Trois robots. Une seule intelligence.', template: '%s — Robostral' },
  description: 'Découvrez Robostral, concept fictif de flotte robotique : H1, R1 et Air, missions simulées, navigation Mistral et configurateur local sans envoi de données.',
  applicationName: 'Robostral',
  keywords: ['robotique', 'logistique', 'industrie', 'simulation', 'Mistral', 'Robostral Navigate'],
  authors: [{ name: 'Prototype Robostral' }],
  creator: 'Prototype Robostral',
  alternates: { canonical: '/' },
  openGraph: {
    type: 'website', locale: 'fr_FR', url: '/', siteName: 'Robostral',
    title: 'Robostral — Trois robots. Une seule intelligence.',
    description: 'Un concept fictif de flotte coordonnée à explorer through des missions et simulations interactives.',
    images: [{ url: '/opengraph-image', width: 1200, height: 630, alt: 'Robostral — concept de flotte robotique H1, R1 et Air' }]
  },
  twitter: { card: 'summary_large_image', title: 'Robostral — Trois robots. Une seule intelligence.', description: 'Prototype fictif de flotte robotique, missions simulées et configurateur local.', images: ['/opengraph-image'] },
  robots: { index: true, follow: true }
};

export const viewport: Viewport = { width: 'device-width', initialScale: 1, themeColor: '#0C0D0C', colorScheme: 'dark' };

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="fr">
      <body>
        <a href="#contenu" className="skip-link">Aller au contenu</a>
        <SiteHeader />
        <main id="contenu">{children}</main>
        <SiteFooter />
        <noscript><style>{'.reveal{opacity:1!important;transform:none!important}'}</style></noscript>
      </body>
    </html>
  );
}
