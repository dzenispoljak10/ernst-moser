'use client'

import { Analytics } from '@vercel/analytics/next'

/** Cookielose Besucherzählung. Der Admin-Bereich wird nicht mitgezählt. */
export default function AnalyticsTracker() {
  return (
    <Analytics
      beforeSend={(event) => (new URL(event.url).pathname.startsWith('/admin') ? null : event)}
    />
  )
}
