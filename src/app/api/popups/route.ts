import { NextResponse } from 'next/server'
import { readClient, imageUrl } from '@/lib/sanity'
import { normalizeDisplayType } from '@/lib/popup-shared'

// Öffentlich (keine Auth): liefert aktive Pop-ups; der Client entscheidet über
// Ziel/Timing/Häufigkeit und – weil diese Antwort gecacht wird – auch über den
// Start des Zeitfensters (startAt), damit geplante Pop-ups pünktlich erscheinen. Ohne aktives Pop-up ist die Antwort leer.
export const revalidate = 86400 // Admin-Speichern aktualisiert sofort

interface PopupDoc {
  _id: string
  _rev: string
  displayType?: string
  pdfUrl?: string
  startAt?: string
  endAt?: string
  heading?: string
  body?: string
  image?: { asset: { _ref: string } }
  ctaLabel?: string
  ctaUrl?: string
  target?: string
  delaySeconds?: number
  autoCloseSeconds?: number
  reappearDays?: number
}

export async function GET() {
  try {
    const docs = await readClient.fetch<PopupDoc[]>(
      `*[_type == "popup" && isActive == true] | order(order asc, _createdAt desc) {
        _id, _rev, displayType, pdfUrl, startAt, endAt, heading, body, image, ctaLabel, ctaUrl, target, delaySeconds, autoCloseSeconds, reappearDays
      }`
    )
    const now = Date.now()
    const result = docs
      // Bereits abgelaufene nicht ausliefern; das Ende prüft der Client zusätzlich.
      .filter((p) => !p.endAt || new Date(p.endAt).getTime() > now)
      .map((p) => ({
      id: p._id,
      rev: p._rev,
      displayType: normalizeDisplayType(p.displayType),
      pdfUrl: p.pdfUrl ?? null,
      startAt: p.startAt ?? null,
      endAt: p.endAt ?? null,
      heading: p.heading ?? '',
      body: p.body ?? '',
      imageUrl: p.image ? imageUrl(p.image) : null,
      ctaLabel: p.ctaLabel ?? '',
      ctaUrl: p.ctaUrl ?? '',
      target: p.target ?? 'all',
      delaySeconds: typeof p.delaySeconds === 'number' ? p.delaySeconds : 3,
      autoCloseSeconds: typeof p.autoCloseSeconds === 'number' ? p.autoCloseSeconds : 0,
      reappearDays: typeof p.reappearDays === 'number' ? p.reappearDays : 30,
    }))
    return NextResponse.json(result)
  } catch {
    return NextResponse.json([])
  }
}
