'use client'

import { useEffect, useRef, useState } from 'react'

/**
 * Rendert alle Seiten eines PDFs als scharfe Canvas-Bilder in voller
 * Containerbreite (pdf.js). Funktioniert im Gegensatz zu <iframe> auch auf
 * iOS/Android identisch und ohne Browser-PDF-Leiste.
 */
export default function PdfPages({ url, onError }: { url: string; onError?: () => void }) {
  const wrapRef = useRef<HTMLDivElement>(null)
  const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading')

  useEffect(() => {
    const wrap = wrapRef.current
    if (!wrap) return
    let cancelled = false
    let destroy: (() => void) | undefined

    ;(async () => {
      try {
        const pdfjs = await import('pdfjs-dist')
        pdfjs.GlobalWorkerOptions.workerSrc = new URL('pdfjs-dist/build/pdf.worker.min.mjs', import.meta.url).toString()
        const task = pdfjs.getDocument({ url })
        destroy = () => { void task.destroy() }
        const doc = await task.promise
        if (cancelled) return

        const width = wrap.clientWidth || 600
        const dpr = Math.min(window.devicePixelRatio || 1, 2.5)
        wrap.replaceChildren()

        for (let i = 1; i <= doc.numPages; i++) {
          const page = await doc.getPage(i)
          if (cancelled) return
          const base = page.getViewport({ scale: 1 })
          const viewport = page.getViewport({ scale: (width / base.width) * dpr })
          const canvas = document.createElement('canvas')
          canvas.width = Math.floor(viewport.width)
          canvas.height = Math.floor(viewport.height)
          canvas.setAttribute('aria-label', `Seite ${i} von ${doc.numPages}`)
          Object.assign(canvas.style, {
            display: 'block', width: '100%', height: 'auto', background: '#fff',
            borderRadius: '4px', boxShadow: '0 2px 10px rgba(0,0,0,0.12)',
          })
          wrap.appendChild(canvas)
          await page.render({ canvas, viewport }).promise
          if (i === 1 && !cancelled) setStatus('ready')
        }
      } catch {
        if (!cancelled) {
          setStatus('error')
          onError?.()
        }
      }
    })()

    return () => {
      cancelled = true
      destroy?.()
    }
  }, [url, onError])

  return (
    <div style={{ position: 'relative', minHeight: status === 'loading' ? 240 : undefined }}>
      {status === 'loading' && (
        <div style={{ position: 'absolute', inset: 0, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
          <div className="em-pdf-spinner" />
        </div>
      )}
      <div ref={wrapRef} style={{ display: 'flex', flexDirection: 'column', gap: 12 }} />
      <style>{`
        .em-pdf-spinner { width: 34px; height: 34px; border-radius: 50%; border: 3px solid #d7dbe4; border-top-color: #1B2D5B; animation: emPdfSpin 0.8s linear infinite }
        @keyframes emPdfSpin { to { transform: rotate(360deg) } }
      `}</style>
    </div>
  )
}
