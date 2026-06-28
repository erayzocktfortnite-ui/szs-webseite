'use client'

import Link from 'next/link'
import { Text, Stack, Link as PrimerLink } from '@primer/react'
import {
  DeviceMobileIcon,
  MailIcon,
  LocationIcon,
  ClockIcon,
} from '@primer/octicons-react'

const quickLinks = [
  { label: 'Startseite', href: '/#top' },
  { label: 'Leistungen', href: '/#leistungen' },
  { label: 'Kontakt', href: '/#kontakt' },
  { label: 'Impressum', href: '/impressum' },
  { label: 'Datenschutz', href: '/datenschutz' },
]

const contactItems = [
  { icon: DeviceMobileIcon, label: '0176 632 422 34', href: 'tel:+4917663242234' },
  { icon: MailIcon, label: 'info@sz-sued.de', href: 'mailto:info@sz-sued.de' },
  { icon: LocationIcon, label: 'Region Ulm / Neu-Ulm / Süd' },
  { icon: ClockIcon, label: 'Mo – Fr: 07:00 – 19:00 Uhr' },
  { icon: ClockIcon, label: 'Sa: 08:00 – 17:00 Uhr' },
]

export function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: 'var(--borderWidth-thin) solid var(--borderColor-default)',
        backgroundColor: 'var(--bgColor-default)',
      }}
    >
      <div
        style={{
          maxWidth: 1200,
          margin: '0 auto',
          padding: '56px 24px 32px',
        }}
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: 'repeat(auto-fit, minmax(240px, 1fr))',
            gap: 40,
          }}
        >
          {/* Spalte 1: Über */}
          <Stack direction="vertical" gap="condensed">
            <Text
              style={{
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontSize: 18,
              }}
            >
              SZS Schadenzentrum Süd
            </Text>
            <Text size="small" style={{ color: 'var(--fgColor-muted)', lineHeight: 1.6 }}>
              Ihr kompetenter Gutachter für Ulm, Neu-Ulm und die gesamte Region
              Süd. Professionelle Schadenaufnahme und Schadenmanagement für
              Privat- und Geschäftskunden.
            </Text>
          </Stack>

          {/* Spalte 2: Kontakt */}
          <Stack direction="vertical" gap="condensed">
            <Text
              style={{
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontSize: 14,
              }}
            >
              Kontakt
            </Text>
            <Stack direction="vertical" gap="condensed">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <Stack direction="horizontal" gap="condensed" align="center">
                    <Icon size={16} fill="var(--fgColor-accent)" />
                    <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                      {item.label}
                    </Text>
                  </Stack>
                )
                return item.href ? (
                  <PrimerLink
                    key={item.label}
                    href={item.href}
                    muted
                    style={{ textDecoration: 'none' }}
                  >
                    {content}
                  </PrimerLink>
                ) : (
                  <div key={item.label}>{content}</div>
                )
              })}
            </Stack>
          </Stack>

          {/* Spalte 3: Schnelllinks */}
          <Stack direction="vertical" gap="condensed">
            <Text
              style={{
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontSize: 14,
              }}
            >
              Schnelllinks
            </Text>
            <Stack direction="vertical" gap="condensed">
              {quickLinks.map((link) => (
                <PrimerLink
                  key={link.label}
                  as={Link}
                  href={link.href}
                  muted
                  style={{ textDecoration: 'none' }}
                >
                  <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
                    {link.label}
                  </Text>
                </PrimerLink>
              ))}
            </Stack>
          </Stack>
        </div>

        <div
          style={{
            marginTop: 40,
            paddingTop: 24,
            borderTop: 'var(--borderWidth-thin) solid var(--borderColor-muted)',
            textAlign: 'center',
          }}
        >
          <Text size="small" style={{ color: 'var(--fgColor-muted)' }}>
            © {new Date().getFullYear()} SZS Schadenzentrum Süd. Alle Rechte
            vorbehalten. · Inhaber: Yasar Kemal Gökdemir
          </Text>
        </div>
      </div>
    </footer>
  )
}
