// Daten für die Roboter-Seite (/motorgeraetecenter/roboter).
// Segway-Navimow-Neuheiten: Quellen de.navimow.com (IFA 2026, CES 2027, Shop).

import { getMotorgeraeteBrand } from '@/lib/motorgeraete-catalogs'

export const PHONE = '+41 32 675 58 05'
export const PHONE_HREF = 'tel:+41326755805'

const P = (slug: string) => `/images/products/${slug}/main.webp`

export type Mower = {
  slug: string
  name: string
  series: string
  area: number | null // m²
  awd?: boolean
  img: string
  href: string
  tag: string
}

const seg = (slug: string) => `/motorgeraetecenter/segway/${slug}`

/** Aktuelles Segway-Navimow-Sortiment (Modellbezeichnungen wie im Ernst-Moser-Shop). */
export const MOWERS: Mower[] = [
  { slug: 'segway-navimow-i108e', name: 'i108E', series: 'i-Serie', area: 800, img: P('segway-navimow-i108e'), href: seg('segway-navimow-i108e'), tag: 'Kompakt & RTK' },
  { slug: 'segway-navimow-i210e', name: 'i210E AWD', series: 'i-Serie', area: null, awd: true, img: P('segway-navimow-i210e'), href: seg('segway-navimow-i210e'), tag: 'Allrad für Steigungen' },
  { slug: 'segway-navimow-h206e', name: 'H206E', series: 'H-Serie', area: null, img: P('segway-navimow-h206e'), href: seg('segway-navimow-h206e'), tag: 'LiDAR + RTK' },
  { slug: 'segway-navimow-h230e', name: 'H230E', series: 'H-Serie', area: null, img: P('segway-navimow-h230e'), href: seg('segway-navimow-h230e'), tag: 'LiDAR + RTK' },
  { slug: 'segway-navimow-x315e', name: 'X315E', series: 'X3-Serie', area: 1500, img: P('segway-navimow-x315e'), href: seg('segway-navimow-x315e'), tag: 'VisionFence 2.0 · 4G' },
  { slug: 'segway-navimow-x390e', name: 'X390E', series: 'X3-Serie', area: 10000, img: P('segway-navimow-x390e'), href: seg('segway-navimow-x390e'), tag: 'Profi bis 1 ha' },
  { slug: 'segway-navimow-x420e', name: 'X420E AWD', series: 'X4-Serie', area: 2000, awd: true, img: P('segway-navimow-x420e'), href: seg('segway-navimow-x420e'), tag: 'Allrad-Gelände' },
  { slug: 'segway-navimow-x430e', name: 'X430E AWD', series: 'X4-Serie', area: 3000, awd: true, img: P('segway-navimow-x430e'), href: seg('segway-navimow-x430e'), tag: 'Allrad-Gelände' },
  { slug: 'segway-navimow-terranox-cm120', name: 'Terranox CM120', series: 'Terranox', area: 12000, awd: true, img: P('segway-navimow-terranox-cm120'), href: seg('segway-navimow-terranox-cm120'), tag: 'Profi-Klasse' },
  { slug: 'segway-navimow-terranox-cm240', name: 'Terranox CM240', series: 'Terranox', area: 24000, awd: true, img: P('segway-navimow-terranox-cm240'), href: seg('segway-navimow-terranox-cm240'), tag: 'Bis 2.4 Hektar' },
]

