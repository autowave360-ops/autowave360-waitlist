import { DataTable, FeatureGrid, PageHero, SplitFeature } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { WaitlistButton } from '@/features/waitlist'
import { useDocumentTitle } from '@/hooks'
import { learn } from '@/data/home'
import { learnPage } from '@/data/pages'

export default function Learn() {
  useDocumentTitle('Autowave Learn')
  const { cta, table, ...content } = learn

  return (
    <>
      <PageHero {...learnPage.hero} />
      <SplitFeature
        {...content}
        media={<DataTable {...table} />}
        actions={<WaitlistButton prefill={cta.prefill}>{cta.label}</WaitlistButton>}
      />
      <FeatureGrid {...learnPage.audiences} tone="muted" rounded />
      <CtaBanner {...learnPage.cta} />
    </>
  )
}
