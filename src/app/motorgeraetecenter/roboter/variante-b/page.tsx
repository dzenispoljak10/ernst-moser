import type { Metadata } from 'next'
import VarianteB from './VarianteB'

export const metadata: Metadata = {
  title: 'Roboter – Variante B (Entwurf)',
  robots: { index: false, follow: false },
}

export default function Page() {
  return <VarianteB />
}
