import { readClient as client, imageUrl } from '@/lib/sanity'
import { productImageBySlug, salespersonPhotoUrl } from '@/lib/serverImages'
import { getSalespersonByBrand } from '@/lib/queries'
import { getIcon } from '@/lib/iconMap'
import Image from 'next/image'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import AnimatedSection from '@/components/ui/AnimatedSection'
import BrandHeroContent from '@/components/ui/BrandHeroContent'
import BrandAboutSection from '@/components/ui/BrandAboutSection'
import BrandSalespersonSection from '@/components/ui/BrandSalespersonSection'
import IsuzuCategorySections from '@/components/brand/IsuzuCategorySections'
import IsuzuFleetCarousel from '@/components/brand/IsuzuFleetCarousel'
import IsuzuVideoSection from '@/components/brand/IsuzuVideoSection'
import PiaggioProductSections from '@/components/brand/PiaggioProductSections'
import PiaggioFleetCarousel from '@/components/brand/PiaggioFleetCarousel'
import FiatFleetCarousel from '@/components/brand/FiatFleetCarousel'
import DhollandiaProductSections from '@/components/brand/DhollandiaProductSections'
import ScaniaProductSections from '@/components/brand/ScaniaProductSections'
import ScaniaFleetCarousel from '@/components/brand/ScaniaFleetCarousel'
import UTProductSections from '@/components/brand/UTProductSections'
import UTFleetCarousel from '@/components/brand/UTFleetCarousel'
import HilltipCategorySections from '@/components/brand/HilltipCategorySections'
import HilltipSnowplowsSection from '@/components/brand/HilltipSnowplowsSection'
import HilltipFleetCarousel from '@/components/brand/HilltipFleetCarousel'
import KommunalBrandSections from '@/components/brand/KommunalBrandSections'
import StihlShowcase from '@/components/brand/StihlShowcase'
import PuduFilterGrid from '@/components/brand/PuduFilterGrid'
import { getMotorgeraeteBrand } from '@/lib/motorgeraete-catalogs'
import KommunalFleetCarousel from '@/components/brand/KommunalFleetCarousel'
import GenericFleetCarousel from '@/components/brand/GenericFleetCarousel'
import BrandVideoSection from '@/components/brand/BrandVideoSection'
import { KOMMUNAL_BRANDS, KOMMUNAL_CAROUSEL_SLIDES } from '@/lib/kommunal-catalogs'
import { MOTORGERAETE_BRANDS, MOTORGERAETE_CAROUSEL_SLIDES } from '@/lib/motorgeraete-catalogs'
import { getBrandVideo } from '@/lib/brand-videos'
import CountUp from '@/components/ui/CountUp'
import { ArrowRight, ExternalLink, Package, Phone } from 'lucide-react'
import { isBrandDisabled } from '@/lib/brand-flags'
import { SCANIA_EMERGENCY } from '@/lib/scania-emergency'
import BrandExtraProducts, { type ExtraProduct } from '@/components/pages/BrandExtraProducts'

// Segway: Einzelprodukte „on hold" – statt der gepflegten Produktkarten wird nur
// das Shop-iframe gezeigt (spart Doppelpflege). Auf `false` setzen, um die
// Segway-Einzelprodukte wieder einzublenden.
const SEGWAY_PRODUCTS_ON_HOLD = true

// ─── Typen ────────────────────────────────────────────────────────────────────

interface PortableBlock {
  _type: string
  children?: Array<{ text: string }>
}

interface SanityProduct {
  _key: string
  name: string
  info?: string
  image?: { asset: { _ref: string } }
}

interface SanityHighlight {
  _key: string
  icon?: string
  label: string
  desc?: string
}

interface SanityFeature {
  _key: string
  icon?: string
  title: string
  desc: string
}

interface SanityStat {
  _key: string
  value: number
  suffix?: string
  label: string
}

interface SanityApplication {
  _key: string
  icon?: string
  title: string
  desc?: string
}

interface Product {
  _id: string
  name: string
  slug: { current: string }
  mainImage?: { asset: { _ref: string } }
  description?: PortableBlock[]
  priceLabel?: string
  showOnBrandPage?: boolean
}

// ─── Portable Text → plain text ──────────────────────────────────────────────
function ptText(blocks?: PortableBlock[]): string {
  if (!blocks?.length) return ''
  return blocks
    .map(b => (b._type === 'block' && b.children) ? b.children.map(c => c.text).join('') : '')
    .join('\n\n')
    .trim()
}

// Zusätzliche Features pro Marke, die den Sanity-Features vorangestellt werden
// (Duplikate per Titel werden übersprungen). Macht z. B. bei Dhollandia sichtbar,
// dass wir die Hubladebühnen auch reparieren.
const BRAND_EXTRA_FEATURES: Record<string, SanityFeature[]> = {
  dhollandia: [
    {
      _key: 'dh-reparatur',
      icon: 'Wrench',
      title: 'Reparatur & Service',
      desc: 'Wir reparieren, warten und unterhalten Dhollandia-Hubladebühnen aller Typen – fachgerecht in unserer Werkstatt in Gerlafingen.',
    },
  ],
}

