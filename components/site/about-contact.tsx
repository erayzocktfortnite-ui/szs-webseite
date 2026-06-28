'use client'

import { Heading, Text, Button, Stack } from '@primer/react'
import {
  DeviceMobileIcon,
  MailIcon,
  LocationIcon,
  ZapIcon,
  ShieldCheckIcon,
  ChecklistIcon,
} from '@primer/octicons-react'
import { bluePrimaryStyle } from './styles'

const values = [
  {
    icon: ZapIcon,
    title: 'Schnelle Reaktionszeit',
    text: 'Wir sind schnell vor Ort und kümmern uns umgehend um Ihren Schaden.',
  },
  {
    icon: ChecklistIcon,
    title: 'Strukturierte Arbeitsweise',
    text: 'Eine klare, systematische Vorgehensweise sorgt für lückenlose Ergebnisse.',
  },
  {
    icon: ShieldCheckIcon,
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
          gap: 48,
          gridTemplateColumns: 'repeat(auto-fit, minmax(300px, 1fr))',
        }}
      >
        <Stack direction="vertical" gap="spacious">
          <Stack direction="vertical" gap="condensed">
            <Heading
              as="h2"
              style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
            >
              Über uns
            </Heading>
            <Text
              size="large"
              style={{ color: 'var(--fgColor-muted)', lineHeight: 1.6 }}
            >
              Unser Anspruch ist eine schnelle Reaktionszeit, eine strukturierte
              Arbeitsweise und eine persönliche Betreuung. Als mobiler Service
              sind wir im Raum Ulm und in der gesamten Region Süd für Sie im
              Einsatz.
            </Text>
          </Stack>

          <Stack direction="vertical" gap="normal">
            {values.map(({ icon: IconCmp, title, text }) => (
              <Stack key={title} direction="horizontal" gap="normal">
                <div
                  style={{
                    flexShrink: 0,
                    display: 'inline-flex',
                    alignItems: 'center',
                    justifyContent: 'center',
                    width: 40,
                    height: 40,
                    borderRadius: 10,
                    backgroundColor: 'var(--bgColor-accent-muted)',
                    color: 'var(--fgColor-accent)',
                  }}
                >
                  <IconCmp size={20} />
                </div>
                <Stack direction="vertical" gap="none">
                  <Text style={{ fontWeight: 600 }}>{title}</Text>
                  <Text style={{ color: 'var(--fgColor-muted)' }}>{text}</Text>
                </Stack>
              </Stack>
            ))}
          </Stack>
        </Stack>

        <div
          style={{
            padding: 32,
            borderRadius: 16,
            border: 'var(--borderWidth-thin) solid var(--borderColor-default)',
            backgroundColor: 'var(--bgColor-default)',
            alignSelf: 'start',
          }}
        >
          <Stack direction="vertical" gap="spacious">
            <Stack direction="vertical" gap="condensed">
              <Heading as="h2" style={{ fontSize: '1.5rem' }}>
                Kontakt aufnehmen
              </Heading>
              <Text style={{ color: 'var(--fgColor-muted)' }}>
                Unfall passiert? Melden Sie sich — wir kümmern uns um den Rest.
              </Text>
            </Stack>

            <Stack direction="vertical" gap="normal">
              <Stack direction="horizontal" gap="normal" align="center">
                <DeviceMobileIcon size={20} />
                <a
                  href="tel:+4917663242234"
                  style={{
                    color: 'var(--fgColor-default)',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  0176 63242234
                </a>
              </Stack>
              <Stack direction="horizontal" gap="normal" align="center">
                <MailIcon size={20} />
                <a
                  href="mailto:info@sz-sued.de"
                  style={{
                    color: 'var(--fgColor-default)',
                    textDecoration: 'none',
                    fontWeight: 600,
                  }}
                >
                  info@sz-sued.de
                </a>
              </Stack>
              <Stack direction="horizontal" gap="normal" align="center">
                <LocationIcon size={20} />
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
                leadingVisual={DeviceMobileIcon}
                style={bluePrimaryStyle}
              >
                Jetzt anrufen
              </Button>
              <Button
                as="a"
                href="mailto:info@sz-sued.de"
                size="large"
                block
                leadingVisual={MailIcon}
              >
                E-Mail schreiben
              </Button>
            </Stack>
        </div>
      </div>
    </section>
  )
}
