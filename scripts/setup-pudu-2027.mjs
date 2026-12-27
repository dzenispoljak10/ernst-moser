/**
 * Pudu-Sortiment 2027 nach pudurobotics.com/de (Stand Dez. 2026):
 * neue Modelle anlegen, bestehende mit geprüften Texten & Daten aktualisieren.
 * Daten: scripts/data/pudu-2027.json
 * Aufruf: node --env-file=.env.local scripts/setup-pudu-2027.mjs
 */
import { createClient } from '@sanity/client'
import { readFileSync, writeFileSync, existsSync } from 'fs'

const c = createClient({ projectId: 'owqsc1ph', dataset: 'production', useCdn: false, apiVersion: '2024-01-01', token: process.env.SANITY_TOKEN })
const data = JSON.parse(readFileSync('scripts/data/pudu-2027.json', 'utf8'))
const localMap = JSON.parse(readFileSync('src/lib/localImages.json', 'utf8'))
let n = 0
const key = () => `p${Date.now().toString(36)}${(n++).toString(36)}`
const block = (text) => ({ _key: key(), _type: 'block', style: 'normal', markDefs: [], children: [{ _key: key(), _type: 'span', marks: [], text }] })

for (const [slug, p] of Object.entries(data)) {
  const id = `product-${slug}`
  const exists = await c.fetch(`defined(*[_id==$id][0]._id)`, { id })
  const fields = {
    name: p.name,
    description: [block(p.desc)],
    specs: p.specs.map((s) => ({ _key: key(), _type: 'object', label: s.label, value: s.value })),
    isNew: !!p.new,
  }
  if (exists) {
    await c.patch(id).set(fields).commit()
    console.log('updated', slug)
  } else {
    const img = `/images/products/${slug}/main.webp`
    if (!existsSync(`public${img}`)) throw new Error(`Bild fehlt: ${img}`)
    const asset = await c.assets.upload('image', readFileSync(`public${img}`), { filename: `${slug}.webp` })
    localMap[asset._id] = img
    await c.create({
      _id: id,
      _type: 'product',
      slug: { _type: 'slug', current: slug },
      brand: { _type: 'reference', _ref: 'brand-pudu-robotics' },
      mainImage: { _type: 'image', asset: { _type: 'reference', _ref: asset._id } },
      ...fields,
    })
    console.log('created', slug)
  }
}
writeFileSync('src/lib/localImages.json', JSON.stringify(localMap, null, 2) + '\n')
console.log('done')
