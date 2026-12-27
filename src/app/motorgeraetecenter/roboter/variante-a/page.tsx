import { permanentRedirect } from 'next/navigation'

// Entwurfs-Link (Dez. 2026) – der Kunde hat sich für Variante A entschieden,
// sie ist jetzt die offizielle Roboter-Seite.
export default function Page() {
  permanentRedirect('/motorgeraetecenter/roboter')
}
