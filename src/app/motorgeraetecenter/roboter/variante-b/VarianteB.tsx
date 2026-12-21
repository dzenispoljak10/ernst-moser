'use client'
/* eslint-disable @next/next/no-img-element */

import { useEffect, useMemo, useRef, useState } from 'react'
import Link from 'next/link'
import { motion, AnimatePresence, useInView, useMotionValue, useSpring, useTransform } from 'framer-motion'
import { ArrowRight, Phone, RotateCcw, Satellite, Eye, Mountain, Wrench, Truck, MapPinned, Radar } from 'lucide-react'
import { MOWERS, PUDU_GROUPS, IMG, PHONE, PHONE_HREF, measureHeader } from '../_shared/data'

const LIME = '#b6ff3b'
const ORANGE = '#ff6a1a'
const BLUE = '#38bdff'
const EASE = [0.16, 1, 0.3, 1] as [number, number, number, number]

/* ═════════════════════════ Hilfen ═════════════════════════ */
function useTicker(ms = 120) {
  const [t, setT] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setT((x) => x + 1), ms)
    return () => clearInterval(id)
  }, [ms])
  return t
}

const GLYPHS = 'ABCDEFGHIJKLMNOPQRSTUVWXYZ0123456789#%&'
function Scramble({ text, className }: { text: string; className?: string }) {
  const ref = useRef<HTMLSpanElement>(null)
  const inView = useInView(ref, { once: true, margin: '-15% 0px' })
  const [out, setOut] = useState(text.replace(/[^\s]/g, ' '))
  useEffect(() => {
    if (!inView) return
    let f = 0
    const total = text.length * 2.2 + 10
    const id = setInterval(() => {
      f++
      setOut(
        text
          .split('')
          .map((c, i) => (c === ' ' ? ' ' : f > i * 2.2 + 8 ? c : f > i * 2.2 ? GLYPHS[Math.floor(Math.random() * GLYPHS.length)] : ' '))
          .join(''),
      )
      if (f > total) clearInterval(id)
    }, 30)
    return () => clearInterval(id)
  }, [inView, text])
  return (
    <span ref={ref} className={className}>
      {out}
    </span>
  )
}

function Corners({ color }: { color: string }) {
  return (
    <>
      {['tl', 'tr', 'bl', 'br'].map((c) => (
        <span key={c} className={`vb-corner vb-${c}`} style={{ borderColor: color }} />
      ))}
    </>
  )
}

/* ═════════════════════════ HERO – Split-Screen ═════════════════════════ */
function SplitHero() {
  const [hover, setHover] = useState<null | 'l' | 'r'>(null)
  const t = useTicker(140)
  const lat = (47.170231 + Math.sin(t / 9) * 0.000004).toFixed(6)
  const lon = (7.570312 + Math.cos(t / 7) * 0.000004).toFixed(6)
  const pts = (291_000 + ((t * 7919) % 9000)).toLocaleString('de-CH')

  const panel = (side: 'l' | 'r') => ({
    onPointerEnter: () => setHover(side),
    onPointerLeave: () => setHover(null),
    animate: { flexGrow: hover === null ? 1 : hover === side ? 1.45 : 0.75 },
    transition: { duration: 0.9, ease: EASE },
  })

  return (
    <section className="vb-hero">
      <motion.div className="vb-panel vb-panel-l" {...panel('l')}>
        <motion.div className="vb-panel-img" style={{ backgroundImage: `url(${IMG.lawn3})` }} animate={{ scale: hover === 'l' ? 1.08 : 1 }} transition={{ duration: 1.4, ease: EASE }} />
        <div className="vb-panel-shade vb-shade-l" />
        <div className="vb-scan" />
        <Corners color={LIME} />
        <div className="vb-telemetry">
          <span>
            <i style={{ background: LIME }} /> RTK FIX
          </span>
          <span>LAT {lat}</span>
          <span>LON {lon}</span>
          <span>GENAUIGKEIT ±2 CM</span>
        </div>
        <div className="vb-panel-content">
          <img src={IMG.navimowLogo} alt="Segway Navimow" className="vb-logo" />
          <h2 className="vb-big">
            Draus
            <br />
            sen.
          </h2>
          <p>Mähroboter mit Satelliten-Navigation. Ohne Draht. Ohne Aufwand.</p>
          <a href="#navimow" className="vb-btn" style={{ ['--c' as string]: LIME }}>
            Navimow erleben <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>

      <div className="vb-divider">
        <div className="vb-badge">
          <svg viewBox="0 0 100 100">
            <defs>
              <path id="vbc" d="M50,50 m-38,0 a38,38 0 1,1 76,0 a38,38 0 1,1 -76,0" />
            </defs>
            <text>
              <textPath href="#vbc">ERNST MOSER · AUTONOME SYSTEME · ERNST MOSER · </textPath>
            </text>
          </svg>
          <b>&amp;</b>
        </div>
      </div>

      <motion.div className="vb-panel vb-panel-r" {...panel('r')}>
        <motion.div className="vb-panel-img" style={{ backgroundImage: `url(${IMG.puduHero})` }} animate={{ scale: hover === 'r' ? 1.08 : 1 }} transition={{ duration: 1.4, ease: EASE }} />
        <div className="vb-panel-shade vb-shade-r" />
        <div className="vb-scan vb-scan-b" />
        <Corners color={BLUE} />
        <div className="vb-telemetry vb-tel-r">
          <span>
            <i style={{ background: BLUE }} /> LIDAR AKTIV
          </span>
          <span>PUNKTE/S {pts}</span>
          <span>HINDERNISSE 0</span>
          <span>STATUS: SERVIERT</span>
        </div>
        <div className="vb-panel-content">
          <img src={IMG.puduLogo} alt="Pudu Robotics" className="vb-logo" />
          <h2 className="vb-big">
            Drin
            <br />
            nen.
          </h2>
          <p>Serviceroboter, die servieren, reinigen und transportieren. Vollautonom.</p>
          <a href="#pudu" className="vb-btn" style={{ ['--c' as string]: BLUE }}>
            Pudu erleben <ArrowRight size={16} />
          </a>
        </div>
      </motion.div>

      <div className="vb-hero-title">
        <motion.div initial={{ opacity: 0, y: -20 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 1, delay: 0.3 }}>
          <span>Robotik bei Ernst Moser</span>
          <b>Wählen Sie Ihre Welt.</b>
        </motion.div>
      </div>
    </section>
  )
}

/* ═════════════════════════ NAVIMOW – Live-Simulator ═════════════════════════ */
type Pt = { x: number; y: number; mow: boolean }
const W = 900
const H = 520
const OBST = [
  { x: 640, y: 170, r: 52, label: 'Baum' },
  { x: 300, y: 350, r: 28, label: 'Igel erkannt' },
  { x: 520, y: 390, r: 36, label: 'Gartenmöbel' },
]
const HOUSE = { x: 70, y: 50, w: 170, h: 120 }

