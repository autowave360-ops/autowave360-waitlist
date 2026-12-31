import { FeatureGrid, PageHero } from '@/components/ui'
import { CtaBanner, MechanicsSection } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { mechanics } from '@/data/home'
import { mechanicsPage } from '@/data/pages'

export default function Mechanics() {
  useDocumentTitle('For mechanics')

  return (
    <>
      <PageHero {...mechanicsPage.hero} />
      <MechanicsSection {...mechanics} />
      <FeatureGrid {...mechanicsPage.steps} tone="muted" rounded />
      <CtaBanner {...mechanicsPage.cta} />
    </>
  )
}
