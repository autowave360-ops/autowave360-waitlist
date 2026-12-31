import { ServiceCard } from '@/components/cards'
import { PageHero, Section } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { services } from '@/data/home'
import { servicesPage } from '@/data/pages'
import './Services.css'

export default function Services() {
  useDocumentTitle('Services')

  return (
    <>
      <PageHero {...servicesPage.hero} />
      {/* The grid is very tall on phones, so it skips the reveal, which waits for 12% to be visible. */}
      <Section reveal={false}>
        <h2 className="visually-hidden">All services</h2>
        <ul className="services-grid">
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
