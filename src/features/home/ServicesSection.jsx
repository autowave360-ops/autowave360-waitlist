import { ArrowRight } from 'lucide-react'
import { ServiceCard } from '@/components/cards'
import { Button, CarouselArrows, CarouselTrack, Section } from '@/components/ui'
import { useCarousel } from '@/hooks'

export default function ServicesSection({ id, eyebrow, title, text, items, cta }) {
  const { trackRef, onScroll, scrollPage, atStart, atEnd } = useCarousel()

  const arrows = (
    <CarouselArrows atStart={atStart} atEnd={atEnd} onPrev={() => scrollPage(-1)} onNext={() => scrollPage(1)} />
  )

  return (
    <Section
      id={id}
      eyebrow={eyebrow}
      title={title}
      subtitle={text}
      action={arrows}
      tone="alt"
      spacing="py-28 to-760:py-18"
    >
      <CarouselTrack
        ref={trackRef}
        onScroll={onScroll}
        label={title}
        items={items}
        getKey={(item) => item.title}
        renderItem={(item) => <ServiceCard {...item} />}
      />

      <div className="mt-16 flex justify-center">
        <Button to={cta.to}>
          {cta.label} <ArrowRight size={16} />
        </Button>
      </div>
    </Section>
  )
}
