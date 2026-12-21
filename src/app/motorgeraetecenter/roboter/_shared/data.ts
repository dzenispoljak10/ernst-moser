// Gemeinsame Daten für die Roboter-Design-Varianten (A & B).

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

export const MOWERS: Mower[] = [
  { slug: 'segway-navimow-i108e', name: 'i108E', series: 'i-Serie', area: 800, img: P('segway-navimow-i108e'), href: seg('segway-navimow-i108e'), tag: 'Kompakt & RTK' },
  { slug: 'segway-navimow-i210e', name: 'i210E AWD', series: 'i-Serie', area: null, awd: true, img: P('segway-navimow-i210e'), href: seg('segway-navimow-i210e'), tag: 'Allrad für Steigungen' },
  { slug: 'segway-navimow-h230e', name: 'h230E', series: 'H-Serie', area: null, img: P('segway-navimow-h230e'), href: seg('segway-navimow-h230e'), tag: 'LiDAR + RTK' },
  { slug: 'segway-navimow-x315e', name: 'X315E', series: 'X3-Serie', area: 1500, img: P('segway-navimow-x315e'), href: seg('segway-navimow-x315e'), tag: 'VisionFence 2.0 · 4G' },
  { slug: 'segway-navimow-x330e', name: 'X330E', series: 'X3-Serie', area: 3000, img: P('segway-navimow-x330e'), href: seg('segway-navimow-x330e'), tag: 'VisionFence 2.0 · 4G' },
  { slug: 'segway-navimow-x390e', name: 'X390E', series: 'X3-Serie', area: 10000, img: P('segway-navimow-x390e'), href: seg('segway-navimow-x390e'), tag: 'Profi bis 1 ha' },
  { slug: 'segway-navimow-x420e', name: 'X420E AWD', series: 'X4-Serie', area: 2000, awd: true, img: P('segway-navimow-x420e'), href: seg('segway-navimow-x420e'), tag: 'Allrad-Gelände' },
  { slug: 'segway-navimow-x430e', name: 'X430E AWD', series: 'X4-Serie', area: 3000, awd: true, img: P('segway-navimow-x430e'), href: seg('segway-navimow-x430e'), tag: 'Allrad-Gelände' },
  { slug: 'segway-navimow-terranox-cm120', name: 'Terranox CM120', series: 'Terranox', area: 12000, awd: true, img: P('segway-navimow-terranox-cm120'), href: seg('segway-navimow-terranox-cm120'), tag: 'Profi-Klasse' },
  { slug: 'segway-navimow-terranox-cm240', name: 'Terranox CM240', series: 'Terranox', area: 24000, awd: true, img: P('segway-navimow-terranox-cm240'), href: seg('segway-navimow-terranox-cm240'), tag: 'Bis 2.4 Hektar' },
]

export type Bot = { slug: string; name: string; desc: string; img: string; href: string }
export type BotGroup = { key: string; label: string; claim: string; bots: Bot[] }

const pudu = (slug: string) => `/motorgeraetecenter/pudu-robotics/${slug}`
const bot = (slug: string, name: string, desc: string): Bot => ({ slug, name, desc, img: P(slug), href: pudu(slug) })

export const PUDU_GROUPS: BotGroup[] = [
  {
    key: 'service',
    label: 'Service',
    claim: 'Servieren, liefern, begeistern.',
    bots: [
      bot('pudu-bellabot', 'BellaBot', 'Der ikonische Katzen-Roboter für Restaurant & Café.'),
      bot('pudu-bellabot-pro', 'BellaBot Pro', 'Neue Generation mit erweiterter KI.'),
      bot('pudu-swiftbot', 'SwiftBot', 'Offene Tablett-Plattform, smarte Navigation.'),
      bot('pudu-pudubot2', 'PuduBot 2', 'Bewährter Allrounder für Lieferungen.'),
      bot('pudu-flashbot', 'FlashBot', 'Fährt selbstständig Lift – Hotel & Büro.'),
    ],
  },
  {
    key: 'reinigung',
    label: 'Reinigung',
    claim: 'Kehren, schrubben, saugen. Allein.',
    bots: [
      bot('pudu-cc1-pro', 'CC1 Pro', '4-in-1-Reinigung mit Premium-Sensorik.'),
      bot('pudu-mt1-max', 'MT1 Max', 'Grossflächen-Kehrroboter für Hallen & Areale.'),
      bot('pudu-mt1-vac', 'MT1 Vac', 'Mit integriertem Industriestaubsauger.'),
      bot('pudu-bg1-pro', 'BG1 Pro', 'Kompakte Schrubb-Power für Gewerbeflächen.'),
      bot('pudu-sh1', 'SH1', 'Autonome Hartbodenpflege.'),
    ],
  },
  {
    key: 'transport',
    label: 'Transport',
    claim: 'Schwere Lasten. Null Aufwand.',
    bots: [
      bot('pudu-t300', 'T300', 'Hohe Nutzlast für Logistik & Industrie.'),
      bot('pudu-t600', 'T600', 'Schwerlast für den Materialfluss.'),
    ],
  },
  {
    key: 'marketing',
    label: 'Marketing',
    claim: 'Begrüssen, werben, verkaufen.',
    bots: [bot('pudu-kettybot-pro', 'KettyBot Pro', 'Grosses Werbe-Display, empfängt Gäste.')],
  },
]

export const IMG = {
  segwayHero: '/images/brands/segway/hero.webp',
  lawn1: '/images/brands/segway/gallery/01.webp',
  lawn2: '/images/brands/segway/gallery/02.webp',
  lawn3: '/images/brands/segway/gallery/03.webp',
  lawn4: '/images/brands/segway/gallery/04.webp',
  lawn5: '/images/brands/segway/gallery/05.webp',
  puduHero: '/images/brands/pudu-robotics/hero.webp',
  puduScene: '/images/brands/pudu-robotics/gallery/03.webp',
  puduLineup: '/images/brands/pudu-robotics/gallery/09.webp',
  bella: P('pudu-bellabot'),
  bellaPro: P('pudu-bellabot-pro'),
  x330: P('segway-navimow-x330e'),
  i210: P('segway-navimow-i210e'),
  x430: P('segway-navimow-x430e'),
  cm240: P('segway-navimow-terranox-cm240'),
  segwayLogo: '/images/brands/segway/logo.webp',
  navimowLogo: '/images/brands/segway/navimow-logo.webp',
  puduLogo: '/images/brands/pudu-robotics/logo.webp',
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
