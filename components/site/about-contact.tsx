'use client'

import { Heading, Text, Button, Stack } from '@primer/react'
import { bluePrimaryStyle } from './styles'

const values = [
  {
    // Zap / Blitz Icon
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-blue)' }}>
        <polygon points="13 2 3 14 12 14 11 22 21 10 12 10 13 2"></polygon>
      </svg>
    ),
    title: 'Schnelle Reaktionszeit',
    text: 'Wir sind schnell vor Ort und kümmern uns umgehend um Ihren Schaden.',
  },
  {
    // Checklist Icon
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-blue)' }}>
        <polyline points="9 11 12 14 22 4"></polyline>
        <path d="M21 12v7a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11"></path>
      </svg>
    ),
    title: 'Strukturierte Arbeitsweise',
    text: 'Eine klare, systematische Vorgehensweise sorgt für lückenlose Ergebnisse.',
  },
  {
    // ShieldCheck Icon
    icon: () => (
      <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" style={{ color: 'var(--text-blue)' }}>
        <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"></path>
        <polyline points="9 11 11 13 15 9"></polyline>
      </svg>
    ),
    title: 'Persönliche Betreuung',
    text: 'Vertrauen, Zuverlässigkeit und Service stehen bei uns an erster Stelle.',
  },
]

export function AboutContact() {
  return (
    <section
      id="kontakt"
      style={{
        borderTop: 'var(--borderWidth-thin) solid var(--borderColor-default)',
        backgroundColor: 'var(--bgColor-inset)',
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '80px 24px',
          display: 'grid',
          gridTemplateColumns: '1fr 1fr',
          gap: '48px',
        }}
      >
        <Stack direction="vertical" gap="normal">
          <Heading as="h2" style={{ fontSize: '24px', marginBottom: '8px' }}>
            Über uns & Kontakt
          </Heading>
          <Text as="p" style={{ color: 'var(--fgColor-muted)', marginBottom: '16px' }}>
            Das SZS Schadenzentrum Süd ist Ihr zuverlässiger Partner bei der Abwicklung von Kfz-Schäden. 
            Mit unserem erfahrenen Team stehen wir Ihnen schnell, kompetent und unkompliziert zur Seite.
          </Text>
          <Stack direction="vertical" gap="normal">
            {values.map((value, index) => (
              <Stack key={index} direction="horizontal" gap="normal" align="start">
                <value.icon />
                <Stack direction="vertical" gap="none">
                  <Text style={{ fontWeight: 600 }}>{value.title}</Text>
                  <Text style={{ color: 'var(--fgColor-muted)' }}>{value.text}</Text>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>

        <Stack direction="vertical" gap="normal" style={{ justifyContent: 'center' }}>
          <Stack direction="vertical" gap="condensed" style={{ marginBottom: '16px' }}>
            {/* Telefon Link */}
            <Stack direction="horizontal" gap="normal" align="center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
              </svg>
              <a href="tel:+4917663242234" style={{ color: 'var(--fgColor-default)', textDecoration: 'none', fontWeight: 600 }}>
                +49 176 63242234
              </a>
            </Stack>

            {/* Mail Link */}
            <Stack direction="horizontal" gap="normal" align="center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                <polyline points="22,6 12,13 2,6"></polyline>
              </svg>
              <a href="mailto:info@sz-sued.de" style={{ color: 'var(--fgColor-default)', textDecoration: 'none', fontWeight: 600 }}>
                info@sz-sued.de
              </a>
            </Stack>

            {/* Location Link */}
            <Stack direction="horizontal" gap="normal" align="center">
              <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                <path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"></path>
                <circle cx="12" cy="10" r="3"></circle>
              </svg>
              <Text style={{ fontWeight: 600 }}>Raum Ulm &amp; Region Süd</Text>
            </Stack>
          </Stack>

          <Stack direction="vertical" gap="condensed">
            <Button
              as="a"
              href="tel:+4917663242234"
              variant="primary"
              size="large"
              block
              style={bluePrimaryStyle}
            >
              <span style={{ marginRight: '8px', display: 'inline-flex', alignItems: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07 19.5 19.5 0 0 1-6-6 19.79 19.79 0 0 1-3.07-8.67A2 2 0 0 1 4.11 2h3a2 2 0 0 1 2 1.72 12.84 12.84 0 0 0 .7 2.81 2 2 0 0 1-.45 2.11L8.09 9.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45 12.84 12.84 0 0 0 2.81.7A2 2 0 0 1 22 16.92z"></path>
                </svg>
              </span>
              Jetzt anrufen
            </Button>
            <Button
              as="a"
              href="mailto:info@sz-sued.de"
              size="large"
              block
            >
              <span style={{ marginRight: '8px', display: 'inline-flex', alignItems: 'center' }}>
                <svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z"></path>
                  <polyline points="22,6 12,13 2,6"></polyline>
                </svg>
              </span>
              E-Mail schreiben
            </Button>
          </Stack>
        </Stack>
      </div>
    </section>
  )
}