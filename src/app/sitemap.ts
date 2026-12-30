import type { MetadataRoute } from 'next'
import { readClient } from '@/lib/sanity'
import { isBrandDisabled } from '@/lib/brand-flags'
import { getAllIsuzuRoutes } from '@/lib/isuzu-catalog'
import { SITE_URL } from '@/lib/site'

// Wie die Seiten: höchstens 1x täglich neu aufbauen, um Sanity-Anfragen zu sparen.
export const revalidate = 86400

const STATIC_PATHS = [
  '',
  '/nutzfahrzeugcenter',
  '/nutzfahrzeugcenter/anhaenger',
  '/nutzfahrzeugcenter/entdecken',
  '/nutzfahrzeugcenter/kaufen',
  '/nutzfahrzeugcenter/leistungen',
  '/nutzfahrzeugcenter/wohnmobile-camper',
  '/kommunalcenter',
  '/kommunalcenter/leistungen',
  '/kommunalcenter/mieten',
  '/motorgeraetecenter',
  '/motorgeraetecenter/leistungen',
  '/motorgeraetecenter/mieten',
  '/motorgeraetecenter/roboter',
  '/lagerfahrzeuge',
  '/unternehmen',
  '/karriere',
  '/agb',
  '/datenschutz',
  '/impressum',
]

interface Entry {
  center: string | null
  brand: string | null
  product?: string | null
  updated: string
}

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const { brands, products } = await readClient.fetch<{ brands: Entry[]; products: Entry[] }>(
    `{
      "brands": *[_type == "brand"]{
        "center": center->slug.current, "brand": slug.current, "updated": _updatedAt
      },
      "products": *[_type == "product"]{
        "center": brand->center->slug.current, "brand": brand->slug.current,
        "product": slug.current, "updated": _updatedAt
      }
    }`
  )

  // Map statt Liste: verhindert doppelte Adressen.
  const pages = new Map<string, string | undefined>()
  STATIC_PATHS.forEach((path) => pages.set(path, undefined))
  getAllIsuzuRoutes().forEach(({ category, model }) =>
    pages.set(`/nutzfahrzeugcenter/isuzu/${category}/${model}`, undefined)
  )
  for (const { center, brand, updated } of brands) {
    if (center && brand && !isBrandDisabled(brand)) pages.set(`/${center}/${brand}`, updated)
  }
  for (const { center, brand, product, updated } of products) {
    if (center && brand && product && !isBrandDisabled(brand)) {
      pages.set(`/${center}/${brand}/${product}`, updated)
    }
  }

  return [...pages].map(([path, updated]) => ({
    url: `${SITE_URL}${path}`,
    ...(updated ? { lastModified: updated } : {}),
  }))
}
