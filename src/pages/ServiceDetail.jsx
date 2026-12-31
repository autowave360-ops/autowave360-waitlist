import { Navigate, useParams } from 'react-router-dom'
import { ServiceCard } from '@/components/cards'
import { Button, FeatureGrid, PageHero, Section } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { finalCta } from '@/data/home'
import { serviceItems } from '@/data/services'
import { ROUTES } from '@/router/paths'

const RELATED_COUNT = 3

// The next services in the list, wrapping round at the end.
const relatedTo = (service) => {
  const index = serviceItems.indexOf(service)
  return [...serviceItems.slice(index + 1), ...serviceItems.slice(0, index)].slice(0, RELATED_COUNT)
}

export default function ServiceDetail() {
  const { id } = useParams()
  const service = serviceItems.find((item) => item.id === id)
  useDocumentTitle(service?.title ?? 'Services')

  if (!service) return <Navigate to={ROUTES.services} replace />
  if (!service.features) return <Navigate to={service.to} replace />

  const { title, text, headline, features, cta } = service

  return (
    <>
      <PageHero title={headline} text={text} />
      <FeatureGrid title={title} items={features} />

      <Section title="More services" tone="muted" rounded reveal={false}>
        <ul className="grid grid-cols-3 gap-5 to-860:grid-cols-1">
          {relatedTo(service).map((item) => (
            <li key={item.id}>
              <ServiceCard {...item} />
            </li>
          ))}
        </ul>
      </Section>

      {cta.to ? (
        <Section
          title="Let's work together"
          subtitle="Tell us what you need and our team will get back to you."
          action={<Button to={cta.to}>{cta.label}</Button>}
        />
      ) : (
        <CtaBanner {...finalCta} cta={cta} />
      )}
    </>
  )
}
