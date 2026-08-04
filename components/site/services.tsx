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
      style={{
        maxWidth: '1280px',
        margin: '0 auto',
        padding: '40px 16px',
        backgroundColor: '#F8FAFC',
        width: '100%',
      }}
      className="sm:p-12 md:p-20"
    >
      <Stack direction="vertical" gap="spacious">
        <Stack direction="vertical" gap="condensed">
          <Heading
            as="h2"
            style={{
              fontSize: 'clamp(1.75rem, 3vw, 2.5rem)',
              color: '#0F172A',
            }}
          >
            Unsere Leistungen
          </Heading>
          <Text
            size="large"
            style={{ color: '#475569', maxWidth: 620 }}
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
                border: '1px solid #E2E8F0',
                backgroundColor: '#FFFFFF',
                display: 'flex',
                flexDirection: 'column',
                gap: 12,
                transition: 'all 0.2s ease',
                cursor: 'pointer',
              }}
              onMouseEnter={(e) => {
                e.currentTarget.style.boxShadow = '0 4px 12px rgba(0,0,0,0.08)'
                e.currentTarget.style.transform = 'translateY(-2px)'
              }}
              onMouseLeave={(e) => {
                e.currentTarget.style.boxShadow = 'none'
                e.currentTarget.style.transform = 'translateY(0)'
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
                  backgroundColor: '#E0E7FF',
                  color: '#003D82',
                }}
              >
                <IconCmp size={22} />
              </div>
              <Heading as="h3" style={{ fontSize: '1.125rem', color: '#0F172A' }}>
                {title}
              </Heading>
              <Text style={{ color: '#475569', lineHeight: 1.6 }}>
                {description}
              </Text>
            </div>
          ))}
        </div>
      </Stack>
    </section>
  )
}
