/**
 * STIGA: schwarzes Logo + neue Produktlinie «STIGA Pro – Grünflächenpflege».
 * Quellen: adbachmannag.ch (Generalvertretung STIGA Pro CH) + stiga.com/de.
 * Aufruf: node --env-file=.env.local scripts/setup-stiga-pro.mjs
 */
import { createClient } from '@sanity/client'
import { readFileSync, writeFileSync } from 'fs'

const c = createClient({ projectId: 'owqsc1ph', dataset: 'production', useCdn: false, apiVersion: '2024-01-01', token: process.env.SANITY_TOKEN })

const block = (text, i) => ({ _key: `d${i}`, _type: 'block', style: 'normal', markDefs: [], children: [{ _key: `s${i}`, _type: 'span', marks: [], text }] })

async function upload(localPath, filename) {
  const asset = await c.assets.upload('image', readFileSync(`public${localPath}`), { filename })
  return asset._id
}

const localMap = JSON.parse(readFileSync('src/lib/localImages.json', 'utf8'))

// 1. Logo
const logoId = await upload('/images/brands/stiga/logo-black.webp', 'stiga-logo-black.webp')
localMap[logoId] = '/images/brands/stiga/logo-black.webp'
await c.patch('brand-stiga').set({ logo: { _type: 'image', asset: { _type: 'reference', _ref: logoId } } }).commit()
console.log('logo', logoId)

// 2. Produkte
const PRODUCTS = [
  {
    slug: 'stiga-pro-epark-pro',
    name: 'STIGA ePark Pro Akku-Frontmäher',
    desc: [
      "Der STIGA ePark Pro verbindet die bewährte Frontmäher-Konzeption mit vollelektrischem Allradantrieb, 50/50-Knicklenkung und elektrischer Servolenkung. Mit vier 40-Ah-ePower-Pro-Akkus schafft er bis zu 18'000 m², mit sechs Akkus bis zu 27'000 m² im Mulchmodus.",
      'Teil der professionellen Linie STIGA Pro – Grünflächenpflege. Die ePower-Pro-Akkus sind nicht im Lieferumfang enthalten.',
    ],
  },
  {
    slug: 'stiga-pro-apx-pro',
    name: 'STIGA APX Pro Autonomer Grossflächenmäher',
    desc: [
      "Der STIGA APX Pro ist ein autonomer Grossflächenmäher, der mit Kamera, LIDAR, Ultraschallsensoren und künstlicher Intelligenz ohne Begrenzungskabel navigiert. Mit sechs 40-Ah-ePower-Pro-Akkus mäht er bis zu 6 Stunden und bis zu 27'000 m².",
      'Teil der professionellen Linie STIGA Pro – Grünflächenpflege. Akkus und Mähwerk sind separat erhältlich, das Pro-Ladegerät 30A ist immer im Lieferumfang enthalten.',
    ],
  },
  {
    slug: 'stiga-pro-epower-pro-akku',
    name: 'STIGA ePower Pro 40Ah Zusatzakku',
    desc: [
      'Der ePower Pro 40Ah ist der wechselbare 56-V-Akku für ePark Pro und APX Pro: Er lässt sich herausnehmen, separat laden und schnell gegen einen geladenen Akku tauschen.',
      'Das vollständig abgedichtete Gehäuse ist nach IP65 gegen Wasser und Staub zertifiziert.',
    ],
  },
]

for (const p of PRODUCTS) {
  const img = `/images/products/${p.slug}/main.webp`
  const assetId = await upload(img, `${p.slug}.webp`)
  localMap[assetId] = img
  await c.createOrReplace({
    _id: `product-${p.slug}`,
    _type: 'product',
    name: p.name,
    slug: { _type: 'slug', current: p.slug },
    brand: { _type: 'reference', _ref: 'brand-stiga' },
    description: p.desc.map(block),
    mainImage: { _type: 'image', asset: { _type: 'reference', _ref: assetId } },
  })
  console.log('product', p.slug, assetId)
}

writeFileSync('src/lib/localImages.json', JSON.stringify(localMap, null, 2) + '\n')
console.log('done')
