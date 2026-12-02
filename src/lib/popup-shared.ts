/** Gemeinsame Pop-up-Helfer für Admin-API, Admin-UI und öffentliche Anzeige. */

export const POPUP_DISPLAY_TYPES = ['standard', 'image', 'pdf'] as const
export type PopupDisplayType = (typeof POPUP_DISPLAY_TYPES)[number]

export function normalizeDisplayType(v: unknown): PopupDisplayType {
  return POPUP_DISPLAY_TYPES.includes(v as PopupDisplayType) ? (v as PopupDisplayType) : 'standard'
}

/** Prüft einen Zeitstempel; leer/ungültig → undefined, sonst ISO (UTC). */
export function normalizeIso(v: unknown): string | undefined {
  if (typeof v !== 'string' || !v.trim()) return undefined
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? undefined : d.toISOString()
}

export type ScheduleState = 'running' | 'scheduled' | 'expired'

/** Zeitfenster-Status relativ zu `now` (ohne Start/Ende = läuft). */
export function scheduleState(startAt?: string | null, endAt?: string | null, now = Date.now()): ScheduleState {
  if (startAt && new Date(startAt).getTime() > now) return 'scheduled'
  if (endAt && new Date(endAt).getTime() <= now) return 'expired'
  return 'running'
}

/** ISO → Wert für <input type="datetime-local"> in der lokalen Zeitzone des Browsers. */
export function isoToLocalInput(iso?: string | null): string {
  if (!iso) return ''
  const d = new Date(iso)
  if (Number.isNaN(d.getTime())) return ''
  const pad = (n: number) => String(n).padStart(2, '0')
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}T${pad(d.getHours())}:${pad(d.getMinutes())}`
}

/** Wert aus <input type="datetime-local"> (lokale Zeit) → ISO; leer → ''. */
export function localInputToIso(v: string): string {
  if (!v) return ''
  const d = new Date(v)
  return Number.isNaN(d.getTime()) ? '' : d.toISOString()
}

/** Kurzformat für Admin-Listen, Schweizer Zeit. */
export function formatSwissDateTime(iso?: string | null): string {
  if (!iso) return ''
  return new Date(iso).toLocaleString('de-CH', {
    timeZone: 'Europe/Zurich', day: '2-digit', month: '2-digit', year: 'numeric', hour: '2-digit', minute: '2-digit',
  })
}
