/**
 * ERCO korrigieren (Logo/Bilder zeigten ECHO, Texte waren falsch) und
 * neue Marke Mowrator anlegen.
 * Quellen: tamag.ch (CH-Vertrieb beider Marken), echo-motorgeraete.de/marken/erco,
 * erco-motorgeraete.de, it.mowrator.com / mowrator.com.
 * Aufruf: node --env-file=.env.local scripts/setup-erco-mowrator.mjs
 */
import { createClient } from '@sanity/client'
import { readFileSync, writeFileSync, readdirSync } from 'fs'

const c = createClient({ projectId: 'owqsc1ph', dataset: 'production', useCdn: false, apiVersion: '2024-01-01', token: process.env.SANITY_TOKEN })
const localMap = JSON.parse(readFileSync('src/lib/localImages.json', 'utf8'))

let k = 0
const key = () => `k${Date.now().toString(36)}${(k++).toString(36)}`
const block = (text) => ({ _key: key(), _type: 'block', style: 'normal', markDefs: [], children: [{ _key: key(), _type: 'span', marks: [], text }] })
const ref = (id) => ({ _type: 'reference', _ref: id })

async function img(localPath, alt) {
  const asset = await c.assets.upload('image', readFileSync(`public${localPath}`), { filename: localPath.split('/').pop() })
  localMap[asset._id] = localPath
  const o = { _type: 'image', asset: ref(asset._id) }
  if (alt) { o._key = key(); o.alt = alt }
  return o
}
const gallery = async (dir, alt) =>
  Promise.all(readdirSync(`public${dir}`).filter((f) => f.endsWith('.webp')).sort().map((f) => img(`${dir}/${f}`, alt)))

async function product(slug, name, brandId, texts) {
  await c.createOrReplace({
    _id: `product-${slug}`,
    _type: 'product',
    name,
    slug: { _type: 'slug', current: slug },
    brand: ref(brandId),
    description: texts.map(block),
    mainImage: await img(`/images/products/${slug}/main.webp`),
  })
  console.log('product', slug)
}

const ercoSp = (await c.fetch(`*[_id=="brand-erco"][0].salesperson`)) ?? null

// ─── ERCO ───────────────────────────────────────────────────────────────────
await c.patch('brand-erco').set({
  name: 'ERCO',
  tagline: 'ERCO. Profi-Technik für saubere Flächen.',
  logo: await img('/images/brands/erco/logo-erco.webp'),
  heroImage: await img('/images/brands/erco/hero-erco.webp'),
  images: await gallery('/images/brands/erco/gallery-erco', 'ERCO'),
  description: [
    'ERCO ist die Profi-Marke für Flächenreinigung und Grundstückspflege von ECHO Motorgeräte Vertrieb Deutschland. Die Marke wurde 1990 lanciert, um Bauhöfen, Hauswartungen und Garten- und Landschaftsbauern Maschinen anzubieten, die es im klassischen Motorgeräte-Sortiment nicht gab – angefangen mit den ERCO Laub- und Abfallsaugern.',
    'Heute umfasst das Sortiment fahrbare Laub- und Abfallsauger, Laublader und Grossflächenbläser mit bewährten Honda-Motoren sowie emissionsfreie Akku-Modelle mit PELLENC-Akkutechnik. 2013 brachte ERCO mit dem Akkuvac ES-424E den weltweit ersten Akku-Laub- und Abfallsauger auf den Markt.',
    'In der Schweiz werden die Geräte von der TAM AG vertrieben – bei uns erhalten Sie Beratung, Vorführung und Service.',
  ].map(block),
  features: [
    { _key: key(), _type: 'object', icon: 'Leaf', title: 'Laubsauger', desc: 'Fahrbare Laub- und Abfallsauger mit Benzin- oder Akkuantrieb – für Plätze, Höfe, Wege und Parkflächen.' },
    { _key: key(), _type: 'object', icon: 'Wind', title: 'Grossflächenbläser', desc: 'Fahrbare Laubbläser für grosse Flächen – mit Honda-Motor oder emissionsfreiem PELLENC-Akku.' },
    { _key: key(), _type: 'object', icon: 'Wrench', title: 'Service & Reparatur', desc: 'Beratung, Vorführung, Wartung und Reparatur Ihrer ERCO-Geräte in unserer Werkstatt in Gerlafingen.' },
  ],
  highlights: [
    { _key: key(), _type: 'object', icon: 'Shield', label: 'Leise im Einsatz', desc: 'Die PIA-Laubsauger bedeuten bis zu 50 % weniger Lärm gegenüber Standardtechnik – ideal bei Schulen, Spitälern und Wohnanlagen.' },
    { _key: key(), _type: 'object', icon: 'Zap', label: 'Benzin oder Akku', desc: 'Bewährte Honda-Motoren oder emissionsfreier Akkuantrieb powered by PELLENC.' },
    { _key: key(), _type: 'object', icon: 'Award', label: 'Seit 1990', desc: 'Spezialisiert auf Flächenreinigung – 2013 mit dem weltweit ersten Akku-Laub- und Abfallsauger.' },
  ],
  applications: [
    { _key: key(), _type: 'object', icon: 'Building', title: 'Gemeinden & Werkhöfe', desc: 'Laubbeseitigung auf Plätzen, Wegen und öffentlichen Grünflächen.' },
    { _key: key(), _type: 'object', icon: 'Users', title: 'Hauswartung', desc: 'Saubere Areale bei Schulen, Spitälern, Wohnanlagen und Betrieben.' },
    { _key: key(), _type: 'object', icon: 'TreePine', title: 'Garten- & Landschaftsbau', desc: 'Effiziente Herbst- und Flächenpflege für Profis.' },
  ],
}).unset(['products']).commit()
console.log('erco brand updated')

