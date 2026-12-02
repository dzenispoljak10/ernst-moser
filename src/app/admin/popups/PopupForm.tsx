'use client'

import { useState, useSyncExternalStore } from 'react'
import { useRouter } from 'next/navigation'
import { Save, Upload, X, FileText, ImageIcon, LayoutTemplate, CalendarClock } from 'lucide-react'
import { uploadImage, uploadPdf } from '@/lib/admin/api-client'
import { isoToLocalInput, localInputToIso, type PopupDisplayType } from '@/lib/popup-shared'

export interface PopupFormData {
  title: string
  displayType: PopupDisplayType
  pdfUrl: string
  /** ISO-Zeitstempel (UTC) oder '' */
  startAt: string
  endAt: string
  heading: string
  body: string
  ctaLabel: string
  ctaUrl: string
  target: string
  delaySeconds: string
  autoCloseSeconds: string
  reappearDays: string
  isActive: boolean
  order: string
  imageUrl: string
  imageAssetId: string
}

interface Props {
  defaultValues?: Partial<PopupFormData>
  popupId?: string
}

const TARGETS = [
  { value: 'all', label: 'Ganze Website' },
  { value: 'home', label: 'Nur Startseite' },
  { value: 'nutzfahrzeugcenter', label: 'Nutzfahrzeugcenter' },
  { value: 'kommunalcenter', label: 'Kommunalcenter' },
  { value: 'motorgeraetecenter', label: 'Motorgerätecenter' },
]

const DISPLAY_TYPES: { value: PopupDisplayType; label: string; hint: string; Icon: typeof FileText }[] = [
  { value: 'standard', label: 'Standard', hint: 'Überschrift, Text, Bild & Button', Icon: LayoutTemplate },
  { value: 'image', label: 'Nur Bild', hint: 'z. B. Flyer oder Plakat', Icon: ImageIcon },
  { value: 'pdf', label: 'Nur PDF', hint: 'PDF wird seitenweise angezeigt', Icon: FileText },
]

// true erst im Browser → Datumsfelder (lokale Zeitzone) nicht serverseitig rendern
const subscribeNoop = () => () => {}

const inputCls = 'w-full px-3 py-2.5 border border-gray-200 rounded-xl text-sm text-gray-900 focus:outline-none transition-all'

function focusStyle(e: React.FocusEvent<HTMLElement>) {
  e.currentTarget.style.borderColor = '#1B2D5B'
  e.currentTarget.style.boxShadow = '0 0 0 2px rgba(27,45,91,0.15)'
}
function blurStyle(e: React.FocusEvent<HTMLElement>) {
  e.currentTarget.style.borderColor = '#e5e7eb'
  e.currentTarget.style.boxShadow = 'none'
}

