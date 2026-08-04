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
  { icon: ClockIcon, label: 'Öffnungszeiten: 24/7 Notfall-Service — Rund um die Uhr erreichbar' },
]

export function SiteFooter() {
  return (
    <footer
      style={{
        borderTop: '1px solid #E2E8F0',
        backgroundColor: '#FFFFFF',
      }}
    >
      <div
        style={{
          maxWidth: '1280px',
          margin: '0 auto',
          padding: '32px 16px',
          width: '100%',
        }}
        className="sm:p-12 md:p-14"
      >
        <div
          style={{
            display: 'grid',
            gridTemplateColumns: '1fr',
            gap: 24,
          }}
          className="sm:grid-cols-2 md:grid-cols-3 md:gap-10"
        >
          {/* Spalte 1: Über */}
          <Stack direction="vertical" gap="condensed">
            <Text
              style={{
                fontWeight: 700,
                letterSpacing: '0.06em',
                textTransform: 'uppercase',
                fontSize: 18,
                color: '#0F172A',
              }}
            >
              SZS Schadenzentrum Süd
            </Text>
            <Text size="small" style={{ color: '#475569', lineHeight: 1.6 }}>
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
                color: '#0F172A',
              }}
            >
              Kontakt
            </Text>
            <Stack direction="vertical" gap="condensed">
              {contactItems.map((item) => {
                const Icon = item.icon
                const content = (
                  <Stack direction="horizontal" gap="condensed" align="center">
                    <Icon size={16} className="text-blue-700" />
                    <Text size="small" style={{ color: '#475569' }}>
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
                color: '#0F172A',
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
                  <Text size="small" style={{ color: '#475569' }}>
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
            borderTop: '1px solid #E2E8F0',
            textAlign: 'center',
          }}
        >
          <Text size="small" style={{ color: '#64748B' }}>
            © {new Date().getFullYear()} SZS Schadenzentrum Süd. Alle Rechte
            vorbehalten. · Inhaber: Yasar Kemal Gökdemir
          </Text>
        </div>
      </div>
    </footer>
  )
}
