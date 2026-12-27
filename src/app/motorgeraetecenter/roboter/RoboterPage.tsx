'use client'
/* eslint-disable @next/next/no-img-element */

import { useEffect, useRef, useState } from 'react'
import Link from 'next/link'
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useInView,
  useMotionValue,
  type MotionValue,
} from 'framer-motion'
import { ArrowRight, ArrowDown, Phone, Satellite, Eye, Scissors, Smartphone, ScanLine, Cpu, Building2, Mountain, Wrench, Settings, Leaf } from 'lucide-react'
import { MOWERS, NEW_2027, PUDU_GROUPS, IMG, PHONE, PHONE_HREF, measureHeader } from './_shared/data'

const GREEN = '#7dff9b'
const ORANGE = '#ff6a1a'
const CYAN = '#4fd8ff'
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/* ═════════════════════════ HERO – Taschenlampen-Effekt ═════════════════════════ */
function Hero() {
  const ref = useRef<HTMLElement>(null)
  const mx = useMotionValue(0.62)
  const my = useMotionValue(0.55)
  const sx = useSpring(mx, { stiffness: 90, damping: 20 })
  const sy = useSpring(my, { stiffness: 90, damping: 20 })
  const [touched, setTouched] = useState(false)

  // Ohne Maus (Handy): Lichtkegel wandert automatisch
  useEffect(() => {
    if (touched) return
    let t = 0
    let raf = 0
    const loop = () => {
      t += 0.006
      mx.set(0.55 + Math.sin(t) * 0.25)
      my.set(0.55 + Math.cos(t * 1.3) * 0.18)
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => cancelAnimationFrame(raf)
  }, [touched, mx, my])

  useEffect(() => {
    const el = ref.current
    if (!el) return
    const unsub = [sx.on('change', (v) => el.style.setProperty('--mx', `${v * 100}%`)), sy.on('change', (v) => el.style.setProperty('--my', `${v * 100}%`))]
    return () => unsub.forEach((u) => u())
  }, [sx, sy])

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end start'] })
  const scale = useTransform(scrollYProgress, [0, 1], [1, 1.25])
  const textY = useTransform(scrollYProgress, [0, 1], [0, 220])
  const fade = useTransform(scrollYProgress, [0, 0.8], [1, 0])

  return (
    <section
      ref={ref}
      className="va-hero"
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        setTouched(true)
        const r = e.currentTarget.getBoundingClientRect()
        mx.set((e.clientX - r.left) / r.width)
        my.set((e.clientY - r.top) / r.height)
      }}
    >
      <motion.div className="va-hero-img" style={{ scale }}>
        <div className="va-hero-pic va-hero-dim" style={{ backgroundImage: `url(${IMG.h5Keyvisual})` }} />
      </motion.div>
      <motion.div className="va-hero-img va-hero-lit" style={{ scale }}>
        <div className="va-hero-pic" style={{ backgroundImage: `url(${IMG.h5Keyvisual})` }} />
      </motion.div>
      <div className="va-hero-grain" />
      <div className="va-hero-vignette" />

      <motion.div className="va-hero-inner" style={{ y: textY, opacity: fade }}>
        <motion.div className="va-eyebrow" initial={{ opacity: 0, y: 14 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 0.2 }}>
          <span className="va-dot" /> Neu 2027 &nbsp;·&nbsp; Segway Navimow H5 Pro
        </motion.div>
        <h1 className="va-h1">
          {['Die', 'Zukunft'].map((w, i) => (
            <span key={w} className="va-mask">
              <motion.span initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.3 + i * 0.12, ease: EASE }}>
                {w}
              </motion.span>
            </span>
          ))}
          <br />
          <span className="va-mask">
            <motion.span className="va-outline" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.55, ease: EASE }}>
              arbeitet
            </motion.span>
          </span>{' '}
          <span className="va-mask">
            <motion.span className="va-grad" initial={{ y: '110%' }} animate={{ y: 0 }} transition={{ duration: 1.1, delay: 0.68, ease: EASE }}>
              autonom.
            </motion.span>
          </span>
        </h1>
        <motion.p className="va-lead" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: 1, delay: 1.1 }}>
          Segway Navimow mäht ohne Begrenzungsdraht bis zur letzten Kante. Pudu Robotics reinigt, liefert, transportiert und
          mäht vollautonom. Geliefert, eingerichtet und gewartet von Ernst Moser.
        </motion.p>
        <motion.div className="va-cta-row" initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.8, delay: 1.25 }}>
          <a href="#navimow" className="va-btn va-btn-green">
            Segway Navimow <ArrowRight size={16} />
          </a>
          <a href="#pudu" className="va-btn va-btn-ghost">
            Pudu Robotics <ArrowRight size={16} />
          </a>
        </motion.div>
      </motion.div>

      <motion.div className="va-scroll" style={{ opacity: fade }}>
        <span>Scrollen</span>
        <ArrowDown size={14} />
      </motion.div>
      <div className="va-hint">Bewegen Sie die Maus ✦</div>
    </section>
  )
}

/* ═════════════════════════ MARQUEE ═════════════════════════ */
function Marquee({ words, color, reverse }: { words: string[]; color: string; reverse?: boolean }) {
  const row = [...words, ...words, ...words, ...words]
  return (
    <div className="va-marquee" style={{ ['--c' as string]: color }}>
      <div className={`va-marquee-track ${reverse ? 'rev' : ''}`}>
        {row.map((w, i) => (
          <span key={i}>
            {w} <i>✦</i>
          </span>
        ))}
      </div>
    </div>
  )
}

/* ═════════════════════════ NAVIMOW – Sticky Scroll-Story ═════════════════════════ */
// Boustrophedon-Mähmuster (Streifen) als SVG-Pfad
const STRIPES = (() => {
  let d = 'M 60 60'
  const rows = 9
  for (let i = 0; i < rows; i++) {
    const y = 60 + i * 60
    d += i % 2 === 0 ? ` L 940 ${y}` : ` L 60 ${y}`
    if (i < rows - 1) d += ` L ${i % 2 === 0 ? 940 : 60} ${y + 60}`
  }
  return d
})()

const NAV_STEPS = [
  { icon: Scissors, k: '01', title: 'Ausfahrbarer Mäharm', big: '+7,7 cm', text: 'Das Mähwerk sitzt an einem ausfahrbaren Roboterarm und bewegt sich um bis zu 7,7 cm nach aussen – für echtes Zero-Kantenmähen ohne Nacharbeit.' },
  { icon: Mountain, k: '02', title: 'Allradantrieb (4WD)', big: '4WD', text: 'Rasenfreundlicher Allradantrieb, der jedes Gelände meistert – auch Hänge und unebene Flächen.' },
  { icon: Eye, k: '03', title: 'Infrarot-Wärmesensor', big: '360°', text: '360°-KI-Kamera, LiDAR und Infrarot-Wärmesensor erkennen Hindernisse rundum – für verbesserte Tiersicherheit.' },
]

