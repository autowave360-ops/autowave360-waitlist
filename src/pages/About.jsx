import { FeatureGrid, PageHero } from '@/components/ui'
import { CtaBanner, MissionSection } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { mission } from '@/data/home'
import { aboutPage } from '@/data/pages'

export default function About() {
  useDocumentTitle('About us')

  return (
    <>
      <PageHero {...aboutPage.hero} />
      <MissionSection {...mission} />
      <FeatureGrid {...aboutPage.markets} />
      <CtaBanner {...aboutPage.cta} />
    </>
  )
}