await c.patch('product-erco-es-643p').set({ name: 'ERCO ES-643P Akku-Laubsauger' }).commit()

const ERCO = [
  ['erco-es-622', 'ERCO ES-622 Laubsauger', 'Leistungsstarker, fahrbarer Laub- und Abfallsauger mit 1-Gang-Fahrantrieb für Einfahrten, Wege, Höfe und Parkflächen. Saugt Laub, Äste und Papier – dank Kantenschutz auch entlang von Mauern.'],
  ['erco-es-641pia', 'ERCO ES-641PIA Laubsauger', 'Profi-Laubsauger mit 7-Gang-Getriebe inkl. Rückwärtsgang. Dank PIA-Technik nur 79 dB(A) am Ohr des Bedieners – besonders geeignet für Schulen, Heime und Spitäler.'],
  ['erco-es-650pia', 'ERCO ES-650PIA Laubsauger mit Rolling Bag', 'Fahrbarer Laubsauger mit «Rolling Bag»-System: Der Fangsack lässt sich herausziehen, zur Entleerungsstelle fahren und wieder einschieben. 7-Gang-Getriebe mit Rückwärtsgang, nur 77 dB(A) am Ohr des Bedieners.'],
  ['erco-es-660pia', 'ERCO ES-660PIA Hydrostat-Laubsauger mit Rolling Bag', 'Rolling-Bag-Laubsauger mit stufenlosem Hydrostatantrieb, Differentialachse und Parkscheibenbremse für sicheren Halt auch auf unebenem Gelände. Leise PIA-Technik mit 77 dB(A) am Ohr des Bedieners.'],
  ['erco-lg-900ho', 'ERCO LG-900HO Laublader', 'Laublader zum Anhängen an die Bordwand: Saugt grosse Laubmengen über einen 4-m-Schlauch direkt auf die Ladefläche.'],
  ['erco-eb-9060', 'ERCO EB-9060 Grossflächenbläser', 'Einstiegsmodell der ERCO Grossflächenbläser: kompakt, handlich und leistungsstark – mit drehbarem Blasgehäuse und Turbofunktion.'],
  ['erco-eb-9013', 'ERCO EB-9013 Grossflächenbläser', 'Fahrbarer Grossflächenbläser für Laub, Gras, Stroh und Schnee. Blasrichtung stufenlos vom Holm aus verstellbar; die breite Stützwalze hinterlässt auf nassem Untergrund kaum Spuren.'],
  ['erco-eb-9013a', 'ERCO EB-9013A Grossflächenbläser mit Fahrantrieb', 'Wie der EB-9013, jedoch mit 1-Gang-Fahrantrieb – das mühsame Schieben am Hang oder auf unebenem Gelände entfällt.'],
]
for (const [slug, name, text] of ERCO) await product(slug, name, 'brand-erco', [text])

