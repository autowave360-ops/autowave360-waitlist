import { FeatureGrid, PageHero } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { finalCta } from '@/data/home'
import { useCasesPage } from '@/data/useCases'

export default function UseCases() {
  useDocumentTitle('Use cases')

  return (
    <>
      <PageHero {...useCasesPage.hero} />
      {useCasesPage.groups.map((group, index) => (
        <FeatureGrid key={group.title} {...group} tone={index % 2 ? 'muted' : 'default'} rounded />
      ))}
      <CtaBanner {...finalCta} />
    </>
  )
}