// Feste Produkt-Reihenfolge pro Marke (Slug-Liste). Produkte in dieser Liste
// werden in genau dieser Reihenfolge zuerst gezeigt, der Rest danach.
// Fiat: nach Fahrzeuggrösse – klein zuerst, gross zuletzt.
// Zusätzliche „Weitere Produkte"-Karte (externer Link, KEINE eigene Unterseite),
// die ans Ende des Produkt-Grids angehängt wird.
const BRAND_EXTRA_LINK_CARDS: Record<string, { name: string; desc?: string; url: string; image: string }> = {
  stema: {
    name: 'Weitere Produkte',
    desc: 'Das komplette Stema-Sortiment auf stema.ch ansehen.',
    url: 'https://www.stema.ch/produkte/',
    image: '/images/brands/stema/hero.webp',
  },
  reform: {
    name: 'Weitere Produkte',
    desc: 'Das komplette Reform-Sortiment auf reform.at ansehen.',
    url: 'https://www.reform.at/produkte',
    image: '/images/brands/reform/hero.webp',
  },
  makita: {
    name: 'Weitere Produkte',
    desc: 'Das komplette Makita-Sortiment auf makita.ch ansehen.',
    url: 'https://www.makita.ch/produkte.html',
    image: '/images/brands/makita/hero.webp',
  },
}

const BRAND_PRODUCT_ORDER: Record<string, string[]> = {
  stema: [
    'stema-balkenmaeher',
    'stema-saehmaschinen',
    'stema-vertikutiergeraete',
  ],
  stiga: [
    'stiga-pro-epark-pro',
    'stiga-pro-apx-pro',
    'stiga-pro-epower-pro-akku',
    'stiga-park',
    'stiga-aufsitzmaeher',
    'stiga-rasenmaeher',
  ],
  erco: [
    'erco-es-643p',
    'erco-es-622',
    'erco-es-641pia',
    'erco-es-650pia',
    'erco-es-660pia',
    'erco-lg-900ho',
    'erco-eb-9043p',
    'erco-eb-9060',
    'erco-eb-9013',
    'erco-eb-9013a',
    'erco-ewb-35p',
  ],
  mowrator: ['mowrator-s1-2wd', 'mowrator-s1-4wd-breitrad'],
  pramac: [
    'pramac-p-inverter',
    'pramac-e-serie',
    'pramac-es-serie',
    'pramac-dx-serie',
    'pramac-px-serie',
    'pramac-s-serie',
    'pramac-sp-serie',
    'pramac-wx-serie',
    'pramac-pmd-serie',
    'pramac-pmi-inverter',
    'pramac-esy-serie',
    'pramac-epw-serie',
    'pramac-zapfwellen-tg',
    'pramac-schweissstromerzeuger',
    'pramac-hochdruckreiniger',
    'pramac-p-serie-vermietung',
  ],
  swardman: [
    'swardman-edwin',
    'swardman-electra',
  ],
  fiat: [
    'fiat-dobl',            // Doblò (klein)
    'fiat-e-dobl',          // E-Doblò
    'fiat-scudo',           // Scudo (mittel)
    'fiat-e-scudo',         // E-Scudo
    'fiat-ulysse',          // Ulysse
    'fiat-e-ulysse',        // E-Ulysse
    'fiat-ducato',          // Ducato (gross)
    'fiat-e-ducato',        // E-Ducato
    'fiat-ducato-chassis',  // Ducato Chassis Cab & Pickup (am grössten)
  ],
}

// ─── Komponente ───────────────────────────────────────────────────────────────

