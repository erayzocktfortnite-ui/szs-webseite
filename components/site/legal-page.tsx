import { Heading, Text, Stack } from '@primer/react'
import { SiteHeader } from '@/components/site/site-header'
import { SiteFooter } from '@/components/site/site-footer'

type Section = {
  title: string
  lines: string[]
}

export function LegalPage({
  title,
  sections,
}: {
  title: string
  sections: Section[]
}) {
  return (
    <>
      <SiteHeader />
      <main>
        <section
          style={{
            backgroundColor: 'var(--bgColor-default)',
            minHeight: '60vh',
          }}
        >
          <div
            style={{
              maxWidth: 760,
              margin: '0 auto',
              padding: '80px 24px',
            }}
          >
            <Stack direction="vertical" gap="spacious">
              <Heading as="h1" style={{ fontSize: 36, letterSpacing: '-0.02em' }}>
                {title}
              </Heading>
              <Stack direction="vertical" gap="spacious">
                {sections.map((section) => (
                  <Stack key={section.title} direction="vertical" gap="condensed">
                    <Heading as="h2" style={{ fontSize: 18 }}>
                      {section.title}
                    </Heading>
                    {section.lines.map((line, i) => (
                      <Text
                        key={i}
                        style={{ color: 'var(--fgColor-muted)', lineHeight: 1.7 }}
                      >
                        {line}
                      </Text>
                    ))}
                  </Stack>
                ))}
              </Stack>
            </Stack>
          </div>
        </section>
      </main>
      <SiteFooter />
    </>
  )
}
