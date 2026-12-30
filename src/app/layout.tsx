import type { Metadata } from 'next'
import { Outfit, Plus_Jakarta_Sans } from 'next/font/google'
import './globals.css'
import Header from '@/components/layout/Header'
import Footer from '@/components/layout/Footer'
import FontLoader from '@/components/layout/FontLoader'
import ChatBot from '@/components/ChatBot'
import PopupManager from '@/components/PopupManager'
import { getLogoAsset } from '@/lib/queries'
import AnalyticsTracker from '@/components/AnalyticsTracker'
import CompanyJsonLd from '@/components/seo/CompanyJsonLd'
import { SITE_URL } from '@/lib/site'
import TextOverrideProvider from '@/lib/text-ov/TextOverrideProvider'
import { getTextOverrides } from '@/lib/text-ov/server'

const outfit = Outfit({
  subsets: ['latin'],
  variable: '--font-heading',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ['latin'],
  variable: '--font-body',
  weight: ['400', '500', '600', '700'],
  display: 'swap',
})

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  // './' = jede Seite verweist auf ihre eigene Adresse
  alternates: { canonical: './' },
  title: {
    default: 'Ernst Moser GmbH – Nutzfahrzeuge, Kommunal & Motorgeräte',
    template: '%s | Ernst Moser GmbH',
  },
  description:
    'Ernst Moser GmbH – Ihr zuverlässiger Partner für Nutzfahrzeuge, Kommunalfahrzeuge und Motorgeräte in Gerlafingen, Schweiz.',
  openGraph: {
    type: 'website',
    siteName: 'Ernst Moser GmbH',
    locale: 'de_CH',
    url: './',
    images: [{ url: '/images/og-ernst-moser.jpg', width: 1200, height: 630, alt: 'Ernst Moser GmbH in Gerlafingen' }],
  },
  twitter: { card: 'summary_large_image' },
}

export default async function RootLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  const [logo, textOverrides] = await Promise.all([getLogoAsset(), getTextOverrides()])
  const logoUrl = logo?.url ?? '/brand/logo.webp'

  return (
    <html
      lang="de"
      className={`${outfit.variable} ${plusJakartaSans.variable} h-full`}
    >
      <head>
        <FontLoader />
      </head>
      <body className="min-h-full flex flex-col antialiased">
        <TextOverrideProvider data={textOverrides}>
          <Header logoUrl={logoUrl} />
          <main className="flex-1">{children}</main>
          <Footer logoUrl={logoUrl} />
          <ChatBot />
          <PopupManager />
        </TextOverrideProvider>
        <CompanyJsonLd />
        <AnalyticsTracker />
      </body>
    </html>
  )
}
