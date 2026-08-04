import type { Metadata } from 'next'
import './globals.css'
import { Providers } from '@/components/providers'

export const metadata: Metadata = {
  title: 'SZS Schadenzentrum Süd — Kfz-Gutachter & Schadenmanagement',
  description:
    'SZS Schadenzentrum Süd ist Ihr kompetenter Ansprechpartner nach einem Verkehrsunfall. Mobile Schadenaufnahme, Fotodokumentation und Kfz-Schadenmanagement im Raum Ulm und Region Süd.',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="de"
      data-color-mode="light"
      suppressHydrationWarning
      style={{ overflow: 'hidden' }}
    >
      <body suppressHydrationWarning style={{ overflow: 'auto', width: '100%' }}>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
