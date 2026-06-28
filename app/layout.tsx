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
      lang="en"
      data-color-mode="dark"
      data-light-theme="light"
      data-dark-theme="dark"
      suppressHydrationWarning
    >
      <body suppressHydrationWarning>
        <Providers>{children}</Providers>
      </body>
    </html>
  )
}