export default function PopupForm({ defaultValues, popupId }: Props) {
  const router = useRouter()
  const isEdit = !!popupId

  const [form, setForm] = useState<PopupFormData>({
    title: defaultValues?.title ?? '',
    displayType: defaultValues?.displayType ?? 'standard',
    pdfUrl: defaultValues?.pdfUrl ?? '',
    startAt: defaultValues?.startAt ?? '',
    endAt: defaultValues?.endAt ?? '',
    heading: defaultValues?.heading ?? '',
    body: defaultValues?.body ?? '',
    ctaLabel: defaultValues?.ctaLabel ?? '',
    ctaUrl: defaultValues?.ctaUrl ?? '',
    target: defaultValues?.target ?? 'all',
    delaySeconds: defaultValues?.delaySeconds ?? '3',
    autoCloseSeconds: defaultValues?.autoCloseSeconds ?? '0',
    reappearDays: defaultValues?.reappearDays ?? '30',
    isActive: defaultValues?.isActive ?? false,
    order: defaultValues?.order ?? '0',
    imageUrl: defaultValues?.imageUrl ?? '',
    imageAssetId: defaultValues?.imageAssetId ?? '',
  })

  const [uploading, setUploading] = useState(false)
  const [pdfUploading, setPdfUploading] = useState(false)
  const [pdfName, setPdfName] = useState('')
  const [removeImage, setRemoveImage] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')
  const mounted = useSyncExternalStore(subscribeNoop, () => true, () => false)

  function set<K extends keyof PopupFormData>(field: K, value: PopupFormData[K]) {
    setForm((prev) => ({ ...prev, [field]: value }))
  }

  async function handleImageUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    setUploading(true)
    try {
      const { url, assetId } = await uploadImage(file)
      set('imageUrl', url)
      set('imageAssetId', assetId)
      setRemoveImage(false)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Bild-Upload fehlgeschlagen.')
    } finally {
      setUploading(false)
    }
  }

  async function handlePdfUpload(e: React.ChangeEvent<HTMLInputElement>) {
    const file = e.target.files?.[0]
    e.target.value = ''
    if (!file) return
    setError('')
    setPdfUploading(true)
    try {
      const url = await uploadPdf(file)
      set('pdfUrl', url)
      setPdfName(file.name)
    } catch (err) {
      setError(err instanceof Error ? err.message : 'PDF-Upload fehlgeschlagen.')
    } finally {
      setPdfUploading(false)
    }
  }

  function setDate(field: 'startAt' | 'endAt', localValue: string) {
    const iso = localInputToIso(localValue)
    setForm((prev) => ({
      ...prev,
      [field]: iso,
      // Wer erstmals einen Zeitraum festlegt, will das Pop-up darin auch zeigen
      isActive: iso && !prev.startAt && !prev.endAt ? true : prev.isActive,
    }))
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault()
    setError('')
    if (form.displayType === 'pdf' && !form.pdfUrl) { setError('Bitte ein PDF hochladen.'); return }
    if (form.displayType === 'image' && !form.imageUrl) { setError('Bitte ein Bild hochladen.'); return }
    if (form.startAt && form.endAt && form.endAt <= form.startAt) { setError('Das Ende muss nach dem Start liegen.'); return }
    setSaving(true)
    try {
      const method = isEdit ? 'PUT' : 'POST'
      const url = isEdit ? `/api/admin/popups/${popupId}` : '/api/admin/popups'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          title: form.title,
          displayType: form.displayType,
          pdfUrl: form.displayType === 'pdf' ? form.pdfUrl : '',
          startAt: form.startAt,
          endAt: form.endAt,
          removeImage: removeImage || form.displayType === 'pdf',
          heading: form.displayType === 'standard' ? form.heading : '',
          body: form.displayType === 'standard' ? form.body : '',
          ctaLabel: form.displayType === 'standard' ? form.ctaLabel : '',
          ctaUrl: form.displayType === 'pdf' ? '' : form.ctaUrl,
          target: form.target,
          delaySeconds: Number(form.delaySeconds) || 0,
          autoCloseSeconds: Number(form.autoCloseSeconds) || 0,
          reappearDays: Number(form.reappearDays) || 0,
          isActive: form.isActive,
          order: Number(form.order) || 0,
          imageAssetId: form.displayType === 'pdf' ? undefined : form.imageAssetId || undefined,
        }),
      })
      if (!res.ok) {
        const data = await res.json().catch(() => ({}))
        throw new Error(data.error || 'Speichern fehlgeschlagen.')
      }
      router.push('/admin/popups')
      router.refresh()
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Speichern fehlgeschlagen.')
    } finally {
      setSaving(false)
    }
  }

  const imageOnly = form.displayType === 'image'

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      {error && (
        <div className="flex items-center gap-2 p-3 bg-red-50 border border-red-200 rounded-xl text-red-700 text-sm">
          <X size={14} />
          {error}
        </div>
      )}

      {/* Name + Art */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-5">Art des Pop-ups</h3>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Interner Name * <span className="text-gray-400 font-normal">(nicht öffentlich)</span></label>
            <input className={inputCls} value={form.title} required onChange={(e) => set('title', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {DISPLAY_TYPES.map(({ value, label, hint, Icon }) => {
              const selected = form.displayType === value
              return (
                <button
                  key={value}
                  type="button"
                  onClick={() => set('displayType', value)}
                  className={`text-left p-3.5 rounded-xl border transition-all ${selected ? 'border-[#1B2D5B] bg-[#1B2D5B]/5 ring-2 ring-[#1B2D5B]/15' : 'border-gray-200 hover:border-gray-300'}`}
                >
                  <Icon size={18} className={selected ? 'text-[#1B2D5B]' : 'text-gray-400'} />
                  <div className="mt-2 text-sm font-semibold text-gray-800">{label}</div>
                  <div className="text-[11.5px] text-gray-500 leading-snug">{hint}</div>
                </button>
              )
            })}
          </div>
        </div>
      </div>

      {/* PDF */}
      {form.displayType === 'pdf' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">PDF *</h3>
          <p className="text-[12.5px] text-gray-500 mb-4">
            Das PDF ist das einzige Element im Pop-up – Seite für Seite in voller Breite, auf dem Handy scrollbar.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
              <Upload size={14} />
              {pdfUploading ? 'Uploading…' : form.pdfUrl ? 'Anderes PDF hochladen' : 'PDF hochladen'}
              <input type="file" accept="application/pdf,.pdf" className="hidden" onChange={handlePdfUpload} disabled={pdfUploading} />
            </label>
            {form.pdfUrl && (
              <>
                <a href={form.pdfUrl} target="_blank" rel="noopener noreferrer" className="inline-flex items-center gap-1.5 text-sm text-[#1B2D5B] hover:underline">
                  <FileText size={14} /> {pdfName || 'Aktuelles PDF ansehen'}
                </a>
                <button type="button" onClick={() => { set('pdfUrl', ''); setPdfName('') }} className="text-xs text-gray-400 hover:text-red-500">
                  Entfernen
                </button>
              </>
            )}
          </div>
          <p className="text-[11.5px] text-gray-400 mt-3">Max. 3.5 MB. Hoch- und Querformat werden automatisch passend skaliert.</p>
        </div>
      )}

      {/* Text (nur Standard) */}
      {form.displayType === 'standard' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-5">Inhalt</h3>
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Überschrift</label>
              <input className={inputCls} value={form.heading} onChange={(e) => set('heading', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Text</label>
              <textarea className={inputCls} rows={4} value={form.body} onChange={(e) => set('body', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
            </div>
          </div>
        </div>
      )}

      {/* Bild (Standard optional, „Nur Bild“ Pflicht) */}
      {form.displayType !== 'pdf' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">{imageOnly ? 'Bild *' : 'Bild (optional)'}</h3>
          {imageOnly && (
            <p className="text-[12.5px] text-gray-500 mb-4">Das Bild ist das einzige Element im Pop-up und wird vollständig (ohne Zuschnitt) gezeigt.</p>
          )}
          <div className={`flex items-center gap-4 ${imageOnly ? '' : 'mt-3'}`}>
            {form.imageUrl ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={form.imageUrl} alt="Vorschau" className={`rounded-lg border border-gray-100 bg-gray-50 ${imageOnly ? 'w-28 h-28 object-contain' : 'w-28 h-16 object-cover'}`} />
            ) : (
              <div className={`rounded-lg border border-dashed border-gray-200 bg-gray-50 ${imageOnly ? 'w-28 h-28' : 'w-28 h-16'}`} />
            )}
            <div>
              <label className="cursor-pointer inline-flex items-center gap-2 px-3 py-2 border border-gray-200 rounded-xl text-sm text-gray-700 hover:bg-gray-50 transition-colors">
                <Upload size={14} />
                {uploading ? 'Uploading…' : 'Bild hochladen'}
                <input type="file" accept="image/*" className="hidden" onChange={handleImageUpload} disabled={uploading} />
              </label>
              {form.imageUrl && (
                <button type="button" onClick={() => { set('imageUrl', ''); set('imageAssetId', ''); setRemoveImage(true) }} className="ml-2 text-xs text-gray-400 hover:text-red-500">
                  Entfernen
                </button>
              )}
            </div>
          </div>
          {imageOnly && (
            <div className="mt-4">
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Link beim Klick aufs Bild <span className="text-gray-400 font-normal">(optional)</span></label>
              <input className={inputCls} value={form.ctaUrl} placeholder="/kontakt oder https://…" onChange={(e) => set('ctaUrl', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
            </div>
          )}
        </div>
      )}

      {/* Button (nur Standard) */}
      {form.displayType === 'standard' && (
        <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
          <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-5">Button (optional)</h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Beschriftung</label>
              <input className={inputCls} value={form.ctaLabel} placeholder="z. B. Mehr erfahren" onChange={(e) => set('ctaLabel', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
            </div>
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-1.5">Link</label>
              <input className={inputCls} value={form.ctaUrl} placeholder="/kontakt oder https://…" onChange={(e) => set('ctaUrl', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
            </div>
          </div>
        </div>
      )}

      {/* Zeitraum */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="flex items-center gap-2 text-xs font-semibold text-gray-400 uppercase tracking-wide mb-2">
          <CalendarClock size={14} /> Zeitraum (optional)
        </h3>
        <p className="text-[12.5px] text-gray-500 mb-4">
          Das Pop-up erscheint nur zwischen Start und Ende. Leer lassen = ohne Einschränkung.
        </p>
        {mounted ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {(['startAt', 'endAt'] as const).map((field) => (
              <div key={field}>
                <label className="block text-sm font-medium text-gray-700 mb-1.5">
                  {field === 'startAt' ? 'Start (Datum & Uhrzeit)' : 'Ende (Datum & Uhrzeit)'}
                </label>
                <div className="flex items-center gap-2">
                  <input
                    type="datetime-local"
                    className={inputCls}
                    value={isoToLocalInput(form[field])}
                    min={field === 'endAt' && form.startAt ? isoToLocalInput(form.startAt) : undefined}
                    onChange={(e) => setDate(field, e.target.value)}
                    onFocus={focusStyle}
                    onBlur={blurStyle}
                  />
                  {form[field] && (
                    <button type="button" onClick={() => set(field, '')} className="p-2 text-gray-400 hover:text-red-500" title="Leeren">
                      <X size={14} />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="h-[70px]" />
        )}
      </div>

      {/* Anzeige & Timing */}
      <div className="bg-white rounded-2xl border border-gray-100 shadow-sm p-6">
        <h3 className="text-xs font-semibold text-gray-400 uppercase tracking-wide mb-5">Anzeige & Timing</h3>
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          <div className="sm:col-span-2">
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Wo anzeigen?</label>
            <select className={inputCls} value={form.target} onChange={(e) => set('target', e.target.value)} onFocus={focusStyle} onBlur={blurStyle}>
              {TARGETS.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
            </select>
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Verzögerung bis Einblenden (Sek.)</label>
            <input type="number" min={0} className={inputCls} value={form.delaySeconds} onChange={(e) => set('delaySeconds', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Auto-Schliessen nach (Sek., 0 = aus)</label>
            <input type="number" min={0} className={inputCls} value={form.autoCloseSeconds} onChange={(e) => set('autoCloseSeconds', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Erneut anzeigen nach (Tagen)</label>
            <input type="number" min={0} className={inputCls} value={form.reappearDays} onChange={(e) => set('reappearDays', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-1.5">Reihenfolge</label>
            <input type="number" className={inputCls} value={form.order} onChange={(e) => set('order', e.target.value)} onFocus={focusStyle} onBlur={blurStyle} />
          </div>
          <div className="sm:col-span-2">
            <label className="flex items-center gap-3 cursor-pointer">
              <div
                className={`relative w-10 h-5 rounded-full transition-colors ${form.isActive ? 'bg-green-500' : 'bg-gray-300'}`}
                onClick={() => set('isActive', !form.isActive)}
              >
                <div className={`absolute top-0.5 w-4 h-4 bg-white rounded-full shadow-sm transition-transform ${form.isActive ? 'translate-x-5' : 'translate-x-0.5'}`} />
              </div>
              <span className="text-sm text-gray-700">
                Aktiv (auf Website anzeigen){form.startAt || form.endAt ? ' – nur im gewählten Zeitraum' : ''}
              </span>
            </label>
          </div>
        </div>
      </div>

      {/* Aktionen */}
      <div className="flex items-center gap-3">
        <button
          type="submit" disabled={saving || uploading || pdfUploading}
          className="flex items-center gap-2 px-5 py-2.5 rounded-xl text-white text-sm font-semibold transition-all hover:brightness-110 disabled:opacity-70"
          style={{ background: '#1B2D5B' }}
        >
          <Save size={15} />
          {saving ? 'Speichern…' : 'Speichern'}
        </button>
        <button type="button" onClick={() => router.push('/admin/popups')} className="px-4 py-2.5 rounded-xl text-sm text-gray-600 border border-gray-200 hover:bg-gray-50 transition-colors">
          Abbrechen
        </button>
      </div>
    </form>
  )
}