export default async function BrandPageContent({
  centerSlug,
  brandSlug,
}: {
  centerSlug: string
  brandSlug: string
}) {
  const brand = await client.fetch(
    `*[_type == "brand" && slug.current == $brandSlug && center->slug.current == $centerSlug][0] {
      _id, name, slug, logo, heroImage, description, images, tagline,
      highlights, features, products, stats, applications,
      "center": center->{ _id, name, slug, color }
    }`,
    { centerSlug, brandSlug }
  )

  // WABCO & Co. „on standby": Marke ist in Sanity vorhanden, aber deaktiviert →
  // Seite nicht erreichbar machen (siehe src/lib/brand-flags.ts zum Reaktivieren).
  if (!brand || isBrandDisabled(brandSlug)) notFound()

  const center = brand.center

  const [spFromSanity, sanityProducts, flaggedProducts] = await Promise.all([
    getSalespersonByBrand(brand._id, center._id),
    client.fetch<Product[]>(
      `*[_type == "product" && brand._ref == $brandId] | order(_createdAt desc)[0..23] {
        _id, name, slug, mainImage, priceLabel,
        "description": description[0..1]
      }`,
      { brandId: brand._id }
    ),
    // Explizit für die Markenseite freigeschaltete Produkte (Schalter im Admin).
    // Bestehende Produkte ohne Schalter bleiben unsichtbar → Seite unverändert.
    client.fetch<Product[]>(
      `*[_type == "product" && brand._ref == $brandId && showOnBrandPage == true] | order(_createdAt desc) {
        _id, name, slug, mainImage, priceLabel,
        "description": description[0..1]
      }`,
      { brandId: brand._id }
    ),
  ])

  // Ansprechpartner kommt aus Sanity (im Admin unter „Marken“ einstellbar).
  const sp = spFromSanity

  // Optionale markenspezifische Produkt-Reihenfolge (z. B. Fiat nach Fahrzeuggrösse)
  const productOrder = BRAND_PRODUCT_ORDER[brandSlug]
  if (productOrder) {
    const rank = (slug?: string) => {
      const i = productOrder.indexOf(slug ?? '')
      return i === -1 ? Number.MAX_SAFE_INTEGER : i
    }
    sanityProducts.sort((a, b) => rank(a.slug?.current) - rank(b.slug?.current))
  }

  // Katalog-Marken beziehen ihren Hauptbereich aus fest hinterlegten Katalogen.
  // Im Admin gepflegte Sanity-Produkte werden für diese Marken als separate
  // Sektion angehängt. Ohne solche Produkte rendert die Sektion nichts – die
  // Seite bleibt damit exakt wie bisher.
  const isCatalogBrand =
    brandSlug === 'isuzu' || brandSlug === 'piaggio' || brandSlug === 'dhollandia' ||
    brandSlug === 'scania' || brandSlug === 'ut' || brandSlug === 'hilltip' ||
    !!KOMMUNAL_BRANDS[brandSlug] || !!MOTORGERAETE_BRANDS[brandSlug]

  const extraCatalogProducts: ExtraProduct[] = isCatalogBrand
    ? flaggedProducts.map((product) => ({
        id: product._id,
        name: product.name,
        href: `/${centerSlug}/${brandSlug}/${product.slug?.current ?? ''}`,
        imageUrl:
          productImageBySlug(product.slug?.current ?? '') ??
          (product.mainImage ? imageUrl(product.mainImage) : null) ??
          (brand.heroImage ? imageUrl(brand.heroImage) : null) ??
          (brand.images?.[0] ? imageUrl(brand.images[0]) : null) ??
          null,
        priceLabel: product.priceLabel ?? null,
        desc: product.description?.[0]?.children?.map((c) => c.text).join('') ?? null,
      }))
    : []

  const highlights: SanityHighlight[]     = brand.highlights ?? []
  const sanityFeatures: SanityFeature[]   = brand.features ?? []
  const extraFeatures: SanityFeature[]    = (BRAND_EXTRA_FEATURES[brandSlug] ?? [])
    .filter(e => !sanityFeatures.some(f => f.title.trim().toLowerCase() === e.title.trim().toLowerCase()))
  const features: SanityFeature[]         = [...extraFeatures, ...sanityFeatures]
  const inlineProducts: SanityProduct[]   = brand.products ?? []
  const stats: SanityStat[]               = brand.stats ?? []
  const applications: SanityApplication[] = brand.applications ?? []

  const hasProducts     = sanityProducts.length > 0 || inlineProducts.length > 0
  const hasHighlights   = highlights.length > 0
  const hasFeatures     = features.length > 0
  const hasStats        = stats.length > 0
  const hasApplications = applications.length > 0

  const heroImgRaw = brand.heroImage ?? brand.images?.[0] ?? null
  // Locally-hosted brand hero overrides (sourced from each brand's official
  // site, converted to WebP 85 %, stored in public/images/<brand>/).
  //
  // Cache-Hinweis: Next.js cached optimierte Bildvarianten in
  // `.next/dev/cache/images` (bzw. `.next/cache/images` im Build) keyed on
  // URL + width. Wenn eine Datei unter gleichem Pfad ersetzt wird, bleibt
  // der Cache stehen — "altes Bild nach Datei-Swap" ist fast immer die
  // Folge. Fix: `rm -rf .next/dev/cache/images` + Dev-Server neu starten.
  // Alternativ Dateinamen versionieren (foo-v2.webp), wenn das häufiger
  // nötig wird.
  const LOCAL_HERO_OVERRIDES: Record<string, string> = {
    fiat: '/images/fiat/hero-natural-born-workers.webp',
    isuzu: '/images/isuzu/hero-isuzu-truck.webp',
    ut: '/images/brands/ut/hero.webp',
    hilltip: '/images/brands/hilltip/hero.webp',
    alk: '/images/brands/alk/hero.webp',
    kubota: '/images/brands/kubota/hero.webp',
    'ligier-professional': '/images/brands/ligier-professional/hero.webp',
    timan: '/images/brands/timan/hero.webp',
    matev: '/images/brands/matev/hero.webp',
    ecotech: '/images/brands/ecotech/hero.webp',
    zaugg: '/images/brands/zaugg/hero.webp',
    segway: '/images/roboter/h5pro-keyvisual.webp', // Navimow H5 Pro – Highlight 2027
  }
  const heroImgUrl =
    LOCAL_HERO_OVERRIDES[brandSlug] ?? (heroImgRaw ? imageUrl(heroImgRaw) : null)
  const logoUrl = brand.logo ? imageUrl(brand.logo) : null
  const spPhotoUrl =
    salespersonPhotoUrl(sp)

  const descBlocks = (brand.description ?? []) as PortableBlock[]
  const descText   = ptText(descBlocks)
  const accentAlpha = `${center.color}1a`

  return (
    <>
      {/* ═══ 1: Hero ══════════════════════════════════════════════════════ */}
      {/* Piaggio: Vimeo video background + fixed stats (1884 / 140+ / 100+). */}
      <BrandHeroContent
        brandName={brand.name}
        centerName={center.name}
        centerSlug={centerSlug}
        centerColor={center.color}
        logoUrl={logoUrl}
        // Segway: Sanity-Logo enthält bereits «Segway» + «Navimow» (kombiniertes Logo)
        secondLogoUrl={null}
        secondLogoAlt={null}
        primaryHref={brandSlug === 'segway' ? 'https://shop.ernst-moser.ch/?s=segway&post_type=product' : null}
        tagline={brand.tagline}
        heroImgUrl={heroImgUrl}
        videoBackground={
          brandSlug === 'piaggio'
            ? 'https://player.vimeo.com/video/1092462723?muted=1&autoplay=1&autopause=0&controls=0&loop=1&background=1'
            : null
        }
        stats={
          brandSlug === 'piaggio'
            ? [
                { _key: 'pg-1884', value: 1884, label: 'Gegründet' },
                { _key: 'pg-years', value: 140, suffix: '+', label: 'Jahre' },
                { _key: 'pg-countries', value: 100, suffix: '+', label: 'Länder' },
              ]
            : stats
        }
      />

      {/* ═══ Scania: 24/7 Pannendienst-Banner (nur Scania-Seite) ═════════ */}
      {brandSlug === 'scania' && (
        <section className="section" style={{ paddingTop: 36, paddingBottom: 0 }}>
          <div className="container">
            <a
              href={SCANIA_EMERGENCY.phoneHref}
              className="scania-emergency-banner"
              style={{
                display: 'flex',
                alignItems: 'center',
                justifyContent: 'space-between',
                gap: 20,
                flexWrap: 'wrap',
                padding: '20px 26px',
                borderRadius: 14,
                background: '#1B2D5B',
                color: '#fff',
                textDecoration: 'none',
                boxShadow: '0 10px 30px rgba(0,0,0,0.12)',
              }}
            >
              <div style={{ display: 'flex', alignItems: 'center', gap: 16 }}>
                <span
                  style={{
                    display: 'flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 44,
                    height: 44,
                    borderRadius: '50%',
                    background: '#E30613',
                    flexShrink: 0,
                  }}
                >
                  <Phone size={20} color="#fff" />
                </span>
                <span>
                  <span style={{ display: 'block', fontSize: 13, letterSpacing: '0.06em', textTransform: 'uppercase', opacity: 0.75 }}>
                    Rund um die Uhr erreichbar
                  </span>
                  <span style={{ display: 'block', fontSize: 20, fontWeight: 800 }}>
                    {SCANIA_EMERGENCY.label}
                  </span>
                </span>
              </div>
              <span style={{ fontSize: 22, fontWeight: 800, whiteSpace: 'nowrap' }}>
                {SCANIA_EMERGENCY.phoneDisplay}
              </span>
            </a>
          </div>
        </section>
      )}

      {/* ═══ 2: Leistungen / Features – direkt unter dem Hero ════════════ */}
      {hasFeatures && (
        <section className="section brand-features-section">
          <div className="container">
            <AnimatedSection className="section-header" style={{ marginBottom: 40 }}>
              <div>
                <div className="section-divider" style={{ background: center.color }} />
                <div className="section-label">Unser Angebot</div>
                <h2 className="section-title">Was wir für Sie tun</h2>
              </div>
            </AnimatedSection>

            <AnimatedSection className="brand-features-grid" delay={0.05}>
              {features.map((feat) => {
                const Icon = getIcon(feat.icon)
                return (
                  <div key={feat._key ?? feat.title} className="brand-feature-card">
                    <div className="brand-feature-icon" style={{ background: accentAlpha }}>
                      <Icon size={26} color={center.color} />
                    </div>
                    <div className="brand-feature-title">{feat.title}</div>
                    <div className="brand-feature-desc">{feat.desc}</div>
                  </div>
                )
              })}
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* ═══ 3: Über die Marke ════════════════════════════════════════════ */}
      {descText && (
        <BrandAboutSection
          brandName={brand.name}
          descBlocks={descBlocks}
          highlights={highlights}
          centerColor={center.color}
        />
      )}

      {/* ═══ 3: Stats ═════════════════════════════════════════════════════ */}
      {hasStats && (
        <section
          className="brand-stats-section"
          style={{ ['--brand-stats-bg' as string]: center.color }}
        >
          <div className="container">
            <div className="brand-stats-grid">
              {stats.map((stat) => (
                <div key={stat._key ?? stat.label} className="brand-stat-item">
                  <div className="brand-stat-num">
                    <CountUp to={stat.value} suffix={stat.suffix ?? ''} />
                  </div>
                  <div className="brand-stat-lbl">{stat.label}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ═══ 4: Anwendungsgebiete ═════════════════════════════════════════ */}
      {hasApplications && (
        <section className="section brand-apps-section">
          <div className="container">
            <AnimatedSection className="section-header" style={{ marginBottom: 40 }}>
              <div>
                <div className="section-divider" style={{ background: center.color }} />
                <div className="section-label">Einsatzbereiche</div>
                <h2 className="section-title">Anwendungsgebiete</h2>
              </div>
            </AnimatedSection>

            <AnimatedSection delay={0.05}>
              <div className="brand-apps-grid">
                {applications.map((app) => {
                  const Icon = getIcon(app.icon)
                  return (
                    <div key={app._key ?? app.title} className="brand-app-card">
                      <div className="brand-app-icon" style={{ background: accentAlpha }}>
                        <Icon size={28} color={center.color} />
                      </div>
                      <div className="brand-app-title">{app.title}</div>
                      {app.desc && <div className="brand-app-desc">{app.desc}</div>}
                    </div>
                  )
                })}
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* Scroll-Ziel für „Produkte entdecken" – auf JEDER Markenseite vorhanden,
          unabhängig davon, welche Produkt-Variante (5a/5) gerendert wird. */}
      <div
        id="produkte"
        style={{ scrollMarginTop: 'calc(var(--header-h, 84px) + var(--topbar-h, 44px))' }}
      />

      {/* ═══ 5a: Isuzu – Kategorien (keine Modellvarianten, externe Links) ═ */}
      {brandSlug === 'isuzu' && <IsuzuCategorySections accent={center.color} />}

      {/* ═══ 5a: Piaggio – zwei Sections (NP6 Chassis + NPE Elektro) ═════ */}
      {brandSlug === 'piaggio' && <PiaggioProductSections accent={center.color} />}

      {/* ═══ 5a: Dhollandia – sechs Hebebühnen-Kategorien ════════════════ */}
      {brandSlug === 'dhollandia' && <DhollandiaProductSections accent={center.color} />}

      {/* ═══ 5a: Scania – 10 Lkw-Baureihen ══════════════════════════════ */}
      {brandSlug === 'scania' && <ScaniaProductSections accent={center.color} />}

      {/* ═══ 5a: UT – Aufbauten-Katalog ═════════════════════════════════ */}
      {brandSlug === 'ut' && <UTProductSections accent={center.color} />}

      {/* ═══ 5a: Hilltip – 3 Fahrzeugklassen Winterdienst ═══════════════ */}
      {brandSlug === 'hilltip' && <HilltipCategorySections accent={center.color} />}
      {brandSlug === 'hilltip' && <HilltipSnowplowsSection accent={center.color} />}

      {/* ═══ 5a: Kommunalcenter-Marken – generische Brand-Sektion ═══════ */}
      {KOMMUNAL_BRANDS[brandSlug] && (
        <KommunalBrandSections
          centerSlug={centerSlug}
          brandSlug={brandSlug}
          brandName={KOMMUNAL_BRANDS[brandSlug].brandName}
          accent={center.color}
          eyebrow={KOMMUNAL_BRANDS[brandSlug].sectionEyebrow}
          title={KOMMUNAL_BRANDS[brandSlug].sectionTitle}
          titleUrl={KOMMUNAL_BRANDS[brandSlug].sectionTitleUrl ?? null}
          lead={KOMMUNAL_BRANDS[brandSlug].sectionLead}
          homepageUrl={KOMMUNAL_BRANDS[brandSlug].homepageUrl ?? null}
          flyerUrl={KOMMUNAL_BRANDS[brandSlug].flyerUrl ?? null}
          externalCards={KOMMUNAL_BRANDS[brandSlug].externalCards}
          gallery={KOMMUNAL_BRANDS[brandSlug].gallery}
          extraCard={BRAND_EXTRA_LINK_CARDS[brandSlug]}
          models={KOMMUNAL_BRANDS[brandSlug].products.map((p) => ({
            slug: p.slug,
            title: p.title,
            shortDescription: p.shortDescription,
            image: p.image,
            category: p.category,
            externalUrl: p.externalUrl,
          }))}
        />
      )}

      {/* ═══ 5a: Stihl – eigene visuelle Werbe-Sektion (externe Links, keine Unterseiten) ═ */}
      {brandSlug === 'stihl' && <StihlShowcase />}

      {/* ═══ 5a: Pudu – filterbare Produktübersicht nach Kategorie ═══════ */}
      {brandSlug === 'pudu-robotics' && (() => {
        const pb = getMotorgeraeteBrand('pudu-robotics')
        if (!pb) return null
        return (
          <PuduFilterGrid
            accent={center.color}
            eyebrow={pb.sectionEyebrow}
            title={pb.sectionTitle}
            lead={pb.sectionLead}
            centerSlug={centerSlug}
            brandSlug={brandSlug}
            products={pb.products.map((p) => ({
              slug: p.slug,
              title: p.title,
              category: p.category ?? 'Weitere',
              alsoIn: p.alsoIn,
              image: p.image,
              shortDescription: p.shortDescription,
            }))}
          />
        )
      })()}

      {/* ═══ 5a: Motorgerätecenter-Marken (Segway) ═════════ */}
      {MOTORGERAETE_BRANDS[brandSlug] && brandSlug !== 'stihl' && brandSlug !== 'pudu-robotics' && !(brandSlug === 'segway' && SEGWAY_PRODUCTS_ON_HOLD) && (
        <KommunalBrandSections
          centerSlug={centerSlug}
          brandSlug={brandSlug}
          brandName={MOTORGERAETE_BRANDS[brandSlug].brandName}
          accent={center.color}
          eyebrow={MOTORGERAETE_BRANDS[brandSlug].sectionEyebrow}
          title={MOTORGERAETE_BRANDS[brandSlug].sectionTitle}
          lead={MOTORGERAETE_BRANDS[brandSlug].sectionLead}
          homepageUrl={MOTORGERAETE_BRANDS[brandSlug].homepageUrl ?? null}
          models={MOTORGERAETE_BRANDS[brandSlug].products.map((p) => ({
            slug: p.slug,
            title: p.title,
            shortDescription: p.shortDescription,
            image: p.image,
            category: p.category,
          }))}
        />
      )}

      {/* ═══ 5a-Shop: Segway – Verweis auf den Online-Shop (CTA statt iframe) ═══ */}
      {brandSlug === 'segway' && (
        <section className="section" style={{ background: 'var(--c-bg-2)' }}>
          <div className="container">
            <AnimatedSection delay={0.05}>
              <div
                style={{
                  position: 'relative',
                  overflow: 'hidden',
                  borderRadius: 22,
                  background: `linear-gradient(135deg, ${center.color} 0%, ${center.color}d9 100%)`,
                  padding: 'clamp(32px, 5vw, 60px)',
                  boxShadow: '0 20px 48px rgba(0,0,0,0.16)',
                }}
              >
                {/* dekorativer Kreis */}
                <div
                  aria-hidden
                  style={{
                    position: 'absolute',
                    top: '-30%',
                    right: '-8%',
                    width: 340,
                    height: 340,
                    borderRadius: '50%',
                    background: 'rgba(255,255,255,0.08)',
                    pointerEvents: 'none',
                  }}
                />
                <div style={{ position: 'relative', zIndex: 1, maxWidth: 620 }}>
                  <div className="section-divider" style={{ background: '#fff', opacity: 0.9 }} />
                  <div className="section-label" style={{ color: 'rgba(255,255,255,0.85)' }}>Online-Shop</div>
                  <h2 className="section-title" style={{ color: '#fff', marginBottom: 14 }}>
                    Segway Navimow – jetzt im Online-Shop
                  </h2>
                  <p style={{ color: 'rgba(255,255,255,0.92)', fontSize: 16, lineHeight: 1.65, maxWidth: 560, margin: '0 0 28px' }}>
                    Die gesamte Navimow-Palette – von der kompakten i-Serie bis zu den Profi-Modellen der
                    X-Serie – bequem ansehen und direkt bestellen. Beratung, Montage und Service wie gewohnt
                    persönlich bei Ernst Moser.
                  </p>
                  <a
                    href="https://shop.ernst-moser.ch/?s=segway&post_type=product"
                    target="_blank"
                    rel="noopener noreferrer"
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 9,
                      background: '#fff',
                      color: center.color,
                      padding: '15px 28px',
                      borderRadius: 12,
                      fontWeight: 700,
                      fontSize: 15,
                      textDecoration: 'none',
                      boxShadow: '0 10px 24px rgba(0,0,0,0.20)',
                    }}
                  >
                    Zum Segway Navimow Shop <ExternalLink size={16} />
                  </a>
                </div>
              </div>
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* ═══ 5b: Zusätzliche, im Admin gepflegte Produkte (Katalog-Marken) ═ */}
      {isCatalogBrand && <BrandExtraProducts products={extraCatalogProducts} accent={center.color} />}

      {/* ═══ 5: Produkte ══════════════════════════════════════════════════ */}
      {brandSlug !== 'isuzu' && brandSlug !== 'piaggio' && brandSlug !== 'dhollandia' && brandSlug !== 'scania' && brandSlug !== 'ut' && brandSlug !== 'hilltip' && !KOMMUNAL_BRANDS[brandSlug] && !MOTORGERAETE_BRANDS[brandSlug] && hasProducts && (
        <section className="section brand-products-section">
          <div className="container">
            <AnimatedSection className="section-header" style={{ marginBottom: 40 }}>
              <div>
                <div className="section-divider" style={{ background: center.color }} />
                <div className="section-label">Modelle & Produkte</div>
                <h2 className="section-title">Aktuelle Produkte</h2>
              </div>
            </AnimatedSection>

            {sanityProducts.length > 0 ? (
              <AnimatedSection className="brand-products-grid" delay={0.05}>
                {sanityProducts.map((product) => {
                  const productImgUrl =
                    productImageBySlug(product.slug?.current ?? '') ??
                    (product.mainImage ? imageUrl(product.mainImage) : null) ??
                    (brand.heroImage ? imageUrl(brand.heroImage) : null) ??
                    (brand.images?.[0] ? imageUrl(brand.images[0]) : null) ??
                    null
                  return (
                    <Link
                      key={product._id}
                      href={`/${centerSlug}/${brandSlug}/${product.slug?.current ?? ''}`}
                      className="brand-product-card"
                      style={{ ['--product-accent' as string]: center.color }}
                    >
                      <div className="brand-product-img">
                        {productImgUrl ? (
                          <Image
                            src={productImgUrl}
                            alt={product.name}
                            fill
                            style={{ objectFit: 'contain' }}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            unoptimized
                          />
                        ) : (
                          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-text-muted)' }}>
                            <Package size={40} opacity={0.2} />
                          </div>
                        )}
                      </div>
                      <div className="brand-product-body">
                        <div className="brand-product-name">{product.name}</div>
                        {product.description?.[0] && (
                          <div className="brand-product-desc">
                            {product.description[0].children?.map(c => c.text).join('').slice(0, 80)}…
                          </div>
                        )}
                      </div>
                      <div className="brand-product-footer">
                        <span className="brand-product-price">{product.priceLabel ?? ''}</span>
                        <span className="brand-product-arrow" style={{ color: center.color }}>
                          Details <ArrowRight size={13} />
                        </span>
                      </div>
                    </Link>
                  )
                })}
                {BRAND_EXTRA_LINK_CARDS[brandSlug] && (() => {
                  const card = BRAND_EXTRA_LINK_CARDS[brandSlug]
                  return (
                    <a
                      key="extra-link-card"
                      href={card.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="brand-product-card"
                      style={{ ['--product-accent' as string]: center.color }}
                    >
                      <div className="brand-product-img">
                        <Image
                          src={card.image}
                          alt={card.name}
                          fill
                          style={{ objectFit: 'cover' }}
                          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                          unoptimized
                        />
                      </div>
                      <div className="brand-product-body">
                        <div className="brand-product-name">{card.name}</div>
                        {card.desc && <div className="brand-product-desc">{card.desc}</div>}
                      </div>
                      <div className="brand-product-footer">
                        <span className="brand-product-price" />
                        <span className="brand-product-arrow" style={{ color: center.color }}>
                          Ansehen <ExternalLink size={13} />
                        </span>
                      </div>
                    </a>
                  )
                })()}
              </AnimatedSection>
            ) : (
              <AnimatedSection className="brand-products-grid" delay={0.05}>
                {inlineProducts.map((p) => (
                    <div
                      key={p._key}
                      className="brand-product-card brand-product-card--static"
                      style={{ ['--product-accent' as string]: center.color }}
                    >
                      <div className="brand-product-img">
                        {p.image?.asset ? (
                          <Image
                            src={imageUrl(p.image)}
                            alt={p.name}
                            fill
                            style={{ objectFit: 'contain' }}
                            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                            unoptimized
                          />
                        ) : (
                          <div style={{ height: '100%', display: 'flex', alignItems: 'center', justifyContent: 'center', color: 'var(--c-text-muted)' }}>
                            <Package size={40} opacity={0.2} />
                          </div>
                        )}
                      </div>
                      <div className="brand-product-body">
                        <div className="brand-product-name">{p.name}</div>
                        {p.info && <div className="brand-product-desc">{p.info}</div>}
                      </div>
                      <div className="brand-product-footer">
                        <span className="brand-product-arrow" style={{ color: center.color }}>
                          Auf Anfrage erhältlich
                        </span>
                      </div>
                    </div>
                ))}
              </AnimatedSection>
            )}
          </div>
        </section>
      )}

      {/* ═══ 5b: Isuzu – Flotten-Carousel (direkt nach Truck-Section) ═══ */}
      {brandSlug === 'isuzu' && <IsuzuFleetCarousel accent={center.color} />}

      {/* ═══ 5c: Isuzu – lokales Truck-Werbevideo ═══════════════════════ */}
      {brandSlug === 'isuzu' && <IsuzuVideoSection accent={center.color} />}

      {/* ═══ 5b: Piaggio – Flotten-Carousel (direkt nach NPE-Section) ═══ */}
      {brandSlug === 'piaggio' && <PiaggioFleetCarousel accent={center.color} />}

      {/* ═══ 5b: Fiat – Flotten-Carousel (direkt nach Produkt-Grid) ═════ */}
      {brandSlug === 'fiat' && <FiatFleetCarousel accent={center.color} />}

      {/* ═══ 5b: Scania – Flotten-Carousel (direkt nach Produkt-Grid) ═══ */}
      {brandSlug === 'scania' && <ScaniaFleetCarousel accent={center.color} />}

      {/* ═══ 5b: UT – Aufbauten-Carousel (direkt nach Produkt-Grid) ═════ */}
      {brandSlug === 'ut' && <UTFleetCarousel accent={center.color} />}

      {/* ═══ 5b: Hilltip – Carousel (direkt nach Kategorien-Grid) ═══════ */}
      {brandSlug === 'hilltip' && <HilltipFleetCarousel accent={center.color} />}

      {/* ═══ 5b: Kommunalcenter – generisches Karussell ═════════════════ */}
      {KOMMUNAL_BRANDS[brandSlug] && KOMMUNAL_CAROUSEL_SLIDES[brandSlug] && (
        <KommunalFleetCarousel
          brandSlug={brandSlug}
          accent={center.color}
          eyebrow={KOMMUNAL_BRANDS[brandSlug].carouselEyebrow}
          heading={KOMMUNAL_BRANDS[brandSlug].carouselHeading}
          ariaLabel={KOMMUNAL_BRANDS[brandSlug].carouselAriaLabel}
        />
      )}

      {/* ═══ 5b: Motorgerätecenter – generisches Karussell ══════════════ */}
      {MOTORGERAETE_BRANDS[brandSlug] && brandSlug !== 'stihl' && brandSlug !== 'pudu-robotics' && MOTORGERAETE_CAROUSEL_SLIDES[brandSlug] && (
        <KommunalFleetCarousel
          brandSlug={brandSlug}
          accent={center.color}
          eyebrow={MOTORGERAETE_BRANDS[brandSlug].carouselEyebrow}
          heading={MOTORGERAETE_BRANDS[brandSlug].carouselHeading}
          ariaLabel={MOTORGERAETE_BRANDS[brandSlug].carouselAriaLabel}
        />
      )}

      {/* ═══ 5b: Generisches Sanity-getriebenes Karussell (Fallback) ════ */}
      {!['isuzu', 'piaggio', 'fiat', 'scania', 'ut', 'hilltip'].includes(brandSlug) &&
        !KOMMUNAL_BRANDS[brandSlug] &&
        !MOTORGERAETE_BRANDS[brandSlug] &&
        sanityProducts.length > 0 && (
          <GenericFleetCarousel
            accent={center.color}
            eyebrow={`Die ${brand.name}-Auswahl`}
            heading={`${brand.name} im Überblick`}
            ariaLabel={`${brand.name} Modelle`}
            slides={sanityProducts.map((p) => {
              const slug = p.slug?.current ?? ''
              const img =
                productImageBySlug(slug) ??
                (p.mainImage ? imageUrl(p.mainImage) : null) ??
                (brand.heroImage ? imageUrl(brand.heroImage) : null) ??
                '/images/placeholder.png'
              const desc =
                p.description?.[0]?.children
                  ?.map((c) => c.text)
                  .join('')
                  .slice(0, 200) ?? ''
              return {
                slug,
                title: p.name,
                description: desc,
                image: img,
                imageAlt: p.name,
                detailUrl: `/${centerSlug}/${brandSlug}/${slug}`,
              }
            })}
          />
      )}

      {/* ═══ 5c: Brand-Werbevideo (nur wenn Marke ein Video hat) ════════ */}
      {(() => {
        const video = getBrandVideo(brandSlug)
        if (!video) return null
        return (
          <BrandVideoSection
            video={video}
            brandName={brand.name}
            accent={center.color}
          />
        )
      })()}

      {/* ═══ 6: Highlights / USPs ════════════════════════════════════════ */}
      {hasHighlights && (
        <section className="section brand-highlights-section">
          <div className="container">
            <AnimatedSection className="section-header" style={{ marginBottom: 40 }}>
              <div>
                <div className="section-divider" style={{ background: center.color }} />
                <div className="section-label">Warum {brand.name}</div>
                <h2 className="section-title">Das zeichnet die Marke aus</h2>
              </div>
            </AnimatedSection>

            <AnimatedSection className="brand-highlights-grid" delay={0.05}>
              {highlights.map((h) => {
                const Icon = getIcon(h.icon)
                return (
                  <div key={h._key ?? h.label} className="brand-highlight-card">
                    <div
                      className="brand-highlight-icon"
                      style={{ background: accentAlpha, color: center.color }}
                    >
                      <Icon size={48} />
                    </div>
                    <div className="brand-highlight-label">{h.label}</div>
                    {h.desc && <div className="brand-highlight-desc">{h.desc}</div>}
                  </div>
                )
              })}
            </AnimatedSection>
          </div>
        </section>
      )}

      {/* ═══ 8: Verkäufer (LETZTE Section — nichts danach) ══════════════ */}
      <BrandSalespersonSection
        sp={sp}
        brandName={brand.name}
        center={center}
        centerSlug={centerSlug}
        photoUrl={spPhotoUrl}
      />
    </>
  )
}
