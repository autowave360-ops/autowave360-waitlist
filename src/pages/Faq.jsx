import { Button, PageHero, Section } from '@/components/ui'
import { FaqSection } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { faq } from '@/data/home'
import { faqPage } from '@/data/pages'

export default function Faq() {
  useDocumentTitle('Frequently asked questions')
  const { cta, ...contact } = faqPage.contact

  return (
    <>
      <PageHero {...faqPage.hero} />
      <FaqSection {...faq} />
      <Section {...contact} action={<Button href={cta.href}>{cta.label}</Button>} tone="muted" rounded />
    </>
  )
}
