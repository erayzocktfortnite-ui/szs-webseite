import type { CSSProperties } from 'react'

// Shared styling for primary call-to-action buttons.
// Overrides Primer's default green "primary" button with the site's blue accent
// by re-mapping the component's internal CSS custom properties via inline style.
export const bluePrimaryStyle = {
  '--button-primary-bgColor-rest': 'var(--bgColor-accent-emphasis)',
  '--button-primary-bgColor-hover': 'var(--bgColor-accent-emphasis)',
  '--button-primary-bgColor-active': 'var(--bgColor-accent-emphasis)',
  '--button-primary-borderColor-rest': 'var(--borderColor-accent-emphasis)',
  '--button-primary-borderColor-hover': 'var(--borderColor-accent-emphasis)',
  '--button-primary-fgColor-rest': 'var(--fgColor-onEmphasis)',
  '--button-primary-iconColor-rest': 'var(--fgColor-onEmphasis)',
} as CSSProperties
