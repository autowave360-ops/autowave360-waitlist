import { FeatureGrid } from '@/components/ui'
import { AppPromo, CtaBanner, FaqSection, Hero, ServicesSection, TrustStrip } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { appPromo, faq, finalCta, hero, services, trust } from '@/data/home'
import { homeAudiences } from '@/data/pages'

export default function Home() {
  useDocumentTitle('Mechanics, towing and auto-engineering on demand')

  return (
    <>
      <Hero {...hero} />
      <TrustStrip {...trust} />
      <FeatureGrid {...homeAudiences} tone="muted" rounded />
      <ServicesSection {...services} />
      <AppPromo {...appPromo} />
      <FaqSection {...faq} />
      <CtaBanner {...finalCta} />
    </>
  )
}
