'use client'

import Image from 'next/image'
import { Button } from '@primer/react'
import { DeviceMobileIcon } from '@primer/octicons-react'
import { bluePrimaryStyle } from './styles'

export function SiteHeader() {
  return (
    <header
      style={{
        position: 'sticky',
        top: 0,
        zIndex: 10,
        borderBottom:
          'var(--borderWidth-thin) solid var(--borderColor-default)',
        // solid black so the logo's black backdrop blends seamlessly
        backgroundColor: 'rgb(0, 0, 0)',
      }}
    >
      <div
        style={{
          maxWidth: 1080,
          margin: '0 auto',
          padding: '8px 24px',
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          gap: 16,
        }}
      >
        <a
          href="#top"
          aria-label="SZS Schadenzentrum Süd — zur Startseite"
          style={{
            display: 'flex',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          <div
            style={{
              position: 'relative',
              height: 64,
              width: 150,
            }}
          >
            <Image
              src="/szs-logo-mark.png"
              alt="SZS Schadenzentrum Süd Logo"
              fill
              priority
              sizes="150px"
              style={{
                objectFit: 'contain',
                // black logo background blends away on the dark header
                mixBlendMode: 'screen',
              }}
            />
          </div>
        </a>

        <Button
          as="a"
          href="tel:+4917663242234"
          variant="primary"
          leadingVisual={DeviceMobileIcon}
          style={bluePrimaryStyle}
        >
          Jetzt anrufen
        </Button>
      </div>
    </header>
  )
}
