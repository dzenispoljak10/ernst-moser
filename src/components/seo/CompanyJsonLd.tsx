import { SITE_URL } from '@/lib/site'

/** Firmendaten für Google. Öffnungszeiten müssen mit HomeKontakt.tsx übereinstimmen. */
const WEEKDAYS = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday']

const DATA = {
  '@context': 'https://schema.org',
  '@type': 'AutomotiveBusiness',
  '@id': `${SITE_URL}/#firma`,
  name: 'Ernst Moser GmbH',
  url: SITE_URL,
  logo: `${SITE_URL}/brand/logo.png`,
  image: `${SITE_URL}/images/og-ernst-moser.jpg`,
  telephone: '+41326755805',
  email: 'info@ernst-moser.ch',
  foundingDate: '1976',
  address: {
    '@type': 'PostalAddress',
    streetAddress: 'Derendingenstrasse 25',
    postalCode: '4563',
    addressLocality: 'Gerlafingen',
    addressRegion: 'SO',
    addressCountry: 'CH',
  },
  openingHoursSpecification: [
    { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKDAYS, opens: '07:00', closes: '12:00' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: WEEKDAYS, opens: '13:15', closes: '17:30' },
    { '@type': 'OpeningHoursSpecification', dayOfWeek: 'Saturday', opens: '07:00', closes: '12:00' },
  ],
  sameAs: [
    'https://www.facebook.com/e.moser.nutzfahrzeugcenter/',
    'https://www.instagram.com/e.moser_gmbh',
    'https://www.linkedin.com/company/ernst-moser-gmbh',
  ],
}

export default function CompanyJsonLd() {
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{ __html: JSON.stringify(DATA).replace(/</g, '\\u003c') }}
    />
  )
}
