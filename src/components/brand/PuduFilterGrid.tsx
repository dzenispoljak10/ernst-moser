'use client'

import { useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'
import { motion, AnimatePresence } from 'framer-motion'
import { ArrowRight } from 'lucide-react'

export interface PuduProduct {
  slug: string
  title: string
  category: string
  /** Zusätzliche Kategorien, in denen das Produkt ebenfalls erscheint */
  alsoIn?: string[]
  image: string
  shortDescription: string
}

interface Props {
  products: PuduProduct[]
  accent: string
  eyebrow: string
  title: string
  lead: string
  centerSlug: string
  brandSlug: string
}

/** Reihenfolge & Bezeichnungen laut Kundenvorgabe; Untertitel = Pudus offizielle Kategorie. */
const CATEGORIES: Array<{ key: string; label: string; sub: string }> = [
  { key: 'Reinigungsroboter', label: 'Reinigungsroboter', sub: 'Gewerbliche Reinigungsroboter' },
  { key: 'Serviceroboter', label: 'Serviceroboter', sub: 'Gewerbliche Lieferroboter' },
  { key: 'Transportroboter', label: 'Transportroboter', sub: 'Industrielle Liefer- und Transportroboter' },
  { key: 'Marketingroboter', label: 'Marketingroboter', sub: 'Lieferung & Werbung kombiniert' },
  { key: 'Mähroboter', label: 'Gewerbliche Mähroboter', sub: 'Autonome Rasenpflege für grosse Flächen' },
]

const inCat = (p: PuduProduct, key: string) => p.category === key || (p.alsoIn ?? []).includes(key)

function Card({ p, i, accent, href }: { p: PuduProduct; i: number; accent: string; href: string }) {
  return (
    <motion.div
      layout
      initial={{ opacity: 0, scale: 0.96 }}
      animate={{ opacity: 1, scale: 1 }}
      exit={{ opacity: 0, scale: 0.96 }}
      transition={{ duration: 0.3, delay: Math.min(i, 8) * 0.03, ease: [0.4, 0, 0.2, 1] }}
    >
      <Link href={href} className="kommunal-card" style={{ ['--kommunal-accent' as string]: accent }}>
        <div className="kommunal-card-img-wrap">
          <Image
            src={p.image}
            alt={p.title}
            fill
            className="kommunal-card-img"
            sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
            unoptimized
          />
        </div>
        <div className="kommunal-card-body">
          <h4 className="kommunal-card-title">{p.title}</h4>
          <p className="kommunal-card-desc">{p.shortDescription}</p>
          <div className="kommunal-card-footer">
            <span className="kommunal-card-link" style={{ color: accent }}>
              Details
              <ArrowRight size={15} />
            </span>
          </div>
        </div>
      </Link>
    </motion.div>
  )
}

export default function PuduFilterGrid({ products, accent, eyebrow, title, lead, centerSlug, brandSlug }: Props) {
  const [active, setActive] = useState<string>('Alle')
  const cats = CATEGORIES.filter((c) => products.some((p) => inCat(p, c.key)))
  const countFor = (key: string) => (key === 'Alle' ? products.length : products.filter((p) => inCat(p, key)).length)
  const href = (p: PuduProduct) => `/${centerSlug}/${brandSlug}/${p.slug}`

  return (
    <section className="kommunal-section">
      <div className="kommunal-section-inner">
        <div className="kommunal-section-header">
          <div className="kommunal-section-eyebrow" style={{ color: accent }}>{eyebrow}</div>
          <h2 className="kommunal-section-title">{title}</h2>
          <p className="kommunal-section-lead">{lead}</p>
        </div>

        <div className="pudu-filter-bar">
          {[{ key: 'Alle', label: 'Alle' }, ...cats].map((c) => {
            const on = active === c.key
            return (
              <button
                key={c.key}
                className={`pudu-filter-chip${on ? ' active' : ''}`}
                style={on ? { background: accent, borderColor: accent, boxShadow: `0 8px 20px ${accent}40` } : {}}
                onClick={() => setActive(c.key)}
              >
                {c.label}
                <span className="pudu-filter-count" style={on ? { background: 'rgba(255,255,255,0.25)', color: '#fff' } : { color: accent }}>
                  {countFor(c.key)}
                </span>
              </button>
            )
          })}
        </div>

        {/* «Alle»: sämtliche Roboter, gegliedert nach Einsatzbereich */}
        {(active === 'Alle' ? cats : cats.filter((c) => c.key === active)).map((c) => {
          const list = products.filter((p) => inCat(p, c.key))
          return (
            <div key={c.key} className="pudu-group">
              <div className="pudu-group-head">
                <h3 className="pudu-group-title">
                  <span className="pudu-group-bar" style={{ background: accent }} />
                  {c.label}
                  <span className="pudu-group-count" style={{ color: accent }}>{list.length}</span>
                </h3>
                <p className="pudu-group-sub">{c.sub}</p>
              </div>
              <motion.div className="kommunal-grid" layout>
                <AnimatePresence mode="popLayout">
                  {list.map((p, i) => (
                    <Card key={`${c.key}-${p.slug}`} p={p} i={i} accent={accent} href={href(p)} />
                  ))}
                </AnimatePresence>
              </motion.div>
            </div>
          )
        })}
      </div>
    </section>
  )
}