function inGarden(x: number, y: number) {
  // organische Grundstücksform: Ellipse + Rechteck-Mix
  const nx = (x - W / 2) / (W / 2 - 30)
  const ny = (y - H / 2) / (H / 2 - 30)
  const blob = Math.pow(Math.abs(nx), 3.2) + Math.pow(Math.abs(ny), 3.2) < 1
  const inHouse = x > HOUSE.x - 14 && x < HOUSE.x + HOUSE.w + 14 && y > HOUSE.y - 14 && y < HOUSE.y + HOUSE.h + 14
  return blob && !inHouse
}
function blocked(x: number, y: number) {
  return OBST.some((o) => Math.hypot(x - o.x, y - o.y) < o.r + 14)
}

function buildPath(step = 18): Pt[] {
  const pts: Pt[] = []
  let row = 0
  for (let y = 40; y < H - 30; y += step, row++) {
    const segs: [number, number][] = []
    let start: number | null = null
    for (let x = 20; x <= W - 20; x += 4) {
      const ok = inGarden(x, y) && !blocked(x, y)
      if (ok && start === null) start = x
      if ((!ok || x + 4 > W - 20) && start !== null) {
        segs.push([start, x - 4])
        start = null
      }
    }
    const ordered = row % 2 === 0 ? segs : segs.map(([a, b]) => [b, a] as [number, number]).reverse()
    ordered.forEach(([a, b]) => {
      pts.push({ x: a, y, mow: false })
      pts.push({ x: b, y, mow: true })
    })
  }
  return pts
}

