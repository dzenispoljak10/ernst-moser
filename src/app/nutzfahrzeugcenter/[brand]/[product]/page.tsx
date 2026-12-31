import { readClient as client } from '@/lib/sanity'
import type { Metadata } from 'next'
import { isBrandRemoved } from '@/lib/brand-flags'
import ProductPageContent from '@/components/pages/ProductPageContent'

// Seiten werden bei jeder Admin-Speicherung sofort neu aufgebaut (revalidatePath).
// Zeitbasiert nur 1x täglich, um Sanity-API-Anfragen zu sparen.
export const revalidate = 86400

interface Props {
  params: Promise<{ brand: string; product: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { brand: brandSlug, product: productSlug } = await params
  const product = await client.fetch(
    `*[_type == "product" && slug.current == $productSlug && brand->slug.current == $brandSlug && brand->center->slug.current == "nutzfahrzeugcenter"][0]{
      name, "brandName": brand->name
    }`,
    { productSlug, brandSlug }
  )
  if (!product) return {}
  return {
    title: `${product.name} – ${product.brandName}`,
    description: `${product.name} von ${product.brandName} beim Nutzfahrzeugcenter Ernst Moser GmbH, Gerlafingen.`,
  }
}

export async function generateStaticParams() {
  const products = await client.fetch<Array<{ brand: string; product: string }>>(
    `*[_type == "product" && brand->center->slug.current == "nutzfahrzeugcenter"] {
      "brand": brand->slug.current,
      "product": slug.current
    }`
  )
  return products.filter(p => p.brand && p.product && !isBrandRemoved(p.brand))
}

export default async function NutzfahrzeugProductPage({ params }: Props) {
  const { brand, product } = await params
  return (
    <ProductPageContent
      centerSlug="nutzfahrzeugcenter"
      brandSlug={brand}
      productSlug={product}
    />
  )
}
