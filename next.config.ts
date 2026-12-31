import type { NextConfig } from 'next'
import { REMOVED_BRANDS } from './src/lib/brand-flags'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http',  hostname: '**' },
    ],
  },
  async redirects() {
    return [
      // Entfernte Marken inkl. aller Produktseiten → Nutzfahrzeugcenter
      ...REMOVED_BRANDS.map((slug) => ({
        source: `/nutzfahrzeugcenter/${slug}/:path*`,
        destination: '/nutzfahrzeugcenter',
        permanent: true,
      })),
      // Adresse der alten Website, wird noch in Suchmaschinen angezeigt
      { source: '/team-1715.html', destination: '/unternehmen#team', permanent: true },
      {
        source: '/nutzfahrzeugcenter/ut-aufbauten',
        destination: '/nutzfahrzeugcenter',
        permanent: true,
      },
      {
        source: '/nutzfahrzeugcenter/wohnmobile-wohnwagen-camper',
        destination: '/nutzfahrzeugcenter/wohnmobile-camper',
        permanent: true,
      },
    ]
  },
}

export default nextConfig
