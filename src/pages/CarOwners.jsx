import { PageHero, SplitFeature } from '@/components/ui'
import { CtaBanner, DriversSection } from '@/features/home'
import { VerificationCard } from '@/features/home/screens'
import { useDocumentTitle } from '@/hooks'
import { drivers, safety } from '@/data/home'
import { carOwnersPage } from '@/data/pages'

export default function CarOwners() {
  useDocumentTitle('For car owners')
  const { checks, ...safetyContent } = safety

  return (
    <>
      <PageHero {...carOwnersPage.hero} />
      <DriversSection {...drivers} />
      <SplitFeature {...safetyContent} reverse media={<VerificationCard checks={checks} />} />
      <CtaBanner {...carOwnersPage.cta} />
    </>
  )
}
