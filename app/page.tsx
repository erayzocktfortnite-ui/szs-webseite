import { SiteHeader } from '@/components/site/site-header'
import { Hero } from '@/components/site/hero'
import { Services } from '@/components/site/services'
import { AboutContact } from '@/components/site/about-contact'
import { SiteFooter } from '@/components/site/site-footer'
import { Reveal } from '@/components/site/reveal'

export default function Page() {
  return (
    <>
      <SiteHeader />
      <main>
        <Hero />
        <Reveal>
          <Services />
        </Reveal>
        <Reveal>
          <AboutContact />
        </Reveal>
      </main>
      <Reveal>
        <SiteFooter />
      </Reveal>
    </>
  )
}
