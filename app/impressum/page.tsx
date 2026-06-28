import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Impressum — SZS Schadenzentrum Süd',
  description: 'Impressum und Anbieterkennzeichnung der SZS Schadenzentrum Süd.',
}

export default function ImpressumPage() {
  return (
    <LegalPage
      title="Impressum"
      sections={[
        {
          title: 'Angaben gemäß § 5 DDG',
          lines: [
            'SZS Schadenzentrum Süd',
            'Inhaber: Yasar Kemal Gökdemir',
            'Region Ulm / Neu-Ulm / Süd',
          ],
        },
        {
          title: 'Kontakt',
          lines: ['Telefon: 0176 632 422 34', 'E-Mail: info@sz-sued.de'],
        },
        {
          title: 'Umsatzsteuer-ID',
          lines: [
            'Umsatzsteuer-Identifikationsnummer gemäß § 27 a Umsatzsteuergesetz: [bitte ergänzen]',
          ],
        },
        {
          title: 'Verantwortlich für den Inhalt nach § 18 Abs. 2 MStV',
          lines: ['Yasar Kemal Gökdemir', 'Region Ulm / Neu-Ulm / Süd'],
        },
        {
          title: 'Haftung für Inhalte',
          lines: [
            'Als Diensteanbieter sind wir gemäß § 7 Abs. 1 DDG für eigene Inhalte auf diesen Seiten nach den allgemeinen Gesetzen verantwortlich. Nach §§ 8 bis 10 DDG sind wir als Diensteanbieter jedoch nicht verpflichtet, übermittelte oder gespeicherte fremde Informationen zu überwachen.',
          ],
        },
      ]}
    />
  )
}
