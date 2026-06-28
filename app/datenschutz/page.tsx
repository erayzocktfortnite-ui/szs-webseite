import type { Metadata } from 'next'
import { LegalPage } from '@/components/site/legal-page'

export const metadata: Metadata = {
  title: 'Datenschutz — SZS Schadenzentrum Süd',
  description: 'Datenschutzerklärung der SZS Schadenzentrum Süd.',
}

export default function DatenschutzPage() {
  return (
    <LegalPage
      title="Datenschutzerklärung"
      sections={[
        {
          title: 'Verantwortlicher',
          lines: [
            'SZS Schadenzentrum Süd',
            'Inhaber: Yasar Kemal Gökdemir',
            'Region Ulm / Neu-Ulm / Süd',
            'E-Mail: info@sz-sued.de · Telefon: 0176 632 422 34',
          ],
        },
        {
          title: 'Allgemeine Hinweise',
          lines: [
            'Der Schutz Ihrer persönlichen Daten ist uns ein wichtiges Anliegen. Wir behandeln Ihre personenbezogenen Daten vertraulich und entsprechend der gesetzlichen Datenschutzvorschriften (DSGVO) sowie dieser Datenschutzerklärung.',
          ],
        },
        {
          title: 'Erhebung und Verarbeitung von Daten',
          lines: [
            'Wenn Sie uns per Telefon oder E-Mail kontaktieren, werden die von Ihnen übermittelten Daten (z. B. Name, Kontaktdaten, Angaben zum Schadenfall) zur Bearbeitung Ihrer Anfrage und für den Fall von Anschlussfragen bei uns gespeichert. Diese Daten geben wir nicht ohne Ihre Einwilligung weiter.',
          ],
        },
        {
          title: 'Ihre Rechte',
          lines: [
            'Sie haben jederzeit das Recht auf Auskunft über Ihre gespeicherten personenbezogenen Daten, deren Herkunft und Empfänger sowie den Zweck der Datenverarbeitung. Außerdem haben Sie ein Recht auf Berichtigung, Sperrung oder Löschung dieser Daten. Hierzu sowie zu weiteren Fragen zum Thema Datenschutz können Sie sich jederzeit an uns wenden.',
          ],
        },
        {
          title: 'Hosting',
          lines: [
            'Diese Website wird bei einem externen Dienstleister gehostet. Die personenbezogenen Daten, die auf dieser Website erfasst werden, werden auf den Servern des Hosters gespeichert.',
          ],
        },
      ]}
    />
  )
}
