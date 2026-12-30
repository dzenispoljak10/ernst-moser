import type { NextConfig } from 'next'

const nextConfig: NextConfig = {
  images: {
    remotePatterns: [
      { protocol: 'https', hostname: '**' },
      { protocol: 'http',  hostname: '**' },
    ],
  },
  async redirects() {
    return [
      // Adresse der alten Website, wird noch in Suchmaschinen angezeigt
      { source: '/team-1715.html', destination: '/unternehmen#team', permanent: true },
      {
        source: '/nutzfahrzeugcenter/ut-aufbauten',
        destination: '/nutzfahrzeugcenter/ut',
        permanent: false,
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