// ─── MOWRATOR ───────────────────────────────────────────────────────────────
await c.createOrReplace({
  _id: 'brand-mowrator',
  _type: 'brand',
  name: 'Mowrator',
  slug: { _type: 'slug', current: 'mowrator' },
  center: ref('center-motorgeraete'),
  ...(ercoSp ? { salesperson: ercoSp } : {}),
  tagline: 'Mowrator. Ferngesteuert mähen – auch am Steilhang.',
  logo: await img('/images/brands/mowrator/logo.webp'),
  heroImage: await img('/images/brands/mowrator/hero.webp'),
  images: await gallery('/images/brands/mowrator/gallery', 'Mowrator'),
  description: [
    'Mowrator entwickelt ferngesteuerte Akku-Rasenmäher. Hinter der Marke steht die 2022 gegründete Reemo Innovation Co., Ltd.; das Entwicklungsteam stammt unter anderem von DJI.',
    'Der Mowrator S1 wird wie ein RC-Fahrzeug per Fernbedienung gesteuert: Sie mähen bequem aus Distanz, ohne zu schieben – mit bis zu 2000 m² pro Stunde und 56-V-LiFePO4-Akku. Die 4WD-Version mit Breiträdern bewältigt Hänge bis 85 %.',
    'In der Schweiz wird Mowrator von der TAM AG vertrieben – bei uns erhalten Sie Beratung, Vorführung und Service.',
  ].map(block),
  features: [
    { _key: key(), _type: 'object', icon: 'Navigation', title: 'Ferngesteuerte Mäher', desc: 'Mowrator S1 mit 2WD oder 4WD – gesteuert per Fernbedienung, ohne Schieben.' },
    { _key: key(), _type: 'object', icon: 'Users', title: 'Beratung & Vorführung', desc: 'Wir zeigen Ihnen den Mowrator live und finden die passende Version für Ihr Gelände.' },
    { _key: key(), _type: 'object', icon: 'Wrench', title: 'Service & Reparatur', desc: 'Wartung und Reparatur in unserer Werkstatt in Gerlafingen.' },
  ],
  highlights: [
    { _key: key(), _type: 'object', icon: 'Mountain', label: 'Steilhang-tauglich', desc: 'Der S1 4WD mit Breiträdern meistert Steigungen bis 85 % – sicher aus Distanz gesteuert.' },
    { _key: key(), _type: 'object', icon: 'Zap', label: 'Schnell geladen', desc: 'Bis 2,25 Stunden Laufzeit mit 18-Ah-LiFePO4-Akku, in 90 Minuten wieder voll geladen.' },
    { _key: key(), _type: 'object', icon: 'Leaf', label: 'Bis 2000 m²/h', desc: 'Grosse Flächen in kurzer Zeit – inklusive Stellen unter Bänken und durch Zaunlücken.' },
  ],
})
console.log('mowrator brand created')

await product('mowrator-s1-2wd', 'Mowrator S1 2WD', 'brand-mowrator', [
  'Kompakter, ferngesteuerter Akku-Mäher für bis zu 2000 m² pro Stunde. Erreicht auch Stellen unter Bänken oder durch Zaunlücken – inklusive 70-l-Fangsack und 12-Ah-Akku.',
])
await product('mowrator-s1-4wd-breitrad', 'Mowrator S1 4WD Breitrad-Edition', 'brand-mowrator', [
  'Ferngesteuerter Allrad-Akku-Mäher für Hänge bis 85 % sowie dichtes, hohes Gras. Breiträder, FOC-Steuerung und elektronische Bremse sorgen für Stabilität am Hang – inklusive 18-Ah-Akku.',
])

writeFileSync('src/lib/localImages.json', JSON.stringify(localMap, null, 2) + '\n')
console.log('done')
