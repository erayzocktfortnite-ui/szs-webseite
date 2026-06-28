'use client'

import Image from 'next/image'
import { Heading, Text, Button, Label, Stack } from '@primer/react'
import {
  DeviceMobileIcon,
  MailIcon,
  ZapIcon,
  ShieldCheckIcon,
  ChecklistIcon,
} from '@primer/octicons-react'
import { bluePrimaryStyle } from './styles'

export function Hero() {
  return (
    <section
      id="top"
      style={{
        position: 'relative',
        overflow: 'hidden',
        borderBottom:
          'var(--borderWidth-thin) solid var(--borderColor-default)',
      }}
    >
      {/* subtle blue glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(60% 80% at 70% 0%, rgba(31,111,235,0.18), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div
        style={{
          position: 'relative',
          maxWidth: 1080,
          margin: '0 auto',
          padding: '72px 24px 80px',
          display: 'grid',
          gap: 48,
          gridTemplateColumns: 'minmax(0, 1fr)',
        }}
      >
        <Stack direction="vertical" gap="spacious">
          <Stack direction="vertical" gap="normal">
            <div>
              <Label variant="accent" size="large">
                Kfz-Gutachter · Alb-Donau-Kreis
              </Label>
            </div>
            <Heading
              as="h1"
              style={{
                fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                lineHeight: 1.1,
                letterSpacing: '-0.02em',
              }}
            >
              Unfall passiert?
              <br />
              Wir dokumentieren Ihren Schaden — professionell.
            </Heading>
            <Text
              size="large"
              style={{
                color: 'var(--fgColor-muted)',
                maxWidth: 620,
                lineHeight: 1.6,
              }}
            >
              SZS Schadenzentrum Süd ist Ihr kompetenter Ansprechpartner nach
              einem Verkehrsunfall. Wir unterstützen Privat- und Geschäftskunden
              mit professioneller Schadenaufnahme, sorgfältiger
              Fotodokumentation und zuverlässigem Kfz-Schadenmanagement.
            </Text>
          </Stack>

          <Stack
            direction="horizontal"
            gap="normal"
            wrap="wrap"
            align="center"
          >
            <Button
              as="a"
              href="tel:+4917663242234"
              variant="primary"
              size="large"
              leadingVisual={DeviceMobileIcon}
              style={bluePrimaryStyle}
            >
              0176 63242234
            </Button>
            <Button
              as="a"
              href="mailto:info@sz-sued.de"
              size="large"
              leadingVisual={MailIcon}
            >
              info@sz-sued.de
            </Button>
          </Stack>

          <Stack
            direction="horizontal"
            gap="spacious"
            wrap="wrap"
            style={{ color: 'var(--fgColor-muted)' }}
          >
            <Stack direction="horizontal" gap="condensed" align="center">
              <ZapIcon size={16} />
              <Text size="small">Schnelle Reaktionszeit</Text>
            </Stack>
            <Stack direction="horizontal" gap="condensed" align="center">
              <ShieldCheckIcon size={16} />
              <Text size="small">Zuverlässig &amp; persönlich</Text>
            </Stack>
            <Stack direction="horizontal" gap="condensed" align="center">
              <ChecklistIcon size={16} />
              <Text size="small">Strukturierte Arbeitsweise</Text>
            </Stack>
          </Stack>
        </Stack>

        <div
          style={{
            display: 'flex',
            justifyContent: 'center',
          }}
        >
          <div
            style={{
              position: 'relative',
              width: '100%',
              maxWidth: 560,
              aspectRatio: '1 / 1',
              borderRadius: 16,
              overflow: 'hidden',
              border:
                'var(--borderWidth-thin) solid var(--borderColor-default)',
              boxShadow: '0 24px 64px rgba(0,0,0,0.6)',
            }}
          >
            <Image
              src="/szs-logo.png"
              alt="SZS Schadenzentrum Süd"
              fill
              priority
              style={{ objectFit: 'cover' }}
            />
          </div>
        </div>
      </div>
    </section>
  )
}
