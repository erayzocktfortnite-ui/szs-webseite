'use client'

import { Heading, Text, Button, Label, Stack } from '@primer/react'
import {
  DeviceMobileIcon,
  MailIcon,
  ZapIcon,
  ShieldCheckIcon,
  ChecklistIcon,
} from '@primer/octicons-react'
import { ImageCarousel } from './image-carousel'

export function Hero() {
  const damageImages = [
    { src: '/damage-1.jpg', alt: 'Unfallschaden - Seite' },
    { src: '/damage-2.jpg', alt: 'Unfallschaden - Begutachtung' },
    { src: '/damage-3.jpg', alt: 'Unfallschaden - Dokumentation' },
    { src: '/damage-4.jpg', alt: 'Unfallschaden - Stoßfänger' },
    { src: '/damage-5.jpg', alt: 'Unfallschaden - Unterseite' },
  ]

  return (
    <section
      id="top"
      style={{
        position: 'relative',
        overflow: 'hidden',
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      {/* subtle light blue glow */}
      <div
        aria-hidden
        style={{
          position: 'absolute',
          inset: 0,
          background:
            'radial-gradient(60% 80% at 70% 0%, rgba(13, 27, 42, 0.04), transparent 70%)',
          pointerEvents: 'none',
        }}
      />
      <div style={{ position: 'relative', maxWidth: '1280px', margin: '0 auto', padding: '64px 24px' }}>
        {/* Main Hero Content Grid */}
        <div style={{ display: 'grid', gap: 48, gridTemplateColumns: 'minmax(0, 1fr) minmax(0, 1fr)', alignItems: 'center' }}>
          {/* Left Column: Text & CTAs */}
          <Stack direction="vertical" gap="spacious">
            <Stack direction="vertical" gap="normal">
              <Label variant="accent" size="large" sx={{ color: '#003D82' }}>
                Kfz-Gutachter · Region Süd
              </Label>
              <Heading
                as="h1"
                style={{
                  fontSize: 'clamp(2.25rem, 5vw, 3.5rem)',
                  lineHeight: 1.1,
                  letterSpacing: '-0.02em',
                  color: '#0F172A',
                }}
              >
                <>Unfall gehabt?<br />Nicht warten. Jetzt handeln!</>
              </Heading>
              <Text
                size="large"
                style={{
                  color: '#0F172A',
                  maxWidth: 580,
                  lineHeight: 1.6,
                }}
              >
                Als unverschuldeter Unfallteilnehmer müssen Sie nicht auf die Versicherung warten! SZS Schadenzentrum Süd kümmert sich um die professionelle Schadenaufnahme, Fotodokumentation und das Kfz-Schadenmanagement.
              </Text>
            </Stack>

            <Stack direction="horizontal" gap="normal" wrap="wrap">
              <Button
                as="a"
                href="tel:+4917663242234"
                variant="primary"
                size="large"
                leadingVisual={DeviceMobileIcon}
                style={{
                  backgroundColor: '#003D82',
                  color: 'white',
                  borderColor: '#003D82',
                }}
              >
                0176 63242234
              </Button>
              <Button
                as="a"
                href="mailto:info@sz-sued.de"
                size="large"
                leadingVisual={MailIcon}
                sx={{ color: '#003D82', borderColor: '#E2E8F0' }}
              >
                Termin vereinbaren
              </Button>
            </Stack>

            <Stack direction="horizontal" gap="spacious" wrap="wrap" sx={{ color: '#64748B' }}>
              <Stack direction="horizontal" gap="condensed" align="center">
                <ZapIcon size={16} />
                <Text size="small">Schnelle Reaktion</Text>
              </Stack>
              <Stack direction="horizontal" gap="condensed" align="center">
                <ShieldCheckIcon size={16} />
                <Text size="small">Professionell</Text>
              </Stack>
              <Stack direction="horizontal" gap="condensed" align="center">
                <ChecklistIcon size={16} />
                <Text size="small">24/7 erreichbar</Text>
              </Stack>
            </Stack>
          </Stack>

          {/* Right Column: Image Carousel */}
          <div style={{ display: 'flex', justifyContent: 'center' }}>
            <ImageCarousel images={damageImages} autoplayInterval={4000} />
          </div>
        </div>
      </div>
    </section>
  )
}
