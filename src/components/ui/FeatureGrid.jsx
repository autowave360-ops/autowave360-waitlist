import { ArrowRight } from 'lucide-react'
import Feature from './Feature'
import LinkOrButton from './LinkOrButton'
import Section from './Section'

/**
 * Section with a row of stacked features.
 * @param {Array<{icon, title: string, text: string, link?: {label: string, to?: string, href?: string}}>} items
 */
export default function FeatureGrid({ items, ...sectionProps }) {
  return (
    <Section {...sectionProps}>
      <ul className="grid grid-cols-[repeat(auto-fit,minmax(min(220px,100%),1fr))] gap-x-8 gap-y-10">
        {items.map(({ link, ...feature }) => (
          <li key={feature.title} className="flex flex-col items-start gap-4">
            <Feature {...feature} variant="stacked" />
            {link && <GridLink {...link} />}
          </li>
        ))}
      </ul>
    </Section>
  )
}

function GridLink({ label, ...link }) {
  return (
    <LinkOrButton
      className="group mt-auto inline-flex items-center gap-1.5 font-semibold underline underline-offset-4"
      {...link}
    >
      {label}{' '}
      <ArrowRight
        size={16}
        className="transition-transform ease-soft group-hover:translate-x-[3px]"
        aria-hidden="true"
      />
    </LinkOrButton>
  )
}
