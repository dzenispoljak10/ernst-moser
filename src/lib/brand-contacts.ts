/**
 * Brand → Ansprechpartner mapping (Nutzfahrzeugcenter).
 *
 * Source of truth: Sanity (`salesperson` Dokumente, referenziert über
 * `brand.salesperson`). Die Rendering-Komponente (BrandSalespersonSection)
 * liest weiterhin Sanity — diese Datei ist die versionierte Sollvorgabe
 * und wird über `scripts/sync-brand-contacts.mjs` nach Sanity synchronisiert,
 * nicht im Frontend überschrieben.
 */

export type BrandContactKey = 'roland' | 'adrian'

export const BRAND_CONTACTS: Record<string, BrandContactKey> = {
  // Roland Burkhalter – Betriebsleiter Nutzfahrzeuge
  'scania': 'roland',
  'dhollandia': 'roland',
  'ut': 'roland',
  'wabco': 'roland',

  // Adrian Moser – Geschäftsführer / Leitung Verkauf
  'fiat': 'adrian',
  'piaggio': 'adrian',
  'isuzu': 'adrian',
  'hilltip': 'adrian',
}

export const CONTACT_SANITY_IDS: Record<BrandContactKey, string> = {
  roland: 'salesperson-roland-burkhalter',
  adrian: 'salesperson-adrian-moser',
}

export function getBrandContactKey(brandSlug: string): BrandContactKey | null {
  return BRAND_CONTACTS[brandSlug.toLowerCase()] ?? null
}

export function getBrandContactSanityId(brandSlug: string): string | null {
  const key = getBrandContactKey(brandSlug)
  return key ? CONTACT_SANITY_IDS[key] : null
}
