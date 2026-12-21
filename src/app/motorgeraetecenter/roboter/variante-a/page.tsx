import type { Metadata } from 'next'
import VarianteA from './VarianteA'

export const metadata: Metadata = {
  title: 'Roboter – Variante A (Entwurf)',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <VarianteA />
}