function StepText({ p, i, step }: { p: MotionValue<number>; i: number; step: (typeof NAV_STEPS)[number] }) {
  const a = i / 3
  const b = (i + 1) / 3
  const opacity = useTransform(p, [a, a + 0.06, b - 0.06, b], [0, 1, 1, i === 2 ? 1 : 0])
  const y = useTransform(p, [a, a + 0.08, b - 0.06, b], [60, 0, 0, i === 2 ? 0 : -60])
  const Icon = step.icon
  return (
    <motion.div className="va-step" style={{ opacity, y }}>
      <div className="va-step-k">
        <Icon size={18} /> {step.k} / 03
      </div>
      <div className="va-step-big">{step.big}</div>
      <h3>{step.title}</h3>
      <p>{step.text}</p>
    </motion.div>
  )
}

function NavimowStory() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const p = useSpring(scrollYProgress, { stiffness: 120, damping: 30 })
  const path = useTransform(p, [0.02, 0.95], [0, 1])
  const scale = useTransform(p, [0, 0.5, 1], [0.8, 1.08, 1])
  const rotate = useTransform(p, [0, 1], [-6, 4])
  const x = useTransform(p, [0, 0.5, 1], ['-6%', '4%', '0%'])
  const glow = useTransform(p, [0, 1], [0.15, 0.55])
  const bar = useTransform(p, [0, 1], ['0%', '100%'])

  return (
    <section ref={ref} id="navimow" className="va-story">
      <div className="va-sticky">
        <div className="va-story-bg" />
        <svg className="va-stripes" viewBox="0 0 1000 600" preserveAspectRatio="xMidYMid slice" aria-hidden>
          <path d={STRIPES} className="va-stripes-ghost" />
          <motion.path d={STRIPES} className="va-stripes-mowed" style={{ pathLength: path }} />
        </svg>

        <div className="va-sats" aria-hidden>
          {[18, 50, 82].map((l, i) => (
            <div key={l} className="va-sat" style={{ left: `${l}%`, animationDelay: `${i * 0.7}s` }}>
              <Satellite size={16} />
              <span className="va-sat-beam" />
            </div>
          ))}
        </div>

        <div className="container va-story-grid">
          <div className="va-story-left">
            <img src={IMG.navimowLogo} alt="Segway Navimow" className="va-logo-white" style={{ height: 26 }} />
            <h2 className="va-h2">
              Mähen bis zur
              <br />
              <span style={{ color: GREEN }}>letzten Kante.</span>
            </h2>
            <div className="va-steps">
              {NAV_STEPS.map((s, i) => (
                <StepText key={s.k} p={p} i={i} step={s} />
              ))}
            </div>
            <div className="va-progress">
              <motion.span style={{ width: bar }} />
            </div>
            <div className="va-avail">Navimow H5 Pro · Erhältlich ab Anfang 2027</div>
          </div>

          <div className="va-story-right">
            <motion.div className="va-mower-glow" style={{ opacity: glow }} />
            <motion.img src={IMG.h5Arm} alt="Segway Navimow H5 Pro mit ausfahrbarem Mäharm" className="va-mower va-mower-blend" style={{ scale, rotate, x }} />
            <div className="va-hud va-hud-1">
              <b>TRI-FUSION</b> LiDAR · NRTK · Vision
            </div>
            <div className="va-hud va-hud-2">
              <b>INFRAROT</b> Tiersicherheit aktiv
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ NAVIMOW – Horizontale Modell-Galerie ═════════════════════════ */
function NavimowLineup() {
  const ref = useRef<HTMLElement>(null)
  const track = useRef<HTMLDivElement>(null)
  const [dist, setDist] = useState(0)
  useEffect(() => {
    const calc = () => {
      if (track.current) setDist(Math.max(0, track.current.scrollWidth - window.innerWidth + 48))
    }
    calc()
    window.addEventListener('resize', calc)
    return () => window.removeEventListener('resize', calc)
  }, [])
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] })
  const xs = useSpring(useTransform(scrollYProgress, [0, 1], [0, -dist]), { stiffness: 120, damping: 30 })

  return (
    <section ref={ref} className="va-lineup" style={{ height: `calc(100svh + ${dist}px)` }}>
      <div className="va-sticky va-lineup-sticky">
        <div className="container va-lineup-head">
          <div>
            <div className="va-kicker" style={{ color: ORANGE }}>Das aktuelle Segway-Navimow-Sortiment</div>
            <h2 className="va-h2">Für jeden Rasen. Von 800 m² bis 2.4 Hektar.</h2>
          </div>
          <Link href="/motorgeraetecenter/segway" className="va-btn va-btn-ghost">
            Alle Modelle <ArrowRight size={16} />
          </Link>
        </div>
        <motion.div ref={track} className="va-track" style={{ x: xs }}>
          {MOWERS.map((m, i) => (
            <Link key={m.slug} href={m.href} className="va-card">
              <span className="va-card-num">{String(i + 1).padStart(2, '0')}</span>
              <span className="va-card-series">{m.series}</span>
              <div className="va-card-img">
                <img src={m.img} alt={`Navimow ${m.name}`} loading="lazy" />
              </div>
              <div className="va-card-foot">
                <div>
                  <h3>Navimow {m.name}</h3>
                  <p>{m.tag}</p>
                </div>
                {m.area && (
                  <div className="va-card-area">
                    <b>{m.area.toLocaleString('de-CH')}</b>
                    <span>m²</span>
                  </div>
                )}
              </div>
              <span className="va-card-arrow">
                <ArrowRight size={18} />
              </span>
            </Link>
          ))}
        </motion.div>
      </div>
    </section>
  )
}

/* ═════════════════════════ ÜBERGANG ═════════════════════════ */
function Transition() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const x1 = useTransform(scrollYProgress, [0, 1], ['10%', '-30%'])
  const x2 = useTransform(scrollYProgress, [0, 1], ['-30%', '10%'])
  return (
    <section ref={ref} className="va-trans">
      <motion.div style={{ x: x1 }} className="va-trans-line">
        Vom Garten <span className="va-outline">Vom Garten</span> Vom Garten
      </motion.div>
      <motion.div style={{ x: x2 }} className="va-trans-line va-trans-blue">
        ins Gebäude. <span className="va-outline">ins Gebäude.</span> ins Gebäude.
      </motion.div>
    </section>
  )
}

/* ═════════════════════════ PM1400 – Silhouette ═════════════════════════ */
function Pm1400() {
  const ref = useRef<HTMLElement>(null)
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const bright = useTransform(scrollYProgress, [0.15, 0.55], [0.25, 1])
  const filter = useTransform(bright, (v) => `brightness(${v})`)
  const scale = useTransform(scrollYProgress, [0, 1], [1.12, 1])
  const sweep = useTransform(scrollYProgress, [0.2, 0.7], ['-30%', '130%'])
  return (
    <section ref={ref} className="va-pm">
      <motion.picture className="va-pm-img" style={{ filter, scale }}>
        <source media="(max-width: 760px)" srcSet={IMG.pm1400LineupMobile} />
        <img src={IMG.pm1400Lineup} alt="Silhouette des Segway Navimow Terranox PM1400" />
      </motion.picture>
      <motion.div className="va-pm-sweep" style={{ left: sweep }} />
      <div className="va-pm-fade" />
      <div className="container va-pm-text">
        <motion.div initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, margin: '-15% 0px' }} transition={{ duration: 1, ease: EASE }}>
          <div className="va-kicker" style={{ color: ORANGE }}>Neu 2027 · Grossflächen-Mähroboter</div>
          <h2 className="va-h2">
            Navimow Terranox
            <br />
            <span className="va-grad-orange">PM1400.</span>
          </h2>
          <p className="va-sub" style={{ maxWidth: 520 }}>
            Konstruiert für grosse Rasenflächen: Der neue Grossflächen-Mähroboter von Segway Navimow ist eines der grossen
            Highlights für 2027. Marktstart voraussichtlich Anfang 2027 – sichern Sie sich jetzt eine Beratung.
          </p>
          <a href={PHONE_HREF} className="va-btn va-btn-ghost" style={{ marginTop: 28 }}>
            <Phone size={16} /> Vormerken lassen
          </a>
        </motion.div>
      </div>
    </section>
  )
}

