import { ServiceCard } from '@/components/cards'
import { PageHero, Section } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { services } from '@/data/home'
import { servicesPage } from '@/data/pages'

export default function Services() {
  useDocumentTitle('Services')

  return (
    <>
      <PageHero {...servicesPage.hero} />
      {/* The grid is very tall on phones, so it skips the reveal, which waits for 12% to be visible. */}
      <Section reveal={false}>
        <h2 className="sr-only">All services</h2>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-5">
          {services.items.map((item) => (
            <li key={item.title}>
              <ServiceCard {...item} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner {...servicesPage.cta} />
    </>
  )
}
