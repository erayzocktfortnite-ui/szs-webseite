'use client'

import { Button, Stack, Text, Box } from '@primer/react'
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
      <div style={{ maxWidth: '1280px', margin: '0 auto', padding: '1rem 1.5rem' }}>
        <Stack
          direction="horizontal"
          justify="space-between"
          align="center"
          gap="spacious"
          sx={{ flexWrap: 'wrap' }}
        >
          {/* Logo Section - Left */}
          <Stack direction="horizontal" align="center" gap="normal">
            <Text as="div" sx={{ fontSize: '18px', fontWeight: 'bold', color: '#0F172A' }}>
              SZS Schadenzentrum Süd
            </Text>
            <Text
              as="div"
              sx={{
                fontSize: '11px',
                color: '#475569',
                paddingX: '12px',
                paddingY: '6px',
                border: '1px solid #E2E8F0',
                borderRadius: '4px',
              }}
            >
              Partner: DGD
            </Text>
          </Stack>

          {/* CTAs - Right */}
          <Stack direction="horizontal" align="center" gap="normal">
            {/* 24/7 Emergency Badge */}
            <div
              style={{
                display: 'flex',
                alignItems: 'center',
                gap: '8px',
                paddingLeft: '16px',
                paddingRight: '16px',
                paddingTop: '8px',
                paddingBottom: '8px',
                backgroundColor: '#FEE2E2',
                border: '1px solid #FECACA',
                borderRadius: '8px',
              }}
            >
              <AlertIcon size={18} className="text-red-600" />
              <Text sx={{ fontSize: '14px', fontWeight: '600', color: '#7F1D1D' }}>
                24/7 Notfall
              </Text>
            </div>

            {/* Call Button */}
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
          </Stack>
        </Stack>

        {/* Region info */}
        <div
          style={{
            marginTop: '12px',
            fontSize: '12px',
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