/** Neu im Sortiment 2027 – nur offiziell bestätigte Angaben. */
export type NewModel = { name: string; series: string; img: string; imgDark?: boolean; text: string; facts: string[]; status: string }
export const NEW_2027: NewModel[] = [
  {
    name: 'Navimow H510 Pro',
    series: 'H5 Pro-Serie',
    img: '/images/roboter/h5pro-keyvisual.webp',
    imgDark: true,
    text: 'Das Highlight 2027: Mähwerk am ausfahrbaren Roboterarm, Allradantrieb und 360°-Erkennung mit Infrarot-Wärmesensor.',
    facts: ['Ausfahrbarer Mäharm', 'Allradantrieb (4WD)', 'Infrarot-Wärmesensor'],
    status: 'Erhältlich ab Anfang 2027',
  },
  {
    name: 'Navimow H520 Pro & H530 Pro',
    series: 'H5 Pro-Serie',
    img: '/images/roboter/h5pro-arm-render.webp',
    imgDark: true,
    text: 'Die weiteren Modelle der H5 Pro-Serie – mit ausfahrbarem Mäharm, Allradantrieb und Tri-Fusion-Navigation.',
    facts: ['Tri-Fusion: LiDAR + NRTK + Vision', 'Echtes Zero-Kantenmähen'],
    status: 'Details folgen',
  },
  {
    name: 'Navimow Terranox PM1400',
    series: 'Terranox',
    img: '/images/roboter/pm1400-front.webp',
    imgDark: true,
    text: 'Der neue Grossflächen-Mähroboter von Segway Navimow – konstruiert für grosse Rasenflächen.',
    facts: ['Für grosse Rasenflächen', 'Neu 2027'],
    status: 'Marktstart voraussichtlich Anfang 2027',
  },
  {
    name: 'Navimow i210 LiDAR',
    series: 'i2 LiDAR-Serie',
    img: '/images/products/segway-navimow-i210-lidar/main.webp',
    text: 'Kompakter Mähroboter mit 3D-LiDAR und Kamera – ganz ohne Antenne und Begrenzungsdraht.',
    facts: ['Bis 1000 m²', 'LiDAR + Vision', 'Ohne Antenne'],
    status: 'Neu im Sortiment',
  },
  {
    name: 'Navimow i310E Plus',
    series: 'i3 Plus-Serie',
    img: '/images/roboter/i3plus-teaser.webp',
    imgDark: true,
    text: 'Die neue i3 Plus-Generation von Segway Navimow – «Intelligenter mähen. Mehr vom Leben.»',
    facts: ['Neu 2027'],
    status: 'Details folgen',
  },
]

export type Bot = { slug: string; name: string; desc: string; img: string; href: string }
export type BotGroup = { key: string; label: string; sub: string; claim: string; bots: Bot[] }

const GROUP_META: Array<{ key: string; label: string; sub: string; claim: string }> = [
  { key: 'Reinigungsroboter', label: 'Reinigungsroboter', sub: 'Gewerbliche Reinigungsroboter', claim: 'Kehren, scheuern, saugen. Allein.' },
  { key: 'Serviceroboter', label: 'Serviceroboter', sub: 'Gewerbliche Lieferroboter', claim: 'Servieren, liefern, begeistern.' },
  { key: 'Transportroboter', label: 'Transportroboter', sub: 'Industrielle Liefer- und Transportroboter', claim: 'Schwere Lasten. Null Aufwand.' },
  { key: 'Marketingroboter', label: 'Marketingroboter', sub: 'Lieferung & Werbung kombiniert', claim: 'Begrüssen, werben, verkaufen.' },
  { key: 'Mähroboter', label: 'Gewerbliche Mähroboter', sub: 'Autonome Rasenpflege für grosse Flächen', claim: 'Grosse Flächen. Perfekter Schnitt.' },
]

/** Pudu-Gruppen direkt aus dem Pudu-Katalog (eine Quelle für Marken- und Roboterseite). */
export const PUDU_GROUPS: BotGroup[] = (() => {
  const products = getMotorgeraeteBrand('pudu-robotics')?.products ?? []
  return GROUP_META.map((g) => ({
    ...g,
    bots: products
      .filter((p) => p.category === g.key || (p.alsoIn ?? []).includes(g.key))
      .map((p) => ({
        slug: p.slug,
        name: p.title,
        desc: p.shortDescription,
        img: p.image,
        href: `/motorgeraetecenter/pudu-robotics/${p.slug}`,
      })),
  })).filter((g) => g.bots.length > 0)
})()

export const IMG = {
  h5Keyvisual: '/images/roboter/h5pro-keyvisual.webp',
  h5Arm: '/images/roboter/h5pro-arm-render.webp',
  pm1400Lineup: '/images/roboter/pm1400-lineup.webp',
  pm1400LineupMobile: '/images/roboter/pm1400-lineup-mobile.webp',
  lawn4: '/images/brands/segway/gallery/04.webp',
  bella: P('pudu-bellabot-pro'),
  cc1Disc: P('pudu-cc1-pro-disc'),
  flashMax: P('pudu-flashbot'),
  gt5: P('pudu-gt5'),
  ambrogio: '/images/products/ambrogio-smarte-funktionen-und-maximale-sicherheit/main.webp',
  navimowLogo: '/images/brands/segway/navimow-logo.webp',
  puduLogo: '/images/brands/pudu-robotics/logo.webp',
  ambrogioLogo: '/images/brands/ambrogio/logo.webp',
}

/** Misst die Höhe des sticky Site-Headers und setzt --hh, damit sticky Sektionen darunter sitzen. */
export function measureHeader() {
  if (typeof document === 'undefined') return () => {}
  const el = document.querySelector('.site-header') as HTMLElement | null
  const set = () => document.documentElement.style.setProperty('--hh', `${el?.offsetHeight ?? 0}px`)
  set()
  window.addEventListener('resize', set)
  return () => window.removeEventListener('resize', set)
}