function RtkSimulator() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const inView = useInView(wrap, { margin: '-10% 0px' })
  const [run, setRun] = useState(0)
  const [stat, setStat] = useState({ pct: 0, x: 0, y: 0, obst: '' })
  const path = useMemo(() => buildPath(), [])

  useEffect(() => {
    const cv = canvas.current
    if (!cv || !inView) return
    const ctx = cv.getContext('2d')!
    const dpr = Math.min(2, window.devicePixelRatio || 1)
    cv.width = W * dpr
    cv.height = H * dpr
    ctx.scale(dpr, dpr)

    // Rasen-Hintergrund vorrendern
    const bg = document.createElement('canvas')
    bg.width = W
    bg.height = H
    const b = bg.getContext('2d')!
    const img = b.createImageData(W, H)
    for (let y = 0; y < H; y++)
      for (let x = 0; x < W; x++) {
        const i = (y * W + x) * 4
        if (inGarden(x, y)) {
          const n = Math.random() * 18
          img.data[i] = 20 + n * 0.3
          img.data[i + 1] = 58 + n
          img.data[i + 2] = 28
          img.data[i + 3] = 255
        }
      }
    b.putImageData(img, 0, 0)

    const mowed = document.createElement('canvas')
    mowed.width = W
    mowed.height = H
    const m = mowed.getContext('2d')!
    m.lineCap = 'butt'

    let seg = 0
    let k = 0
    let raf = 0
    let mx = path[0].x
    let my = path[0].y
    let ang = 0
    let last = performance.now()
    let statT = 0
    const total = path.reduce((s, p, i) => (p.mow && i > 0 ? s + Math.abs(p.x - path[i - 1].x) : s), 0)
    let done = 0
    const speed = 420 // px/s

    const draw = (now: number) => {
      const dt = Math.min(0.05, (now - last) / 1000)
      last = now
      // Bewegung
      if (seg < path.length - 1) {
        const a = path[seg]
        const c = path[seg + 1]
        const len = Math.hypot(c.x - a.x, c.y - a.y) || 1
        k += (speed * dt) / len
        const nx = a.x + (c.x - a.x) * Math.min(1, k)
        const ny = a.y + (c.y - a.y) * Math.min(1, k)
        if (c.mow) {
          m.strokeStyle = Math.round(a.y / 18) % 2 ? 'rgba(175,245,120,.30)' : 'rgba(120,200,90,.16)'
          m.lineWidth = 18
          m.beginPath()
          m.moveTo(mx, my)
          m.lineTo(nx, ny)
          m.stroke()
          done += Math.abs(nx - mx)
        }
        const tgt = Math.atan2(ny - my, nx - mx)
        if (Math.hypot(nx - mx, ny - my) > 0.01) ang = tgt
        mx = nx
        my = ny
        if (k >= 1) {
          seg++
          k = 0
        }
      } else {
        // fertig: nach Pause neu starten
        statT += dt
        if (statT > 3) {
          setRun((r) => r + 1)
          return
        }
      }

      ctx.clearRect(0, 0, W, H)
      ctx.drawImage(bg, 0, 0)
      ctx.globalCompositeOperation = 'source-atop'
      ctx.drawImage(mowed, 0, 0)
      ctx.globalCompositeOperation = 'source-over'

      // Haus
      ctx.fillStyle = '#1b2230'
      ctx.strokeStyle = 'rgba(255,255,255,.18)'
      ctx.lineWidth = 1
      ctx.fillRect(HOUSE.x, HOUSE.y, HOUSE.w, HOUSE.h)
      ctx.strokeRect(HOUSE.x, HOUSE.y, HOUSE.w, HOUSE.h)
      ctx.fillStyle = 'rgba(255,255,255,.45)'
      ctx.font = '600 12px ui-monospace,monospace'
      ctx.fillText('HAUS', HOUSE.x + 64, HOUSE.y + 64)
      // Ladestation
      ctx.fillStyle = ORANGE
      ctx.fillRect(HOUSE.x + HOUSE.w + 18, HOUSE.y + HOUSE.h - 10, 14, 10)

      // Hindernisse + VisionFence
      let near = ''
      OBST.forEach((o) => {
        const d = Math.hypot(mx - o.x, my - o.y)
        const hit = d < o.r + 70
        if (hit) near = o.label
        ctx.beginPath()
        ctx.arc(o.x, o.y, o.r, 0, Math.PI * 2)
        ctx.fillStyle = o.label === 'Baum' ? '#0f3a18' : o.label === 'Igel erkannt' ? '#5a4128' : '#2a2f3a'
        ctx.fill()
        ctx.setLineDash([4, 5])
        ctx.strokeStyle = hit ? ORANGE : 'rgba(255,255,255,.25)'
        ctx.lineWidth = hit ? 2 : 1
        ctx.beginPath()
        ctx.arc(o.x, o.y, o.r + 12, 0, Math.PI * 2)
        ctx.stroke()
        ctx.setLineDash([])
        if (hit) {
          ctx.fillStyle = ORANGE
          ctx.font = '700 11px ui-monospace,monospace'
          ctx.fillText(o.label.toUpperCase(), o.x - o.r, o.y - o.r - 18)
        }
      })

      // Satelliten-Linien
      const sats = [
        [120, -10],
        [W / 2, -10],
        [W - 120, -10],
      ]
      sats.forEach(([sx, sy], i) => {
        const g = ctx.createLinearGradient(sx, sy, mx, my)
        g.addColorStop(0, 'rgba(182,255,59,.15)')
        g.addColorStop(1, 'rgba(182,255,59,.9)')
        ctx.strokeStyle = g
        ctx.lineWidth = 1
        ctx.setLineDash([2, 6])
        ctx.lineDashOffset = -now / 30 - i * 3
        ctx.beginPath()
        ctx.moveTo(sx, sy)
        ctx.lineTo(mx, my)
        ctx.stroke()
      })
      ctx.setLineDash([])

      // Kamera-Kegel
      ctx.save()
      ctx.translate(mx, my)
      ctx.rotate(ang)
      const cone = ctx.createRadialGradient(0, 0, 0, 0, 0, 80)
      cone.addColorStop(0, near ? 'rgba(255,106,26,.5)' : 'rgba(182,255,59,.35)')
      cone.addColorStop(1, 'rgba(0,0,0,0)')
      ctx.fillStyle = cone
      ctx.beginPath()
      ctx.moveTo(0, 0)
      ctx.arc(0, 0, 80, -0.5, 0.5)
      ctx.closePath()
      ctx.fill()
      // Mäher
      ctx.shadowColor = ORANGE
      ctx.shadowBlur = 18
      ctx.fillStyle = '#1d1f24'
      ctx.beginPath()
      ctx.roundRect(-13, -10, 26, 20, 6)
      ctx.fill()
      ctx.shadowBlur = 0
      ctx.fillStyle = ORANGE
      ctx.fillRect(-13, -10, 6, 20)
      ctx.fillRect(7, -10, 6, 20)
      ctx.fillStyle = '#e8e8e8'
      ctx.beginPath()
      ctx.arc(0, 0, 4, 0, Math.PI * 2)
      ctx.fill()
      ctx.restore()

      // Puls
      const pr = 14 + ((now / 20) % 30)
      ctx.strokeStyle = `rgba(182,255,59,${1 - (pr - 14) / 30})`
      ctx.beginPath()
      ctx.arc(mx, my, pr, 0, Math.PI * 2)
      ctx.stroke()

      statT += dt
      if (statT > 0.12 && seg < path.length - 1) {
        statT = 0
        setStat({ pct: Math.min(100, Math.round((done / total) * 100)), x: Math.round(mx), y: Math.round(my), obst: near })
      }
      raf = requestAnimationFrame(draw)
    }
    raf = requestAnimationFrame(draw)
    return () => cancelAnimationFrame(raf)
  }, [inView, run, path])

  return (
    <section id="navimow" className="vb-sim-sec">
      <div className="container">
        <div className="vb-sec-head">
          <div className="vb-kicker" style={{ color: LIME }}>
            <Satellite size={14} /> Live-Simulation · Segway Navimow
          </div>
          <h2 className="vb-h2">
            <Scramble text="SO MÄHT DIE ZUKUNFT." />
          </h2>
          <p className="vb-lead">
            Navimow berechnet seine Bahnen per RTK-Satellit, zieht perfekt gerade Streifen und erkennt Hindernisse mit der
            VisionFence-KI-Kamera. Ganz ohne Begrenzungsdraht.
          </p>
        </div>

        <div ref={wrap} className="vb-sim">
          <div className="vb-sim-canvas">
            <canvas ref={canvas} style={{ width: '100%', height: 'auto', aspectRatio: `${W}/${H}`, display: 'block' }} />
            <Corners color={LIME} />
          </div>
          <div className="vb-sim-side">
            <div className="vb-readout">
              <span>Gemäht</span>
              <b style={{ color: LIME }}>{stat.pct}%</b>
              <div className="vb-bar">
                <i style={{ width: `${stat.pct}%` }} />
              </div>
            </div>
            <div className="vb-readout">
              <span>Position (RTK)</span>
              <b className="mono">
                X {String(stat.x).padStart(3, '0')} · Y {String(stat.y).padStart(3, '0')}
              </b>
              <small>Genauigkeit ±2 cm</small>
            </div>
            <div className={`vb-readout ${stat.obst ? 'alert' : ''}`}>
              <span>VisionFence</span>
              <b>{stat.obst ? stat.obst : 'Freie Fahrt'}</b>
              <small>{stat.obst ? 'Weicht automatisch aus' : 'KI-Kamera überwacht'}</small>
            </div>
            <button className="vb-restart" onClick={() => setRun((r) => r + 1)}>
              <RotateCcw size={14} /> Neu starten
            </button>
          </div>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ NAVIMOW – Modell-Finder ═════════════════════════ */
const AREA_STEPS = [300, 500, 800, 1000, 1500, 2000, 3000, 5000, 8000, 10000, 12000, 16000, 20000, 24000]
function ModelFinder() {
  const [i, setI] = useState(4)
  const [slope, setSlope] = useState(false)
  const area = AREA_STEPS[i]
  const pick = useMemo(() => {
    const list = MOWERS.filter((m) => m.area && (!slope || m.awd)).sort((a, b) => a.area! - b.area!)
    return list.find((m) => m.area! >= area) ?? list[list.length - 1]
  }, [area, slope])

  return (
    <section className="vb-finder">
      <div className="vb-finder-glow" />
      <div className="container vb-finder-grid">
        <div>
          <div className="vb-kicker" style={{ color: ORANGE }}>
            <MapPinned size={14} /> Modell-Finder
          </div>
          <h2 className="vb-h2" style={{ fontSize: 'clamp(34px,4.4vw,64px)' }}>
            Wie gross ist
            <br />
            Ihr Rasen?
          </h2>
          <div className="vb-area">
            <b>{area.toLocaleString('de-CH')}</b>
            <span>m²</span>
          </div>
          <input type="range" min={0} max={AREA_STEPS.length - 1} value={i} onChange={(e) => setI(+e.target.value)} className="vb-range" style={{ ['--p' as string]: `${(i / (AREA_STEPS.length - 1)) * 100}%` }} />
          <div className="vb-range-l">
            <span>300 m²</span>
            <span>2.4 ha</span>
          </div>
          <button className={`vb-toggle ${slope ? 'on' : ''}`} onClick={() => setSlope((s) => !s)}>
            <span className="vb-toggle-k">
              <i />
            </span>
            <Mountain size={16} /> Hanglage / steiles Gelände
          </button>
        </div>

        <div className="vb-pick">
          <AnimatePresence mode="wait">
            <motion.div key={pick.slug} className="vb-pick-inner" initial={{ opacity: 0, x: 60, rotate: 4 }} animate={{ opacity: 1, x: 0, rotate: 0 }} exit={{ opacity: 0, x: -60, rotate: -4 }} transition={{ duration: 0.55, ease: EASE }}>
              <div className="vb-pick-label">Unsere Empfehlung</div>
              <img src={pick.img} alt={pick.name} />
              <div className="vb-pick-row">
                <div>
                  <h3>Navimow {pick.name}</h3>
                  <p>
                    {pick.series} · bis {pick.area!.toLocaleString('de-CH')} m² {pick.awd ? '· Allrad' : ''}
                  </p>
                </div>
                <Link href={pick.href} className="vb-btn" style={{ ['--c' as string]: ORANGE }}>
                  Details <ArrowRight size={16} />
                </Link>
              </div>
            </motion.div>
          </AnimatePresence>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ PUDU – LiDAR-Raumscan ═════════════════════════ */
function LidarScan() {
  const canvas = useRef<HTMLCanvasElement>(null)
  const wrap = useRef<HTMLDivElement>(null)
  const inView = useInView(wrap)
  useEffect(() => {
    const cv = canvas.current
    if (!cv || !inView) return
    const ctx = cv.getContext('2d')!
    let raf = 0
    const resize = () => {
      const r = cv.getBoundingClientRect()
      const dpr = Math.min(2, window.devicePixelRatio || 1)
      cv.width = r.width * dpr
      cv.height = r.height * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
    }
    resize()
    window.addEventListener('resize', resize)
    // Raum-Geometrie (normiert -1..1): Wände + Tische
    const pts: { x: number; y: number; a: number; life: number }[] = []
    const walls: [number, number, number, number][] = [
      [-1, -0.8, 1, -0.8],
      [1, -0.8, 1, 0.8],
      [1, 0.8, -1, 0.8],
      [-1, 0.8, -1, -0.8],
      [-0.4, -0.8, -0.4, -0.35],
      [0.35, 0.8, 0.35, 0.4],
    ]
    const tables = [
      [-0.65, 0.35, 0.12],
      [0.65, -0.35, 0.14],
      [0.65, 0.35, 0.1],
      [-0.1, 0.25, 0.1],
      [0.15, -0.4, 0.12],
    ]
    const samples: { x: number; y: number; a: number }[] = []
    walls.forEach(([x1, y1, x2, y2]) => {
      for (let t = 0; t <= 1; t += 0.006) samples.push({ x: x1 + (x2 - x1) * t, y: y1 + (y2 - y1) * t, a: 0 })
    })
    tables.forEach(([cx, cy, r]) => {
      for (let t = 0; t < Math.PI * 2; t += 0.06) samples.push({ x: cx + Math.cos(t) * r, y: cy + Math.sin(t) * r, a: 0 })
    })
    samples.forEach((s) => (s.a = (Math.atan2(s.y, s.x) + Math.PI * 2) % (Math.PI * 2)))

    let beam = 0
    let last = performance.now()
    const loop = (now: number) => {
      const dt = (now - last) / 1000
      last = now
      const prev = beam
      beam = (beam + dt * 2.2) % (Math.PI * 2)
      const r = cv.getBoundingClientRect()
      const w = r.width
      const h = r.height
      const s = Math.min(w / 2.2, h / 1.9)
      const cx = w / 2
      const cy = h / 2
      samples.forEach((p) => {
        const crossed = prev < beam ? p.a >= prev && p.a < beam : p.a >= prev || p.a < beam
        if (crossed) pts.push({ x: p.x + (Math.random() - 0.5) * 0.01, y: p.y + (Math.random() - 0.5) * 0.01, a: p.a, life: 1 })
      })
      ctx.clearRect(0, 0, w, h)
      // Gitter
      ctx.strokeStyle = 'rgba(56,189,255,.06)'
      ctx.lineWidth = 1
      for (let gx = cx % 40; gx < w; gx += 40) {
        ctx.beginPath()
        ctx.moveTo(gx, 0)
        ctx.lineTo(gx, h)
        ctx.stroke()
      }
      for (let gy = cy % 40; gy < h; gy += 40) {
        ctx.beginPath()
        ctx.moveTo(0, gy)
        ctx.lineTo(w, gy)
        ctx.stroke()
      }
      // Sweep
      const grad = ctx.createConicGradient ? ctx.createConicGradient(beam - 0.9, cx, cy) : null
      if (grad) {
        grad.addColorStop(0, 'rgba(56,189,255,0)')
        grad.addColorStop(0.14, 'rgba(56,189,255,.22)')
        grad.addColorStop(0.1433, 'rgba(56,189,255,0)')
        grad.addColorStop(1, 'rgba(56,189,255,0)')
        ctx.fillStyle = grad
        ctx.fillRect(0, 0, w, h)
      }
      ctx.strokeStyle = 'rgba(120,220,255,.8)'
      ctx.beginPath()
      ctx.moveTo(cx, cy)
      ctx.lineTo(cx + Math.cos(beam) * w, cy + Math.sin(beam) * w)
      ctx.stroke()
      // Punkte
      for (let i = pts.length - 1; i >= 0; i--) {
        const p = pts[i]
        p.life -= dt * 0.22
        if (p.life <= 0) {
          pts.splice(i, 1)
          continue
        }
        ctx.fillStyle = `rgba(${p.life > 0.92 ? '255,255,255' : '56,189,255'},${p.life})`
        ctx.fillRect(cx + p.x * s - 1, cy + p.y * s - 1, 2.2, 2.2)
      }
      // Roboter-Mitte
      ctx.fillStyle = '#fff'
      ctx.shadowColor = BLUE
      ctx.shadowBlur = 20
      ctx.beginPath()
      ctx.arc(cx, cy, 5, 0, Math.PI * 2)
      ctx.fill()
      ctx.shadowBlur = 0
      raf = requestAnimationFrame(loop)
    }
    raf = requestAnimationFrame(loop)
    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
    }
  }, [inView])

  return (
    <section id="pudu" className="vb-lidar" ref={wrap}>
      <canvas ref={canvas} className="vb-lidar-canvas" />
      <div className="vb-lidar-fade" />
      <div className="container vb-lidar-grid">
        <div>
          <div className="vb-kicker" style={{ color: BLUE }}>
            <Radar size={14} /> LiDAR-SLAM · Pudu Robotics
          </div>
          <h2 className="vb-h2">
            <Scramble text="SIEHT ALLES." />
            <br />
            <Scramble text="FÄHRT ALLEIN." className="vb-blue" />
          </h2>
          <p className="vb-lead">
            Pudu-Roboter scannen ihre Umgebung tausendfach pro Sekunde, erstellen eine Karte und finden selbstständig ihren Weg –
            zwischen Tischen, Gästen, durch Türen und sogar mit dem Lift.
          </p>
          <div className="vb-chips">
            <span>
              <Eye size={14} /> 3D-Hinderniserkennung
            </span>
            <span>
              <Radar size={14} /> LiDAR + Kamera
            </span>
            <span>
              <Truck size={14} /> Bis 600 kg Nutzlast
            </span>
          </div>
        </div>
        <motion.img src={IMG.bella} alt="Pudu BellaBot" className="vb-lidar-bot" initial={{ opacity: 0, y: 80 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 1.2, ease: EASE }} />
      </div>
    </section>
  )
}

/* ═════════════════════════ PUDU – 3D-Tilt-Karten ═════════════════════════ */
function TiltCard({ children, href }: { children: React.ReactNode; href: string }) {
  const rx = useMotionValue(0)
  const ry = useMotionValue(0)
  const gx = useMotionValue(50)
  const gy = useMotionValue(50)
  const srx = useSpring(rx, { stiffness: 200, damping: 18 })
  const sry = useSpring(ry, { stiffness: 200, damping: 18 })
  const glare = useTransform([gx, gy], ([x, y]) => `radial-gradient(circle at ${x}% ${y}%, rgba(255,255,255,.18), transparent 55%)`)
  return (
    <motion.div
      className="vb-tilt"
      style={{ rotateX: srx, rotateY: sry, transformPerspective: 900 }}
      onPointerMove={(e) => {
        if (e.pointerType !== 'mouse') return
        const r = e.currentTarget.getBoundingClientRect()
        const px = (e.clientX - r.left) / r.width
        const py = (e.clientY - r.top) / r.height
        ry.set((px - 0.5) * 18)
        rx.set(-(py - 0.5) * 18)
        gx.set(px * 100)
        gy.set(py * 100)
      }}
      onPointerLeave={() => {
        rx.set(0)
        ry.set(0)
      }}
    >
      <Link href={href} className="vb-tilt-in">
        {children}
        <motion.span className="vb-glare" style={{ background: glare }} />
      </Link>
    </motion.div>
  )
}

function PuduFleet() {
  const [g, setG] = useState(0)
  const group = PUDU_GROUPS[g]
  return (
    <section className="vb-fleet">
      <div className="container">
        <div className="vb-fleet-head">
          <h2 className="vb-h2" style={{ fontSize: 'clamp(32px,4vw,58px)' }}>
            Die Pudu-Flotte.
          </h2>
          <div className="vb-seg">
            {PUDU_GROUPS.map((x, i) => (
              <button key={x.key} onClick={() => setG(i)} className={i === g ? 'on' : ''}>
                {i === g && <motion.i layoutId="vb-seg" transition={{ type: 'spring', stiffness: 400, damping: 32 }} />}
                <span>
                  {x.label} <small>{x.bots.length}</small>
                </span>
              </button>
            ))}
          </div>
        </div>
        <AnimatePresence mode="wait">
          <motion.div key={group.key} className="vb-fleet-grid" initial="h" animate="s" exit="h" variants={{ s: { transition: { staggerChildren: 0.06 } } }}>
            {group.bots.map((b, i) => (
              <motion.div key={b.slug} variants={{ h: { opacity: 0, y: 40, scale: 0.96 }, s: { opacity: 1, y: 0, scale: 1 } }} transition={{ duration: 0.5, ease: EASE }}>
                <TiltCard href={b.href}>
                  <span className="vb-tilt-n">{String(i + 1).padStart(2, '0')}</span>
                  <div className="vb-tilt-img">
                    <img src={b.img} alt={b.name} loading="lazy" />
                  </div>
                  <h3>{b.name}</h3>
                  <p>{b.desc}</p>
                  <span className="vb-tilt-go">
                    Zum Roboter <ArrowRight size={14} />
                  </span>
                </TiltCard>
              </motion.div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}

/* ═════════════════════════ SERVICE-BENTO ═════════════════════════ */
function Bento() {
  const items = [
    { icon: MapPinned, t: 'Demo vor Ort', d: 'Wir zeigen den Roboter live – in Ihrem Garten oder Ihrem Betrieb.', big: true },
    { icon: Satellite, t: 'Einrichtung', d: 'RTK-Antenne, Karte, Zonen, App: schlüsselfertig.' },
    { icon: Wrench, t: 'Service', d: 'Wartung, Updates und Reparatur in Gerlafingen.' },
    { icon: Truck, t: 'Lieferung', d: 'Wir liefern und nehmen in Betrieb – schweizweit.' },
    { icon: Eye, t: 'Schulung', d: 'Wir zeigen Ihrem Team alles – von der App bis zur Pflege.' },
  ]
  return (
    <section className="vb-bento-sec">
      <div className="container">
        <div className="vb-kicker" style={{ color: LIME, justifyContent: 'center' }}>
          Warum Ernst Moser
        </div>
        <h2 className="vb-h2" style={{ textAlign: 'center', fontSize: 'clamp(30px,4vw,56px)', marginBottom: 48 }}>
          Roboter kaufen ist einfach.
          <br />
          <span style={{ color: 'rgba(255,255,255,.4)' }}>Wir machen es perfekt.</span>
        </h2>
        <div className="vb-bento">
          {items.map((it, i) => {
            const Icon = it.icon
            return (
              <motion.div key={it.t} className={`vb-bento-item ${it.big ? 'big' : ''}`} initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true }} transition={{ duration: 0.7, delay: i * 0.08, ease: EASE }}>
                <div className="vb-bento-in">
                  <Icon size={it.big ? 34 : 24} color={i % 2 ? BLUE : LIME} />
                  <h3>{it.t}</h3>
                  <p>{it.d}</p>
                </div>
              </motion.div>
            )
          })}
        </div>
      </div>
    </section>
  )
}

function Cta() {
  return (
    <section className="vb-cta">
      <div className="vb-cta-split">
        <div style={{ backgroundImage: `url(${IMG.lawn1})` }} />
        <div style={{ backgroundImage: `url(${IMG.puduHero})` }} />
      </div>
      <div className="container vb-cta-in">
        <h2 className="vb-cta-h">
          <Scramble text="BEREIT FÜR" />
          <br />
          <Scramble text="AUTONOM?" className="vb-grad" />
        </h2>
        <p className="vb-lead" style={{ margin: '0 auto 40px', textAlign: 'center' }}>
          Kostenlose Beratung und Vorführung – für Navimow wie für Pudu.
        </p>
        <div style={{ display: 'flex', gap: 14, justifyContent: 'center', flexWrap: 'wrap' }}>
          <a href={PHONE_HREF} className="vb-btn vb-btn-solid" style={{ ['--c' as string]: LIME }}>
            <Phone size={17} /> {PHONE}
          </a>
          <Link href="/motorgeraetecenter/segway" className="vb-btn" style={{ ['--c' as string]: LIME }}>
            Navimow-Sortiment
          </Link>
          <Link href="/motorgeraetecenter/pudu-robotics" className="vb-btn" style={{ ['--c' as string]: BLUE }}>
            Pudu-Sortiment
          </Link>
        </div>
      </div>
    </section>
  )
}

/* ═════════════════════════ PAGE ═════════════════════════ */
export default function VarianteB() {
  useEffect(() => measureHeader(), [])
  return (
    <div className="vb">
      <style dangerouslySetInnerHTML={{ __html: CSS }} />
      <SplitHero />
      <RtkSimulator />
      <ModelFinder />
      <LidarScan />
      <PuduFleet />
      <Bento />
      <Cta />
    </div>
  )
}

const CSS = `
.vb{background:#07080a;color:#fff;overflow-x:clip;font-family:var(--font-body)}
.vb *{box-sizing:border-box}
.vb h1,.vb h2,.vb h3{font-family:var(--font-heading);margin:0}
.mono{font-family:ui-monospace,monospace}

/* HERO */
.vb-hero{position:relative;display:flex;height:calc(100svh - var(--hh,0px));min-height:640px;overflow:hidden;background:#000}
.vb-panel{position:relative;flex:1 1 0;overflow:hidden;min-width:0;cursor:pointer}
.vb-panel-img{position:absolute;inset:0;background-size:cover;background-position:center}
.vb-panel-shade{position:absolute;inset:0}
.vb-shade-l{background:linear-gradient(180deg,rgba(0,0,0,.55) 0%,rgba(0,0,0,.1) 40%,rgba(4,14,4,.92) 100%),linear-gradient(90deg,rgba(0,0,0,.4),transparent)}
.vb-shade-r{background:linear-gradient(180deg,rgba(0,0,0,.6) 0%,rgba(4,14,40,.45) 40%,rgba(3,8,22,.96) 100%),linear-gradient(270deg,rgba(0,0,0,.3),transparent)}
.vb-panel-r .vb-panel-img{filter:saturate(1.1) brightness(.85);background-position:center 40%}
.vb-scan{position:absolute;inset:0;background:repeating-linear-gradient(0deg,rgba(182,255,59,.05) 0 1px,transparent 1px 4px);pointer-events:none}
.vb-scan::after{content:'';position:absolute;left:0;right:0;height:120px;background:linear-gradient(180deg,transparent,rgba(182,255,59,.16),transparent);animation:vbScan 5s linear infinite}
.vb-scan-b{background:repeating-linear-gradient(0deg,rgba(56,189,255,.05) 0 1px,transparent 1px 4px)}
.vb-scan-b::after{background:linear-gradient(180deg,transparent,rgba(56,189,255,.18),transparent);animation-delay:-2.5s}
@keyframes vbScan{from{top:-120px}to{top:100%}}
.vb-corner{position:absolute;width:26px;height:26px;border:2px solid;z-index:3;pointer-events:none}
.vb-tl{top:18px;left:18px;border-right:0!important;border-bottom:0!important}
.vb-tr{top:18px;right:18px;border-left:0!important;border-bottom:0!important}
.vb-bl{bottom:18px;left:18px;border-right:0!important;border-top:0!important}
.vb-br{bottom:18px;right:18px;border-left:0!important;border-top:0!important}
.vb-telemetry{position:absolute;top:110px;left:42px;z-index:3;display:flex;flex-direction:column;gap:6px;font-family:ui-monospace,monospace;font-size:11px;letter-spacing:.1em;color:rgba(255,255,255,.7)}
.vb-tel-r{left:auto;right:42px;text-align:right;align-items:flex-end}
.vb-telemetry i{display:inline-block;width:7px;height:7px;border-radius:50%;margin-right:6px;animation:vbBlink 1s infinite}
@keyframes vbBlink{50%{opacity:.2}}
.vb-panel-content{position:absolute;left:42px;right:42px;bottom:52px;z-index:3}
.vb-logo{height:30px;filter:brightness(0) invert(1);margin-bottom:18px;display:block}
.vb-big{font-size:clamp(56px,min(8vw,13svh),150px);font-weight:700;line-height:.84;letter-spacing:-.06em;text-transform:uppercase;margin-bottom:22px!important}
.vb-panel-l .vb-big{color:${LIME};text-shadow:0 0 60px rgba(182,255,59,.35)}
.vb-panel-r .vb-big{color:${BLUE};text-shadow:0 0 60px rgba(56,189,255,.35)}
.vb-panel-content p{max-width:360px;font-size:15px;line-height:1.6;color:rgba(255,255,255,.75);margin:0 0 24px}
.vb-divider{position:relative;width:2px;background:linear-gradient(180deg,${LIME},#fff 50%,${BLUE});z-index:5;box-shadow:0 0 24px rgba(255,255,255,.5)}
.vb-badge{position:absolute;left:50%;top:50%;width:120px;height:120px;transform:translate(-50%,-50%);border-radius:50%;background:#07080a;border:1px solid rgba(255,255,255,.2);display:flex;align-items:center;justify-content:center}
.vb-badge svg{position:absolute;inset:0;animation:vbRot 14s linear infinite}
.vb-badge text{fill:rgba(255,255,255,.75);font-size:8.6px;letter-spacing:2.1px;font-weight:700;font-family:var(--font-heading)}
.vb-badge b{font-family:var(--font-heading);font-size:38px;background:linear-gradient(180deg,${LIME},${BLUE});-webkit-background-clip:text;background-clip:text;color:transparent}
@keyframes vbRot{to{transform:rotate(360deg)}}
.vb-hero-title{position:absolute;top:26px;left:50%;transform:translateX(-50%);z-index:6;text-align:center;pointer-events:none;display:flex;flex-direction:column;gap:4px}
.vb-hero-title>div{display:flex;flex-direction:column;gap:4px;padding:10px 22px;border-radius:14px;background:rgba(0,0,0,.45);backdrop-filter:blur(10px);border:1px solid rgba(255,255,255,.12)}
.vb-hero-title span{font-size:11px;letter-spacing:.3em;text-transform:uppercase;color:rgba(255,255,255,.6)}
.vb-hero-title b{font-family:var(--font-heading);font-size:clamp(18px,2vw,26px);font-weight:600;letter-spacing:-.02em}

.vb-btn{--c:${LIME};display:inline-flex;align-items:center;gap:10px;padding:14px 24px;border-radius:12px;border:1px solid var(--c);color:var(--c);font-weight:700;font-size:14px;text-decoration:none;background:color-mix(in srgb,var(--c) 8%,transparent);backdrop-filter:blur(8px);transition:.3s;cursor:pointer;white-space:nowrap}
.vb-btn:hover{background:var(--c);color:#050505;box-shadow:0 0 40px color-mix(in srgb,var(--c) 60%,transparent)}
.vb-btn-solid{background:var(--c);color:#050505;padding:18px 30px;font-size:16px}

/* Section-Basics */
.vb-kicker{display:flex;align-items:center;gap:8px;font-size:12px;letter-spacing:.22em;text-transform:uppercase;font-weight:700;margin-bottom:18px;font-family:ui-monospace,monospace}
.vb-h2{font-size:clamp(40px,6vw,92px);font-weight:700;line-height:.95;letter-spacing:-.045em}
.vb-lead{font-size:17px;line-height:1.7;color:rgba(255,255,255,.58);max-width:600px;margin:22px 0 0}
.vb-blue{color:${BLUE}}
.vb-grad{background:linear-gradient(90deg,${LIME},${BLUE});-webkit-background-clip:text;background-clip:text;color:transparent}

/* SIM */
.vb-sim-sec{padding:120px 0 80px;background:radial-gradient(ellipse at 30% 0%,rgba(182,255,59,.08),transparent 50%),#07080a}
.vb-sec-head{max-width:820px;margin-bottom:50px}
.vb-sim{display:grid;grid-template-columns:1fr 280px;gap:20px}
.vb-sim-canvas{position:relative;border-radius:20px;overflow:hidden;background:#0a0d0b;border:1px solid rgba(182,255,59,.15);box-shadow:0 40px 120px -40px rgba(182,255,59,.25)}
.vb-sim-side{display:flex;flex-direction:column;gap:12px}
.vb-readout{padding:20px;border-radius:16px;background:rgba(255,255,255,.03);border:1px solid rgba(255,255,255,.08);transition:.3s}
.vb-readout span{display:block;font-size:11px;letter-spacing:.16em;text-transform:uppercase;color:rgba(255,255,255,.45);margin-bottom:8px;font-family:ui-monospace,monospace}
.vb-readout b{font-family:var(--font-heading);font-size:28px;font-weight:700;letter-spacing:-.02em;display:block}
.vb-readout b.mono{font-family:ui-monospace,monospace;font-size:17px}
.vb-readout small{font-size:12px;color:rgba(255,255,255,.45)}
.vb-readout.alert{border-color:${ORANGE};background:rgba(255,106,26,.1)}
.vb-readout.alert b{color:${ORANGE}}
.vb-bar{height:4px;border-radius:4px;background:rgba(255,255,255,.08);margin-top:12px;overflow:hidden}
.vb-bar i{display:block;height:100%;background:${LIME};box-shadow:0 0 10px ${LIME};transition:width .2s}
.vb-restart{display:inline-flex;align-items:center;justify-content:center;gap:8px;padding:12px;border-radius:12px;background:none;border:1px dashed rgba(255,255,255,.2);color:rgba(255,255,255,.6);font-family:inherit;font-size:13px;cursor:pointer}
.vb-restart:hover{color:#fff;border-color:#fff}

/* FINDER */
.vb-finder{position:relative;padding:100px 0;overflow:hidden;background:#0b0907}
.vb-finder-glow{position:absolute;right:-10%;top:10%;width:60%;aspect-ratio:1;border-radius:50%;background:radial-gradient(circle,rgba(255,106,26,.22),transparent 60%);filter:blur(30px)}
.vb-finder-grid{position:relative;display:grid;grid-template-columns:1fr 1.15fr;gap:60px;align-items:center}
.vb-area{display:flex;align-items:baseline;gap:10px;margin:34px 0 18px}
.vb-area b{font-family:var(--font-heading);font-size:clamp(64px,8vw,120px);font-weight:700;letter-spacing:-.05em;line-height:1;color:${ORANGE};font-variant-numeric:tabular-nums}
.vb-area span{font-size:24px;color:rgba(255,255,255,.5)}
.vb-range{-webkit-appearance:none;appearance:none;width:100%;height:8px;border-radius:8px;background:linear-gradient(90deg,${ORANGE} var(--p),rgba(255,255,255,.1) var(--p));outline:none;cursor:pointer}
.vb-range::-webkit-slider-thumb{-webkit-appearance:none;width:30px;height:30px;border-radius:50%;background:#fff;border:6px solid ${ORANGE};box-shadow:0 0 24px ${ORANGE}}
.vb-range::-moz-range-thumb{width:20px;height:20px;border-radius:50%;background:#fff;border:6px solid ${ORANGE};box-shadow:0 0 24px ${ORANGE}}
.vb-range-l{display:flex;justify-content:space-between;font-size:12px;color:rgba(255,255,255,.4);margin-top:10px;font-family:ui-monospace,monospace}
.vb-toggle{display:inline-flex;align-items:center;gap:10px;margin-top:30px;padding:12px 18px 12px 12px;border-radius:100px;border:1px solid rgba(255,255,255,.15);background:rgba(255,255,255,.03);color:rgba(255,255,255,.75);font-family:inherit;font-size:14px;cursor:pointer;transition:.3s}
.vb-toggle-k{width:40px;height:22px;border-radius:22px;background:rgba(255,255,255,.15);position:relative;transition:.3s}
.vb-toggle-k i{position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:.3s}
.vb-toggle.on{border-color:${ORANGE};color:#fff}
.vb-toggle.on .vb-toggle-k{background:${ORANGE}}
.vb-toggle.on .vb-toggle-k i{left:21px}
.vb-pick{position:relative;min-height:480px}
.vb-pick-inner{border-radius:28px;padding:30px;background:linear-gradient(160deg,rgba(255,255,255,.06),rgba(255,255,255,.01));border:1px solid rgba(255,255,255,.1);backdrop-filter:blur(10px)}
.vb-pick-label{display:inline-block;font-size:11px;letter-spacing:.2em;text-transform:uppercase;padding:6px 12px;border-radius:100px;background:${ORANGE};color:#160700;font-weight:800}
.vb-pick img{display:block;width:100%;height:300px;object-fit:contain;margin:10px 0;filter:drop-shadow(0 40px 40px rgba(0,0,0,.6))}
.vb-pick-row{display:flex;justify-content:space-between;align-items:flex-end;gap:16px;flex-wrap:wrap}
.vb-pick-row h3{font-size:28px;font-weight:700;letter-spacing:-.03em}
.vb-pick-row p{margin:4px 0 0;color:rgba(255,255,255,.55);font-size:14px}

/* LIDAR */
.vb-lidar{position:relative;min-height:100svh;display:flex;align-items:center;overflow:hidden;background:#030812;padding:100px 0}
.vb-lidar-canvas{position:absolute;inset:0;width:100%;height:100%}
.vb-lidar-fade{position:absolute;inset:0;background:linear-gradient(90deg,rgba(3,8,18,.95) 0%,rgba(3,8,18,.6) 45%,rgba(3,8,18,.1) 100%),linear-gradient(0deg,#030812,transparent 25%,transparent 75%,#030812)}
.vb-lidar-grid{position:relative;z-index:2;display:grid;grid-template-columns:1.1fr .9fr;align-items:center;gap:40px}
.vb-lidar-bot{width:100%;max-height:640px;object-fit:contain;filter:drop-shadow(0 0 80px rgba(56,189,255,.35)) drop-shadow(0 40px 40px rgba(0,0,0,.6))}
.vb-chips{display:flex;flex-wrap:wrap;gap:10px;margin-top:30px}
.vb-chips span{display:inline-flex;align-items:center;gap:8px;padding:9px 14px;border-radius:100px;border:1px solid rgba(56,189,255,.3);background:rgba(56,189,255,.08);font-size:13px;color:#cfeeff}

/* FLEET */
.vb-fleet{padding:110px 0;background:#030812}
.vb-fleet-head{display:flex;justify-content:space-between;align-items:center;gap:24px;flex-wrap:wrap;margin-bottom:44px}
.vb-seg{display:flex;gap:4px;padding:5px;border-radius:14px;background:rgba(255,255,255,.05);border:1px solid rgba(255,255,255,.08);overflow-x:auto;max-width:100%}
.vb-seg button{position:relative;padding:11px 18px;border:0;background:none;color:rgba(255,255,255,.6);font-weight:600;font-size:14px;cursor:pointer;border-radius:10px;font-family:inherit;white-space:nowrap}
.vb-seg button.on{color:#03111c}
.vb-seg i{position:absolute;inset:0;border-radius:10px;background:${BLUE};box-shadow:0 0 30px rgba(56,189,255,.5)}
.vb-seg span{position:relative}
.vb-seg small{opacity:.6;margin-left:4px}
.vb-fleet-grid{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:20px}
.vb-tilt{transform-style:preserve-3d;height:100%}
.vb-tilt-in{position:relative;display:flex;flex-direction:column;height:100%;padding:24px;border-radius:24px;text-decoration:none;color:#fff;background:linear-gradient(170deg,#0d1a2b,#060c16);border:1px solid rgba(56,189,255,.14);overflow:hidden;transition:border-color .3s,box-shadow .3s}
.vb-tilt-in:hover{border-color:rgba(56,189,255,.6);box-shadow:0 30px 80px -30px rgba(56,189,255,.5)}
.vb-glare{position:absolute;inset:0;pointer-events:none}
.vb-tilt-n{font-family:ui-monospace,monospace;font-size:12px;color:rgba(56,189,255,.7)}
.vb-tilt-img{height:240px;display:flex;align-items:center;justify-content:center;margin:8px 0 16px;transform:translateZ(50px)}
.vb-tilt-img img{max-height:100%;max-width:100%;object-fit:contain;filter:drop-shadow(0 24px 24px rgba(0,0,0,.6))}
.vb-tilt-in h3{font-size:22px;font-weight:700;letter-spacing:-.02em;transform:translateZ(30px)}
.vb-tilt-in p{font-size:13px;line-height:1.55;color:rgba(255,255,255,.55);margin:6px 0 16px;flex:1}
.vb-tilt-go{display:inline-flex;align-items:center;gap:6px;font-size:13px;font-weight:700;color:${BLUE}}

/* BENTO */
.vb-bento-sec{padding:110px 0;background:#07080a}
.vb-bento{display:grid;grid-template-columns:repeat(3,1fr);grid-template-rows:auto auto;gap:16px}
.vb-bento-item{position:relative;border-radius:24px;padding:1px;overflow:hidden;background:rgba(255,255,255,.08)}
.vb-bento-item::before{content:'';position:absolute;inset:-50%;background:conic-gradient(from 0deg,transparent 0 70%,${LIME} 80%,${BLUE} 90%,transparent 100%);animation:vbRot 6s linear infinite;opacity:.8}
.vb-bento-item:nth-child(2n)::before{animation-duration:8s;animation-direction:reverse}
.vb-bento-item.big{grid-row:span 2}
.vb-bento-in{position:relative;height:100%;border-radius:23px;background:#0b0d10;padding:34px;display:flex;flex-direction:column;justify-content:flex-end;min-height:200px}
.vb-bento-item.big .vb-bento-in{background:linear-gradient(160deg,rgba(182,255,59,.08),transparent 60%),#0b0d10}
.vb-bento-in h3{font-size:24px;font-weight:700;margin-top:18px!important;letter-spacing:-.02em}
.vb-bento-item.big .vb-bento-in h3{font-size:40px}
.vb-bento-in p{color:rgba(255,255,255,.55);font-size:14px;line-height:1.6;margin:8px 0 0}

/* CTA */
.vb-cta{position:relative;padding:170px 0;overflow:hidden;text-align:center}
.vb-cta-split{position:absolute;inset:0;display:grid;grid-template-columns:1fr 1fr}
.vb-cta-split div{background-size:cover;background-position:center;filter:brightness(.22) saturate(.7)}
.vb-cta::after{content:'';position:absolute;inset:0;background:radial-gradient(ellipse,transparent 0%,#07080a 75%)}
.vb-cta-in{position:relative;z-index:2}
.vb-cta-h{font-size:clamp(52px,9vw,140px);font-weight:700;letter-spacing:-.05em;line-height:.92;margin-bottom:26px!important;font-family:var(--font-heading)}

@media(max-width:900px){
  .vb-hero{flex-direction:column;height:auto;min-height:0}
  .vb-panel{min-height:72svh;flex:none!important}
  .vb-divider{width:100%;height:2px}
  .vb-hero-title{display:none}
  .vb-telemetry{top:40px;left:28px}
  .vb-tel-r{right:28px}
  .vb-panel-content{left:28px;right:28px;bottom:40px}
  .vb-big{font-size:84px}
  .vb-sim{grid-template-columns:1fr}
  .vb-sim-side{display:grid;grid-template-columns:1fr 1fr}
  .vb-sim-side .vb-restart{grid-column:span 2}
  .vb-finder-grid,.vb-lidar-grid{grid-template-columns:1fr}
  .vb-lidar-bot{max-height:420px}
  .vb-bento{grid-template-columns:1fr}
  .vb-bento-item.big{grid-row:auto}
  .vb-pick{min-height:0}
  .vb-pick img{height:220px}
}
`
