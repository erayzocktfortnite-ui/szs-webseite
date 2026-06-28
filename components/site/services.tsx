'use client'

import { Heading, Text, Stack } from '@primer/react'
import {
  ChecklistIcon,
  ToolsIcon,
  DeviceCameraIcon,
  PeopleIcon,
  FileMediaIcon,
} from '@primer/octicons-react'
import type { Icon } from '@primer/octicons-react'

const services: { icon: Icon; title: string; description: string }[] = [
  {
    icon: ChecklistIcon,
    title: 'Schadenaufnahme',
    description:
      'Strukturierte und vollständige Aufnahme aller relevanten Schäden direkt vor Ort.',
  },
  {
    icon: ToolsIcon,
    title: 'Fahrzeugbesichtigung',
    description:
      'Sorgfältige Besichtigung des Fahrzeugs zur Beurteilung von Umfang und Folgen des Schadens.',
  },
  {
    icon: DeviceCameraIcon,
    title: 'Fotodokumentation von Unfallschäden',
    description:
      'Detaillierte, beweissichere Fotodokumentation aller Unfallschäden für eine lückenlose Abwicklung.',
  },
  {
    icon: PeopleIcon,
    title: 'Kundenbetreuung',
    description:
      'Persönliche Betreuung und verständliche Begleitung durch den gesamten Ablauf.',
  },
  {
    icon: FileMediaIcon,
    title: 'Schadenmanagement Kfz & Nfz',
    description:
      'Zuverlässiges Schadenmanagement im Kfz- und Nfz-Bereich — von der Aufnahme bis zur Dokumentation.',
  },
]

export function Services() {
  return (
    <section
      id="leistungen"
      style={{ maxWidth: 1080, margin: '0 auto', padding: '80px 24px' }}
    >
      <Stack direction="vertical" gap="spacious">
        <Stack direction="vertical" gap="condensed">
          <Heading
            as="h2"
            style={{ fontSize: 'clamp(1.75rem, 3vw, 2.5rem)' }}
          >
            Unsere Leistungen
          </Heading>
          <Text
            size="large"
            style={{ color: 'var(--fgColor-muted)', maxWidth: 620 }}
          >
            Als mobiler Service sind wir im Raum Ulm und in der gesamten Region
            Süd für Sie im Einsatz — damit Ihr Schaden von Anfang an
            professionell dokumentiert wird.
          </Text>
        </Stack>

        <div
          style={{
            display: 'grid',
            gap: 16,
            gridTemplateColumns: 'repeat(auto-fit, minmax(260px, 1fr))',
          }}
        >
          {services.map(({ icon: IconCmp, title, description }) => (
            <div
              key={title}
              style={{
                padding: 24,
                borderRadius: 12,
                border:
                  'var(--borderWidth-thin) solid var(--borderColor-default)',
                backgroundColor: 'var(--bgColor-muted)',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
              }}
            >
              <div
                style={{
                  display: 'inline-flex',
                  alignItems: 'center',
                  justifyContent: 'center',
                  width: 44,
                  height: 44,
                  borderRadius: 10,
                  backgroundColor: 'var(--bgColor-accent-muted)',
                  color: 'var(--fgColor-accent)',
                }}
              >
                <IconCmp size={22} />
              </div>
              <Heading as="h3" style={{ fontSize: '1.125rem' }}>
                {title}
              </Heading>
              <Text style={{ color: 'var(--fgColor-muted)', lineHeight: 1.6 }}>
                {description}
              </Text>
            </div>
          ))}
        </div>
      </Stack>
    </section>
  )
}