/* ═════════════════════════ NEU 2027 ═════════════════════════ */
function NewModels() {
  return (
    <section className="va-new">
      <div className="container">
        <div className="va-new-head">
          <div className="va-kicker" style={{ color: GREEN }}>Neu im Sortiment</div>
          <h2 className="va-h2">Die Segway-Navimow-Neuheiten 2027.</h2>
        </div>
        <div className="va-new-grid">
          {NEW_2027.map((m, i) => (
            <motion.article
              key={m.name}
              className={`va-new-card ${i === 0 ? 'big' : ''} ${m.imgDark ? 'dark' : 'light'}`}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-10% 0px' }}
              transition={{ duration: 0.8, delay: (i % 3) * 0.08, ease: EASE }}
            >
              <div className="va-new-img">
                <img src={m.img} alt={m.name} loading="lazy" />
              </div>
              <div className="va-new-body">
                <span className="va-new-series">{m.series}</span>
                <h3>{m.name}</h3>
                <p>{m.text}</p>
                <div className="va-new-facts">
                  {m.facts.map((f) => (
                    <span key={f}>{f}</span>
                  ))}
                </div>
                <div className="va-new-status">{m.status}</div>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ PUDU – Bühne ═════════════════════════ */
const PUDU_TAGS = [
  { t: 'LiDAR-SLAM', s: 'Kartiert jeden Raum', x: '3%', y: '6%', icon: ScanLine },
  { t: 'Lift-Anbindung', s: 'FlashBot Max fährt über Etagen', x: '73%', y: '4%', icon: Building2 },
  { t: 'RTK ±2,5 cm', s: 'GT7 mäht exakte Streifen', x: '0%', y: '28%', icon: Leaf },
  { t: 'Bis 2000 kg', s: 'MP2000 bewegt Paletten', x: '76%', y: '27%', icon: Settings },
]

function PuduStage() {
  const ref = useRef<HTMLDivElement>(null)
  const inView = useInView(ref, { once: true, margin: '-20% 0px' })
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] })
  const y1 = useTransform(scrollYProgress, [0, 1], [90, -60])
  const y2 = useTransform(scrollYProgress, [0, 1], [40, -110])
  const y3 = useTransform(scrollYProgress, [0, 1], [120, -40])
  const total = new Set(PUDU_GROUPS.flatMap((g) => g.bots.map((b) => b.slug))).size
  return (
    <section id="pudu" className="va-pudu">
      <div className="va-pudu-bg" />
      <div className="container">
        <div className="va-pudu-head">
          <img src={IMG.puduLogo} alt="Pudu Robotics" className="va-logo-white" style={{ height: 40 }} />
          <h2 className="va-h2 va-pudu-h2">
            Roboter, die <span style={{ color: CYAN }}>mitdenken.</span>
          </h2>
          <p className="va-sub">
            Reinigen, liefern, transportieren, mähen: Pudu Robotics deckt mit autonomen Robotern jeden gewerblichen Einsatzbereich
            ab – vom Restaurant über Spital und Lager bis zur Sportanlage. Bei uns erhältlich, inklusive Einrichtung und Service.
          </p>
          <div className="va-pudu-count">
            <b>{total}</b> Roboter <i /> <b>{PUDU_GROUPS.length}</b> Einsatzbereiche
          </div>
        </div>

        <div ref={ref} className="va-stage">
          <div className="va-radar">
            <div className="va-radar-sweep" />
            {[1, 2, 3, 4].map((r) => (
              <span key={r} className="va-radar-ring" style={{ inset: `${(4 - r) * 12}%` }} />
            ))}
            {Array.from({ length: 22 }).map((_, i) => (
              <span
                key={i}
                className="va-radar-pt"
                style={{ left: `${(50 + Math.cos(i * 2.4) * (18 + (i % 5) * 7)).toFixed(2)}%`, top: `${(50 + Math.sin(i * 2.4) * (18 + (i % 5) * 7)).toFixed(2)}%`, animationDelay: `${(i % 8) * 0.5}s` }}
              />
            ))}
          </div>
          <div className="va-trio">
            {[
              { src: IMG.cc1Disc, alt: 'Pudu CC1 Pro Disc', y: y1, cls: 'side' },
              { src: IMG.bella, alt: 'Pudu BellaBot Pro', y: y2, cls: 'mid' },
              { src: IMG.gt5, alt: 'Pudu GT5', y: y3, cls: 'side' },
            ].map((r, i) => (
              <motion.img
                key={r.alt}
                src={r.src}
                alt={r.alt}
                className={`va-trio-img ${r.cls}`}
                style={{ y: r.y }}
                initial={{ opacity: 0, scale: 0.85 }}
                animate={inView ? { opacity: 1, scale: 1 } : {}}
                transition={{ duration: 1.2, delay: i * 0.15, ease: EASE }}
              />
            ))}
          </div>
          {PUDU_TAGS.map((t, i) => {
            const Icon = t.icon
            return (
              <motion.div key={t.t} className="va-tag" style={{ left: t.x, top: t.y }} initial={{ opacity: 0, y: 20, filter: 'blur(8px)' }} animate={inView ? { opacity: 1, y: 0, filter: 'blur(0px)' } : {}} transition={{ duration: 0.8, delay: 0.6 + i * 0.18, ease: EASE }}>
                <Icon size={16} />
                <div>
                  <b>{t.t}</b>
                  <span>{t.s}</span>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ PUDU – Einsatzbereiche ═════════════════════════ */
function PuduRange() {
  const [tab, setTab] = useState(0)
  const g = PUDU_GROUPS[tab]
  return (
    <section className="va-range">
      <div className="container">
        <div className="va-cats">
          {PUDU_GROUPS.map((gr, i) => (
            <button key={gr.key} onClick={() => setTab(i)} className={`va-cat ${i === tab ? 'on' : ''}`}>
              {i === tab && <motion.span layoutId="va-cat" className="va-cat-glow" transition={{ type: 'spring', stiffness: 380, damping: 34 }} />}
              <span className="va-cat-img">
                <img src={gr.bots[0].img} alt="" />
              </span>
              <span className="va-cat-label">{gr.label}</span>
              <span className="va-cat-sub">{gr.bots.length} {gr.bots.length === 1 ? 'Modell' : 'Modelle'}</span>
            </button>
          ))}
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={g.key} initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -16 }} transition={{ duration: 0.45, ease: EASE }}>
            <div className="va-range-head">
              <span>{g.sub}</span>
              <h3 className="va-range-claim">{g.claim}</h3>
            </div>
            <div className="va-bots">
              {g.bots.map((b, i) => (
                <motion.div key={b.slug} initial={{ opacity: 0, y: 40 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.6, delay: i * 0.06, ease: EASE }}>
                  <Link href={b.href} className="va-bot">
                    <div className="va-bot-img">
                      <img src={b.img} alt={b.name} loading="lazy" />
                    </div>
                    <h4>{b.name}</h4>
                    <p>{b.desc}</p>
                    <span className="va-bot-link">
                      Zum Roboter <ArrowRight size={14} />
                    </span>
                  </Link>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </AnimatePresence>
        <div style={{ textAlign: 'center', marginTop: 48 }}>
          <Link href="/motorgeraetecenter/pudu-robotics" className="va-btn va-btn-cyan">
            Alle Pudu-Roboter ansehen <ArrowRight size={16} />
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ AMBROGIO + ABLAUF ═════════════════════════ */
const ABLAUF = [
  { icon: Phone, step: '01', title: 'Beratung & Demo', desc: 'Wir analysieren Ihren Bedarf und zeigen Ihnen den passenden Roboter vor Ort.' },
  { icon: Settings, step: '02', title: 'Installation & Setup', desc: 'Wir richten Karte, Zonen und App ein – einsatzbereit ab Tag 1.' },
  { icon: Wrench, step: '03', title: 'Service & Support', desc: 'Wartung, Updates und schneller Support aus unserer Werkstatt in Gerlafingen.' },
]

function Ablauf() {
  return (
    <section className="va-ablauf">
      <div className="container">
        <div className="va-ablauf-grid">
          {ABLAUF.map((a, i) => {
            const Icon = a.icon
            return (
              <motion.div key={a.step} className="va-ablauf-item" initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.1, ease: EASE }}>
                <span className="va-ablauf-step">{a.step}</span>
                <Icon size={22} color={GREEN} />
                <h3>{a.title}</h3>
                <p>{a.desc}</p>
              </motion.div>
            )
          })}
        </div>
        <Link href="/motorgeraetecenter/ambrogio" className="va-ambrogio">
          <img src={IMG.ambrogio} alt="Ambrogio Mähroboter" />
          <div>
            <span>Ebenfalls bei uns</span>
            <b>Ambrogio Mähroboter</b>
            <p>Italienische Mähroboter für die autonome Rasenpflege.</p>
          </div>
          <ArrowRight size={20} />
        </Link>
      </div>
    </section>
  )
}

/* ═════════════════════════ ZAHLEN ═════════════════════════ */
function Counter({ to, suffix = '', dur = 1.6 }: { to: number; suffix?: string; dur?: number }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true })
  const [v, setV] = useState(0)
  useEffect(() => {
    if (!inView) return
    const start = performance.now()
    let raf = 0
    const tick = (n: number) => {
      const k = Math.min(1, (n - start) / (dur * 1000))
      setV(Math.round(to * (1 - Math.pow(1 - k, 3))))
      if (k < 1) raf = requestAnimationFrame(tick)
    }
    raf = requestAnimationFrame(tick)
    return () => cancelAnimationFrame(raf)
  }, [inView, to, dur])
  return (
    <span ref={ref}>
      {v.toLocaleString('de-CH')}
      {suffix}
    </span>
  )
}

function Stats() {
  const items = [
    { n: 24000, s: ' m²', l: 'Mähfläche mit dem Navimow Terranox CM240' },
    { n: 70000, s: ' m²', l: 'pro Akkuladung mit dem Pudu GT7' },
    { n: 40, s: '+', l: 'Länder mit Segway Navimow' },
    { n: 200, s: '+', l: 'erteilte Navimow-Patente' },
  ]
  return (
    <section className="va-stats">
      <div className="container va-stats-grid">
        {items.map((it) => (
          <div key={it.l} className="va-stat">
            <div className="va-stat-n">
              <Counter to={it.n} suffix={it.s} />
            </div>
            <div className="va-stat-l">{it.l}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ═════════════════════════ CTA ═════════════════════════ */
function Magnetic({ children, className, href }: { children: React.ReactNode; className: string; href: string }) {
  const x = useSpring(0, { stiffness: 200, damping: 15 })
  const y = useSpring(0, { stiffness: 200, damping: 15 })
  return (
    <motion.a
      href={href}
      className={className}
      style={{ x, y }}
      onPointerMove={(e) => {
        const r = e.currentTarget.getBoundingClientRect()
        x.set((e.clientX - r.left - r.width / 2) * 0.35)
        y.set((e.clientY - r.top - r.height / 2) * 0.35)
      }}
      onPointerLeave={() => {
        x.set(0)
        y.set(0)
      }}
    >
      {children}
    </motion.a>
  )
}

function Cta() {
  return (
    <section className="va-cta">
      <div className="va-cta-bg" style={{ backgroundImage: `url(${IMG.lawn4})` }} />
      <div className="container va-cta-inner">
        <div className="va-kicker" style={{ color: GREEN }}>Kostenlose Vorführung</div>
        <h2 className="va-cta-h">
          Erleben Sie es
          <br />
          <span className="va-grad">live.</span>
        </h2>
        <p className="va-sub" style={{ maxWidth: 560, margin: '0 auto 40px' }}>
          Wir zeigen Ihnen Navimow in Ihrem Garten oder Pudu in Ihrem Betrieb – unverbindlich, vor Ort, mit Beratung durch
          unsere Spezialisten in Gerlafingen.
        </p>
        <div className="va-cta-row" style={{ justifyContent: 'center' }}>
          <Magnetic href={PHONE_HREF} className="va-btn va-btn-green va-btn-xl">
            <Phone size={18} /> {PHONE}
          </Magnetic>
          <Magnetic href="/motorgeraetecenter" className="va-btn va-btn-ghost va-btn-xl">
            Motorgerätecenter <ArrowRight size={18} />
          </Magnetic>
        </div>
        <div className="va-cta-icons">
          <span>
            <Smartphone size={15} /> App-Einrichtung
          </span>
          <span>
            <Cpu size={15} /> Software-Updates
          </span>
          <span>
            <Building2 size={15} /> Service in Gerlafingen
          </span>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ PAGE ═════════════════════════ */
export default function RoboterPage() {
  useEffect(() => measureHeader(), [])
  return (
    <div className="va">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <Hero />
      <Marquee words={['Ausfahrbarer Mäharm', 'Allradantrieb', 'Infrarot-Wärmesensor', 'LiDAR + NRTK + Vision', 'Ohne Begrenzungsdraht', 'App-Steuerung']} color={GREEN} />
      <NavimowStory />
      <Pm1400 />
      <NewModels />
      <NavimowLineup />
      <Transition />
      <PuduStage />
      <PuduRange />
      <Marquee words={['Reinigen', 'Liefern', 'Transportieren', 'Werben', 'Mähen', 'LiDAR-SLAM']} color={CYAN} reverse />
      <Ablauf />
      <Stats />
      <Cta />
    </div>
  )
}

const CSS = `
.va{background:#050605;color:#fff;overflow-x:clip;font-family:var(--font-body)}
.va *{box-sizing:border-box}
.va h1,.va h2,.va h3,.va h4{font-family:var(--font-heading);margin:0}
.va-sticky{position:sticky;top:var(--hh,0px);height:calc(100svh - var(--hh,0px));overflow:hidden}

/* HERO */
.va-hero{position:relative;height:calc(100svh - var(--hh,0px));min-height:620px;overflow:hidden;display:flex;align-items:center;--mx:62%;--my:55%;cursor:crosshair}
.va-hero-img{position:absolute;inset:0;will-change:transform}
.va-hero-pic{position:absolute;inset:0;background-color:#050605;background-repeat:no-repeat;background-size:auto 108%;background-position:right 2% center}
@media(max-width:900px){.va-hero-pic{background-size:cover;background-position:70% center}}
.va-hero-dim{filter:brightness(.32) saturate(.6) contrast(1.1)}
.va-hero-lit{filter:saturate(1.15) contrast(1.05);-webkit-mask-image:radial-gradient(circle 380px at var(--mx) var(--my),#000 0%,rgba(0,0,0,.65) 40%,transparent 75%);mask-image:radial-gradient(circle 380px at var(--mx) var(--my),#000 0%,rgba(0,0,0,.65) 40%,transparent 75%)}
.va-hero-grain{position:absolute;inset:0;opacity:.09;pointer-events:none;background-image:url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='160' height='160'%3E%3Cfilter id='n'%3E%3CfeTurbulence baseFrequency='.9' numOctaves='2'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")}
.va-hero-vignette{position:absolute;inset:0;pointer-events:none;background:linear-gradient(90deg,rgba(5,6,5,.85) 0%,rgba(5,6,5,.3) 50%,transparent 75%),linear-gradient(0deg,#050605 0%,transparent 30%)}
.va-hero-inner{position:relative;z-index:2;width:100%;max-width:1280px;margin:0 auto;padding:0 24px;pointer-events:none}
.va-hero-inner a{pointer-events:auto}
.va-eyebrow{display:inline-flex;align-items:center;gap:10px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:600;color:rgba(255,255,255,.75);padding:8px 16px;border:1px solid rgba(255,255,255,.15);border-radius:100px;backdrop-filter:blur(10px);background:rgba(255,255,255,.04);margin-bottom:22px}
.va-dot{width:7px;height:7px;border-radius:50%;background:${GREEN};box-shadow:0 0 12px ${GREEN};animation:vaPulse 1.6s infinite}
@keyframes vaPulse{50%{opacity:.3}}
.va-h1{font-size:clamp(48px,min(8.6vw,14svh),136px);font-weight:700;line-height:.88;letter-spacing:-.05em;margin-bottom:28px!important}
.va-mask{display:inline-block;overflow:hidden;vertical-align:bottom;padding:0 .04em .08em 0;margin-right:.18em}
.va-mask>span{display:inline-block}
.va-outline{color:rgba(255,255,255,.28)}
.va-grad{background:linear-gradient(100deg,${GREEN} 0%,#e9ffe9 35%,${CYAN} 70%,${GREEN} 100%);background-size:200% auto;-webkit-background-clip:text;background-clip:text;color:transparent;animation:vaShine 6s linear infinite}
@keyframes vaShine{to{background-position:200% center}}
.va-lead{max-width:560px;font-size:clamp(16px,1.4vw,19px);line-height:1.65;color:rgba(255,255,255,.62);margin:0 0 36px}
.va-cta-row{display:flex;gap:14px;flex-wrap:wrap}
.va-btn{display:inline-flex;align-items:center;gap:10px;padding:15px 28px;border-radius:100px;font-weight:700;font-size:14px;text-decoration:none;transition:transform .3s,box-shadow .3s,background .3s;white-space:nowrap}
.va-btn-green{background:${GREEN};color:#03200c;box-shadow:0 0 0 0 ${GREEN}66}
.va-btn-green:hover{box-shadow:0 0 50px 4px ${GREEN}66}
.va-btn-ghost{border:1px solid rgba(255,255,255,.25);color:#fff;backdrop-filter:blur(10px);background:rgba(255,255,255,.05)}
.va-btn-ghost:hover{background:rgba(255,255,255,.14)}
.va-btn-xl{padding:20px 36px;font-size:16px}
.va-scroll{position:absolute;bottom:28px;left:50%;transform:translateX(-50%);display:flex;flex-direction:column;align-items:center;gap:6px;font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.5);z-index:2;animation:vaBob 2s ease-in-out infinite}
@keyframes vaBob{50%{transform:translate(-50%,8px)}}
.va-hint{position:absolute;right:28px;bottom:28px;font-size:11px;letter-spacing:.2em;text-transform:uppercase;color:rgba(255,255,255,.35);z-index:2}
@media(hover:none){.va-hint{display:none}}

/* MARQUEE */
.va-marquee{overflow:hidden;border-block:1px solid rgba(255,255,255,.08);padding:22px 0;background:#050605}
.va-marquee-track{display:flex;gap:40px;width:max-content;animation:vaMarq 40s linear infinite}
.va-marquee-track.rev{animation-direction:reverse}
.va-marquee span{font-family:var(--font-heading);font-size:clamp(22px,3vw,40px);font-weight:600;letter-spacing:-.02em;white-space:nowrap;color:rgba(255,255,255,.9)}
.va-marquee i{font-style:normal;color:var(--c);margin-left:40px}
@keyframes vaMarq{to{transform:translateX(-50%)}}

/* STORY */
.va-story{height:400vh;position:relative}
.va-story-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 70% 50%,#0f2a17 0%,#050605 65%)}
.va-stripes{position:absolute;inset:0;width:100%;height:100%;opacity:.55}
.va-stripes path{fill:none;stroke-linejoin:round}
.va-stripes-ghost{stroke:rgba(125,255,155,.06);stroke-width:46}
.va-stripes-mowed{stroke:rgba(125,255,155,.16);stroke-width:46}
.va-sats{position:absolute;inset:0;pointer-events:none}
.va-sat{position:absolute;top:6%;color:${GREEN};opacity:.8;animation:vaSat 3s ease-in-out infinite}
.va-sat-beam{position:absolute;left:8px;top:22px;width:1px;height:46vh;background:linear-gradient(${GREEN},transparent);opacity:.35}
@keyframes vaSat{50%{opacity:.25}}
.va-story-grid{position:relative;z-index:2;height:100%;display:grid;grid-template-columns:1fr 1.1fr;align-items:center;gap:40px}
.va-h2{font-size:clamp(36px,5.2vw,76px);font-weight:700;line-height:1;letter-spacing:-.04em}
.va-logo-white{filter:brightness(0) invert(1);opacity:.9;display:block;margin-bottom:22px}
.va-steps{position:relative;height:300px;margin-top:36px}
.va-step{position:absolute;inset:0}
.va-step-k{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.2em;color:${GREEN};font-weight:700}
.va-step-big{font-family:var(--font-heading);font-size:clamp(48px,6vw,88px);font-weight:700;letter-spacing:-.04em;line-height:1.05;margin:10px 0 6px;background:linear-gradient(180deg,#fff,rgba(255,255,255,.35));-webkit-background-clip:text;background-clip:text;color:transparent}
.va-step h3{font-size:22px;font-weight:600;margin-bottom:8px}
.va-step p{color:rgba(255,255,255,.6);line-height:1.6;max-width:440px;margin:0}
.va-progress{height:2px;background:rgba(255,255,255,.1);max-width:440px;border-radius:2px;overflow:hidden}
.va-progress span{display:block;height:100%;background:${GREEN};box-shadow:0 0 12px ${GREEN}}
.va-story-right{position:relative;height:100%;display:flex;align-items:center;justify-content:center}
.va-mower{position:relative;width:min(640px,100%);z-index:2;filter:drop-shadow(0 50px 60px rgba(0,0,0,.7))}
.va-mower-glow{position:absolute;width:70%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,${ORANGE} 0%,transparent 65%);filter:blur(40px)}
.va-hud{position:absolute;z-index:3;font-size:11px;letter-spacing:.08em;padding:9px 13px;border:1px solid rgba(125,255,155,.3);background:rgba(5,20,10,.6);backdrop-filter:blur(8px);border-radius:8px;color:rgba(255,255,255,.75);font-family:ui-monospace,monospace}
.va-hud b{color:${GREEN};margin-right:8px}
.va-hud-1{top:18%;right:4%}
.va-hud-2{bottom:18%;left:2%;border-color:rgba(255,106,26,.4)}
.va-hud-2 b{color:${ORANGE}}

/* LINEUP */
.va-lineup{position:relative;background:#050605}
.va-lineup-sticky{display:flex;flex-direction:column;justify-content:center;gap:40px}
.va-lineup-head{display:flex;justify-content:space-between;align-items:flex-end;gap:24px;width:100%}
.va-lineup-head .va-h2{font-size:clamp(30px,4vw,56px);max-width:760px}
.va-kicker{font-size:12px;letter-spacing:.24em;text-transform:uppercase;font-weight:700;margin-bottom:14px}
.va-track{display:flex;gap:22px;padding-left:max(24px,calc((100vw - 1280px)/2 + 24px));width:max-content;will-change:transform}
.va-card{position:relative;width:min(400px,78vw);height:min(470px,56svh);border-radius:28px;padding:26px;display:flex;flex-direction:column;text-decoration:none;color:#fff;background:linear-gradient(160deg,#151a16 0%,#0a0c0a 100%);border:1px solid rgba(255,255,255,.08);overflow:hidden;transition:border-color .4s,transform .4s}
.va-card::before{content:'';position:absolute;inset:0;background:radial-gradient(circle at 50% 45%,rgba(255,106,26,.22),transparent 60%);opacity:0;transition:opacity .5s}
.va-card:hover{border-color:rgba(255,106,26,.5);transform:translateY(-6px)}
.va-card:hover::before{opacity:1}
.va-card-num{font-family:var(--font-heading);font-size:13px;color:rgba(255,255,255,.35)}
.va-card-series{position:absolute;top:24px;right:26px;font-size:11px;letter-spacing:.16em;text-transform:uppercase;padding:6px 12px;border-radius:100px;border:1px solid rgba(255,255,255,.15);color:rgba(255,255,255,.7)}
.va-card-img{flex:1;display:flex;align-items:center;justify-content:center;position:relative;min-height:0}
.va-card-img img{max-width:100%;max-height:100%;object-fit:contain;transition:transform .6s cubic-bezier(.16,1,.3,1);filter:drop-shadow(0 30px 30px rgba(0,0,0,.6))}
.va-card:hover .va-card-img img{transform:scale(1.08) rotate(-3deg)}
.va-card-foot{display:flex;justify-content:space-between;align-items:flex-end;gap:12px;position:relative}
.va-card-foot h3{font-size:22px;font-weight:600;letter-spacing:-.02em}
.va-card-foot p{margin:4px 0 0;font-size:13px;color:rgba(255,255,255,.5)}
.va-card-area{text-align:right;line-height:1}
.va-card-area b{display:block;font-family:var(--font-heading);font-size:30px;color:${ORANGE};letter-spacing:-.03em}
.va-card-area span{font-size:12px;color:rgba(255,255,255,.5)}
.va-card-arrow{position:absolute;bottom:26px;right:26px;width:40px;height:40px;border-radius:50%;background:${ORANGE};display:flex;align-items:center;justify-content:center;opacity:0;transform:scale(.6);transition:.4s}
.va-card:hover .va-card-arrow{opacity:1;transform:scale(1)}
.va-card:hover .va-card-area{opacity:0}

/* TRANSITION */
.va-trans{padding:120px 0;overflow:hidden;background:linear-gradient(180deg,#050605,#040a12)}
.va-trans-line{font-family:var(--font-heading);font-size:clamp(60px,12vw,190px);font-weight:700;letter-spacing:-.05em;line-height:1;white-space:nowrap}
.va-trans-line .va-outline{color:rgba(255,255,255,.14)}
.va-trans-blue{color:${CYAN}}
.va-trans-blue .va-outline{color:rgba(79,216,255,.22)}

/* PUDU */
.va-pudu{position:relative;padding:60px 0 40px;background:#040a12;overflow:hidden}
.va-pudu-bg{position:absolute;inset:0;background:radial-gradient(ellipse at 50% 60%,rgba(79,216,255,.14),transparent 60%);pointer-events:none}
.va-pudu-head{text-align:center;max-width:820px;margin:0 auto;position:relative;z-index:2}
.va-pudu-head .va-logo-white{margin:0 auto 22px}
.va-sub{font-size:17px;line-height:1.7;color:rgba(255,255,255,.58);margin:22px 0 0}
.va-stage{position:relative;height:min(720px,80vh);margin-top:40px}
.va-radar{position:absolute;left:50%;top:50%;width:min(680px,92vw);aspect-ratio:1;margin-left:calc(min(680px,92vw) / -2);margin-top:calc(min(680px,92vw) / -2);border-radius:50%}
.va-radar-ring{position:absolute;border-radius:50%;border:1px solid rgba(79,216,255,.16)}
.va-radar-sweep{position:absolute;inset:0;border-radius:50%;background:conic-gradient(from 0deg,transparent 0deg,transparent 290deg,rgba(79,216,255,.05) 320deg,rgba(79,216,255,.45) 360deg);animation:vaSpin 4s linear infinite;-webkit-mask-image:radial-gradient(circle,#000 0%,#000 70%,transparent 71%);mask-image:radial-gradient(circle,#000 0%,#000 70%,transparent 71%)}
@keyframes vaSpin{to{transform:rotate(360deg)}}
.va-radar-pt{position:absolute;width:5px;height:5px;border-radius:50%;background:${CYAN};box-shadow:0 0 10px ${CYAN};animation:vaBlink 4s infinite}
@keyframes vaBlink{0%,100%{opacity:0}10%{opacity:1}60%{opacity:.15}}
.va-bella-wrap{position:absolute;inset:0;display:flex;align-items:center;justify-content:center;z-index:2;pointer-events:none}
.va-bella{height:82%;filter:drop-shadow(0 40px 60px rgba(0,0,0,.7)) drop-shadow(0 0 60px rgba(79,216,255,.25));z-index:2}
.va-tag{position:absolute;z-index:3;display:flex;gap:12px;align-items:flex-start;padding:14px 18px;border-radius:16px;background:rgba(8,20,34,.65);border:1px solid rgba(79,216,255,.25);backdrop-filter:blur(12px);color:${CYAN};max-width:250px}
.va-tag b{display:block;color:#fff;font-size:14px}
.va-tag span{font-size:12px;color:rgba(255,255,255,.55)}

.va-range{background:#040a12;padding:40px 0 120px}
.va-tabs{display:flex;gap:6px;padding:6px;border-radius:100px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);width:max-content;max-width:100%;overflow-x:auto;margin:0 auto 50px}
.va-tabs button{position:relative;padding:12px 24px;border-radius:100px;border:0;background:none;color:rgba(255,255,255,.6);font-weight:600;font-size:14px;cursor:pointer;font-family:inherit}
.va-tabs button.on{color:#021018}
.va-tab-pill{position:absolute;inset:0;border-radius:100px;background:${CYAN};box-shadow:0 0 30px rgba(79,216,255,.5)}
.va-tab-label{position:relative}
.va-range-claim{text-align:center;font-size:clamp(28px,3.5vw,48px);font-weight:600;letter-spacing:-.03em;margin-bottom:44px!important}
.va-bots{display:grid;grid-template-columns:repeat(auto-fit,minmax(210px,1fr));gap:18px}
.va-bot{display:flex;flex-direction:column;height:100%;padding:22px;border-radius:24px;background:linear-gradient(180deg,rgba(79,216,255,.06),rgba(255,255,255,.02));border:1px solid rgba(255,255,255,.07);text-decoration:none;color:#fff;transition:.4s}
.va-bot:hover{border-color:rgba(79,216,255,.5);transform:translateY(-6px);box-shadow:0 30px 60px -20px rgba(79,216,255,.3)}
.va-bot-img{height:220px;display:flex;align-items:center;justify-content:center;margin-bottom:16px}
.va-bot-img img{max-height:100%;max-width:100%;object-fit:contain;transition:transform .6s cubic-bezier(.16,1,.3,1)}
.va-bot:hover .va-bot-img img{transform:scale(1.08)}
.va-bot h4{font-size:20px;font-weight:600}
.va-bot p{font-size:13px;line-height:1.55;color:rgba(255,255,255,.55);margin:6px 0 14px;flex:1}
.va-bot-link{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:${CYAN}}

/* STATS */
.va-stats{padding:100px 0;background:#050605}
.va-stats-grid{display:grid;grid-template-columns:repeat(4,1fr);gap:1px;background:rgba(255,255,255,.08);border-radius:24px;overflow:hidden}
.va-stat{background:#050605;padding:44px 28px}
.va-stat-n{white-space:nowrap;font-family:var(--font-heading);font-size:clamp(30px,3.6vw,54px);font-weight:700;letter-spacing:-.04em;background:linear-gradient(120deg,${GREEN},${CYAN});-webkit-background-clip:text;background-clip:text;color:transparent}
.va-stat-l{color:rgba(255,255,255,.5);font-size:14px;margin-top:6px}

/* CTA */
.va-cta{position:relative;padding:160px 0;overflow:hidden;text-align:center}
.va-cta-bg{position:absolute;inset:-10%;background-size:cover;background-position:center;filter:brightness(.25) saturate(.8);animation:vaKen 24s ease-in-out infinite alternate}
@keyframes vaKen{to{transform:scale(1.15) translate(-2%,2%)}}
.va-cta::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse at center,transparent 0%,#050605 80%)}
.va-cta-inner{position:relative;z-index:2}
.va-cta-h{font-size:clamp(56px,10vw,150px);font-weight:700;letter-spacing:-.05em;line-height:.92}
.va-cta-icons{display:flex;gap:28px;justify-content:center;flex-wrap:wrap;margin-top:44px;font-size:13px;color:rgba(255,255,255,.5)}
.va-cta-icons span{display:inline-flex;align-items:center;gap:8px}

@media(max-width:900px){
  .va-story-grid{grid-template-columns:1fr;grid-template-rows:auto 1fr;padding-top:28px;gap:0}
  .va-steps{height:200px;margin-top:20px}
  .va-step-big{font-size:44px}
  .va-step p{font-size:14px}
  .va-h2{font-size:34px}
  .va-hud{display:none}
  .va-mower{width:88%}
  .va-lineup-head{flex-direction:column;align-items:flex-start}
  .va-lineup-head .va-btn{display:none}
  .va-stats-grid{grid-template-columns:1fr 1fr}
  .va-tag{max-width:170px;padding:10px 12px}
  .va-tag span{display:none}
  .va-stage{height:560px}
}

/* H5 Pro render (dunkler Hintergrund) nahtlos einblenden */
.va-mower-blend{mix-blend-mode:lighten;filter:none;width:min(720px,110%);-webkit-mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000 55%,transparent 100%);mask-image:radial-gradient(ellipse 70% 70% at 50% 50%,#000 55%,transparent 100%)}
.va-avail{display:inline-flex;margin-top:22px;font-size:12px;letter-spacing:.14em;text-transform:uppercase;font-weight:700;color:${ORANGE};padding:8px 14px;border:1px solid rgba(255,106,26,.4);border-radius:100px;background:rgba(255,106,26,.08)}

/* PM1400 */
.va-pm{position:relative;min-height:92svh;display:flex;align-items:flex-end;overflow:hidden;background:#000}
.va-pm-img{position:absolute;inset:0;display:block;will-change:transform,filter}
.va-pm-img img{width:100%;height:100%;object-fit:cover;object-position:center 40%}
.va-pm-sweep{position:absolute;top:0;bottom:0;width:22%;background:linear-gradient(90deg,transparent,rgba(255,170,90,.18),transparent);mix-blend-mode:screen;pointer-events:none}
.va-pm-fade{position:absolute;inset:0;background:linear-gradient(0deg,#050605 0%,rgba(5,6,5,.55) 35%,transparent 65%),linear-gradient(180deg,#050605 0%,transparent 18%)}
.va-pm-text{position:relative;z-index:2;padding-bottom:9vh}
.va-pm-text .va-kicker{display:inline-block;padding:7px 14px;border-radius:100px;background:rgba(0,0,0,.55);backdrop-filter:blur(8px);color:#ffb26b!important}
.va-pm-text .va-sub{color:rgba(255,255,255,.78);text-shadow:0 2px 18px rgba(0,0,0,.8)}
.va-grad-orange{background:linear-gradient(100deg,#ffb26b,${ORANGE} 60%,#ff3d00);-webkit-background-clip:text;background-clip:text;color:transparent}

/* NEU 2027 */
.va-new{background:#050605;padding:120px 0 60px}
.va-new-head{max-width:760px;margin-bottom:46px}
.va-new-head .va-h2{font-size:clamp(32px,4.4vw,60px)}
.va-new-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.va-new-card{position:relative;border-radius:26px;overflow:hidden;border:1px solid rgba(255,255,255,.08);background:#0b0d0b;display:flex;flex-direction:column;transition:border-color .4s,transform .4s}
.va-new-card:hover{border-color:rgba(125,255,155,.4);transform:translateY(-6px)}
.va-new-card.big{grid-column:span 2;grid-row:span 2}
.va-new-img{position:relative;aspect-ratio:16/10;overflow:hidden;background:#000}
.va-new-card.light .va-new-img{background:radial-gradient(circle at 50% 60%,#26302a,#0b0d0b 70%)}
.va-new-card.big{min-height:560px}
.va-new-card:nth-child(4){grid-column:span 2;flex-direction:row}
.va-new-card:nth-child(4) .va-new-img{flex:1;aspect-ratio:auto;min-height:260px}
.va-new-card:nth-child(4) .va-new-body{flex:1;justify-content:center}
.va-new-card.big .va-new-img{position:absolute;inset:0;aspect-ratio:auto}
.va-new-card.big .va-new-img img{object-position:62% 40%}
.va-new-card.big .va-new-body{position:relative;margin-top:auto;padding:120px 34px 32px;background:linear-gradient(0deg,rgba(5,6,5,.96) 0%,rgba(5,6,5,.75) 55%,transparent 100%)}
.va-new-card.big .va-new-body p{max-width:520px;font-size:15px}
.va-new-img img{width:100%;height:100%;object-fit:cover;transition:transform .8s cubic-bezier(.16,1,.3,1)}
.va-new-card.light .va-new-img img{object-fit:contain;padding:22px}
.va-new-card:hover .va-new-img img{transform:scale(1.05)}
.va-new-body{padding:22px 24px 24px;display:flex;flex-direction:column;gap:8px}
.va-new-series{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:${GREEN};font-weight:700}
.va-new-body h3{font-size:22px;font-weight:700;letter-spacing:-.02em}
.va-new-card.big .va-new-body h3{font-size:34px}
.va-new-body p{margin:0;color:rgba(255,255,255,.6);font-size:14px;line-height:1.6}
.va-new-facts{display:flex;flex-wrap:wrap;gap:6px;margin-top:4px}
.va-new-facts span{font-size:12px;padding:5px 10px;border-radius:100px;background:rgba(255,255,255,.06);border:1px solid rgba(255,255,255,.1);color:rgba(255,255,255,.85)}
.va-new-status{margin-top:6px;font-size:12px;font-weight:700;color:${ORANGE}}

/* PUDU gross */
.va-pudu-h2{font-size:clamp(44px,7vw,104px)!important}
.va-pudu-count{display:inline-flex;align-items:center;gap:12px;margin-top:26px;padding:10px 20px;border-radius:100px;border:1px solid rgba(79,216,255,.3);background:rgba(79,216,255,.08);color:rgba(255,255,255,.8);font-size:14px}
.va-pudu-count b{color:${CYAN};font-size:18px}
.va-pudu-count i{width:4px;height:4px;border-radius:50%;background:rgba(255,255,255,.4)}
.va-trio{position:absolute;inset:0;display:flex;align-items:flex-end;justify-content:center;gap:2%;z-index:2;pointer-events:none;padding-bottom:6%}
.va-trio-img{object-fit:contain;filter:drop-shadow(0 40px 50px rgba(0,0,0,.7)) drop-shadow(0 0 50px rgba(79,216,255,.18))}
.va-trio-img.mid{height:86%}
.va-trio-img.side{height:58%}
.va-btn-cyan{background:${CYAN};color:#021018;box-shadow:0 0 30px rgba(79,216,255,.35)}
.va-btn-cyan:hover{box-shadow:0 0 50px rgba(79,216,255,.6)}
.va-cats{display:grid;grid-template-columns:repeat(5,1fr);gap:12px;margin-bottom:54px}
.va-cat{position:relative;display:flex;flex-direction:column;align-items:center;gap:6px;padding:18px 12px 16px;border-radius:22px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:#fff;cursor:pointer;font-family:inherit;overflow:hidden;transition:border-color .3s}
.va-cat:hover{border-color:rgba(79,216,255,.35)}
.va-cat.on{border-color:rgba(79,216,255,.7)}
.va-cat-glow{position:absolute;inset:0;background:radial-gradient(circle at 50% 30%,rgba(79,216,255,.28),rgba(79,216,255,.05) 70%)}
.va-cat-img{position:relative;height:110px;display:flex;align-items:center}
.va-cat-img img{max-height:100%;max-width:150px;object-fit:contain;transition:transform .5s}
.va-cat:hover .va-cat-img img,.va-cat.on .va-cat-img img{transform:scale(1.08)}
.va-cat-label{position:relative;font-weight:700;font-size:15px;text-align:center;line-height:1.25}
.va-cat-sub{position:relative;font-size:12px;color:${CYAN}}
.va-range-head{text-align:center;margin-bottom:40px}
.va-range-head span{font-size:12px;letter-spacing:.2em;text-transform:uppercase;color:${CYAN};font-weight:700}
.va-range-head .va-range-claim{margin:10px 0 0!important}

/* ABLAUF */
.va-ablauf{background:#050605;padding:110px 0 40px}
.va-ablauf-grid{display:grid;grid-template-columns:repeat(3,1fr);gap:18px}
.va-ablauf-item{position:relative;padding:30px 28px;border-radius:22px;background:linear-gradient(160deg,#111611,#080a08);border:1px solid rgba(255,255,255,.08)}
.va-ablauf-step{position:absolute;top:22px;right:26px;font-family:var(--font-heading);font-size:44px;font-weight:700;color:rgba(255,255,255,.07)}
.va-ablauf-item h3{font-size:20px;font-weight:700;margin:14px 0 6px!important}
.va-ablauf-item p{margin:0;font-size:14px;line-height:1.6;color:rgba(255,255,255,.55)}
.va-ambrogio{display:flex;align-items:center;gap:22px;margin-top:18px;padding:18px 26px 18px 18px;border-radius:22px;border:1px solid rgba(255,255,255,.08);background:rgba(255,255,255,.03);color:#fff;text-decoration:none;transition:border-color .3s}
.va-ambrogio:hover{border-color:rgba(125,255,155,.4)}
.va-ambrogio img{width:110px;height:80px;object-fit:contain}
.va-ambrogio div{flex:1}
.va-ambrogio span{font-size:11px;letter-spacing:.18em;text-transform:uppercase;color:${GREEN};font-weight:700}
.va-ambrogio b{display:block;font-family:var(--font-heading);font-size:20px}
.va-ambrogio p{margin:2px 0 0;font-size:13px;color:rgba(255,255,255,.55)}

@media(max-width:1000px){
  .va-new-grid{grid-template-columns:1fr 1fr}
  .va-cats{grid-template-columns:repeat(3,1fr)}
}
@media(max-width:700px){
  .va-new-grid{grid-template-columns:1fr}
  .va-new-card.big{grid-column:auto;grid-row:auto}
  .va-new-card.big{min-height:460px}
  .va-new-card:nth-child(4){grid-column:auto;flex-direction:column}
  .va-cats{grid-template-columns:1fr 1fr}
  .va-cat-img{height:80px}
  .va-ablauf-grid{grid-template-columns:1fr}
  .va-pm{min-height:80svh}
  .va-trio-img.side{height:44%}
  .va-trio-img.mid{height:70%}
  .va-ambrogio img{width:70px}
}
`
