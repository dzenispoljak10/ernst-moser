import type { Metadata } from 'next'
import RoboterPage from './RoboterPage'

export const metadata: Metadata = {
  title: 'Roboter – Segway Navimow & Pudu Robotics',
  description:
    'Mähroboter von Segway Navimow und autonome Reinigungs-, Liefer-, Transport- und Mähroboter von Pudu Robotics – Beratung, Installation und Service bei Ernst Moser GmbH in Gerlafingen.',
}

export default function Page() {
  return <RoboterPage />
}
