/**
 * Neue Marke Pramac (Stromerzeuger) im Motorgerätecenter.
 * Quelle: pramac.com/de_DE/product-category?folder=3 (Power Generation) +
 * corporate.pramac.com/de/about-us. Aufgenommen: mobile Stromerzeuger für
 * Profi, Haus & Freizeit, Zapfwellen-/Schweissstromerzeuger, Hochdruckreiniger.
 * Daten: scripts/data/pramac.json
 * Aufruf: node --env-file=.env.local scripts/setup-pramac.mjs
 */
import { createClient } from '@sanity/client'
import { readFileSync, writeFileSync, readdirSync } from 'fs'

const c = createClient({ projectId: 'owqsc1ph', dataset: 'production', useCdn: false, apiVersion: '2024-01-01', token: process.env.SANITY_TOKEN })
const data = JSON.parse(readFileSync('scripts/data/pramac.json', 'utf8'))
const localMap = JSON.parse(readFileSync('src/lib/localImages.json', 'utf8'))
let n = 0
const key = () => `r${Date.now().toString(36)}${(n++).toString(36)}`
const block = (text) => ({ _key: key(), _type: 'block', style: 'normal', markDefs: [], children: [{ _key: key(), _type: 'span', marks: [], text }] })
const ref = (id) => ({ _type: 'reference', _ref: id })
async function img(path, alt) {
  const a = await c.assets.upload('image', readFileSync(`public${path}`), { filename: path.split('/').pop() })
  localMap[a._id] = path
  const o = { _type: 'image', asset: ref(a._id) }
  if (alt) { o._key = key(); o.alt = alt }
  return o
}
const sp = await c.fetch(`*[_id=="brand-stiga"][0].salesperson`)

await c.createOrReplace({
  _id: 'brand-pramac',
  _type: 'brand',
  name: 'Pramac',
  slug: { _type: 'slug', current: 'pramac' },
  center: ref('center-motorgeraete'),
  ...(sp ? { salesperson: sp } : {}),
  tagline: 'Pramac. Zuverlässiger Strom – überall dort, wo Sie ihn brauchen.',
  logo: await img('/images/brands/pramac/logo.webp'),
  heroImage: await img('/images/brands/pramac/hero.webp'),
  images: await Promise.all(readdirSync('public/images/brands/pramac/gallery').sort().map((f) => img(`/images/brands/pramac/gallery/${f}`, 'Pramac'))),
  description: [
    "Pramac ist ein italienischer Hersteller von Stromerzeugern mit Sitz in Casole d'Elsa bei Siena. Die Firmengeschichte begann 1966, als die Familie Campinoti ein Unternehmen für Baumaschinen gründete. Seit 2016 gehört Pramac zur Generac-Gruppe.",
    'Pramac ist in über 150 Ländern vertreten und betreibt 17 Niederlassungen sowie 10 Produktionsstätten in Europa, Afrika, Asien und Südamerika – mit rund 1100 Mitarbeitenden, davon 10 % Ingenieure.',
    'Bei uns finden Sie die mobilen Pramac-Stromerzeuger für Bau, Handwerk, Haus und Freizeit – vom leisen Inverter bis zum Diesel-Notstromaggregat – sowie Zapfwellen- und Schweissstromerzeuger. Gerne beraten wir Sie auch zu grösseren Industrie-, Gas- und Mietaggregaten von Pramac.',
  ].map(block),
  features: [
    { _key: key(), _type: 'object', icon: 'Zap', title: 'Stromerzeuger', desc: 'Inverter-, Benzin- und Diesel-Stromerzeuger für Profis, Haus und Freizeit.' },
    { _key: key(), _type: 'object', icon: 'Tractor', title: 'Zapfwellen- & Schweissgeneratoren', desc: 'Strom vom Traktor und Schweissstrom bis 220 A für den Einsatz draussen.' },
    { _key: key(), _type: 'object', icon: 'Wrench', title: 'Beratung & Service', desc: 'Wir finden den passenden Stromerzeuger und warten ihn in unserer Werkstatt in Gerlafingen.' },
  ],
  highlights: [
    { _key: key(), _type: 'object', icon: 'Zap', label: 'Inverter-Technologie', desc: 'Leichte und leise Inverter-Modelle liefern stabilen Strom für empfindliche elektronische Geräte.' },
    { _key: key(), _type: 'object', icon: 'Award', label: 'Seit 1966', desc: 'Italienische Ingenieurskunst – seit 2016 Teil der Generac-Gruppe.' },
    { _key: key(), _type: 'object', icon: 'Globe', label: 'In über 150 Ländern', desc: '17 Niederlassungen und 10 Produktionsstätten weltweit.' },
  ],
})
console.log('brand pramac')

for (const [slug, p] of Object.entries(data)) {
  await c.createOrReplace({
    _id: `product-${slug}`,
    _type: 'product',
    name: p.name,
    slug: { _type: 'slug', current: slug },
    brand: ref('brand-pramac'),
    description: [block(p.desc)],
    specs: p.specs.map((s) => ({ _key: key(), _type: 'object', label: s.label, value: s.value })),
    mainImage: await img(`/images/products/${slug}/main.webp`),
  })
  console.log('product', slug)
}
writeFileSync('src/lib/localImages.json', JSON.stringify(localMap, null, 2) + '\n')
console.log('done')
