'use client'

import Image from 'next/image'
import { Button, Stack, Text } from '@primer/react'
import { DeviceMobileIcon, AlertIcon } from '@primer/octicons-react'

export function SiteHeader() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 50,
        backgroundColor: '#FFFFFF',
        borderBottom: '1px solid #E2E8F0',
      }}
    >
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '0.75rem 1rem' }}>
        <Stack
          direction="horizontal"
          justify="space-between"
          align="center"
          gap="spacious"
          sx={{ flexWrap: 'wrap' }}
        >
          {/* Logo Section - Left - Both SZS and DGD */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            {/* SZS Logo */}
            <div style={{ position: 'relative', height: '40px', width: '60px' }}>
              <Image
                src="/szs-logo-mark.png"
                alt="SZS Schadenzentrum Süd"
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>

            {/* Divider */}
            <div
              style={{
                height: '24px',
                width: '1px',
                backgroundColor: '#CBD5E1',
              }}
            />

            {/* DGD Logo */}
            <div style={{ position: 'relative', height: '32px', width: '45px' }}>
              <Image
                src="/dgd-logo.png"
                alt="DGD Deutscher Gutachter Dienst Partner"
                fill
                style={{ objectFit: 'contain' }}
                priority
              />
            </div>
          </div>

          {/* CTAs - Right */}
          <Stack
            direction="horizontal"
            align="center"
            gap="normal"
            sx={{ flexWrap: 'wrap', '@media (max-width: 640px)': { gap: 'condensed' } }}
          >
            {/* 24/7 Emergency Badge - Hidden on mobile */}
            <div
              style={{
                display: 'none',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '12px',
                paddingRight: '12px',
                paddingTop: '6px',
                paddingBottom: '6px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #FECACA',
                borderRadius: '8px',
              }}
              className="sm:flex"
            >
              <AlertIcon size={16} style={{ color: '#DC2626' }} />
              <Text sx={{ fontSize: '12px', fontWeight: '600', color: '#7F1D1D' }}>
                24/7 Notfall
              </Text>
            </div>

            {/* Call Button */}
            <Button
              as="a"
              href="tel:+4917663242234"
              variant="primary"
              leadingVisual={DeviceMobileIcon}
              style={{
                backgroundColor: '#003D82',
                color: 'white',
                borderColor: '#003D82',
                fontSize: '14px',
                padding: '8px 16px',
              }}
            >
              <span style={{ display: 'none' }} className="sm:inline">
                0176 63242234
              </span>
              <span className="sm:hidden">Anrufen</span>
            </Button>
          </Stack>
        </Stack>

        {/* Region info */}
        <div
          style={{
            marginTop: '8px',
            fontSize: '11px',
            color: '#64748B',
            textAlign: 'center',
          }}
        >
          Region: Ulm • Neu-Ulm • Süddeutschland
        </div>
      </div>
    </header>
  )
}
