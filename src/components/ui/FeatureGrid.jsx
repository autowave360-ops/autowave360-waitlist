import { ArrowRight } from 'lucide-react'
import Feature from './Feature'
import LinkOrButton from './LinkOrButton'
import Section from './Section'
import './FeatureGrid.css'

/**
 * Section with a row of stacked features.
 * @param {Array<{icon, title: string, text: string, link?: {label: string, to?: string, href?: string}}>} items
 */
export default function FeatureGrid({ items, ...sectionProps }) {
  return (
    <Section {...sectionProps}>
      <ul className="feature-grid">
        {items.map(({ link, ...feature }) => (
          <li key={feature.title} className="feature-grid__item">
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
    <LinkOrButton className="feature-grid__link" {...link}>
      {label} <ArrowRight size={16} aria-hidden="true" />
    </LinkOrButton>
  )
}
