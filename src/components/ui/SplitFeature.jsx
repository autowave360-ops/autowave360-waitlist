import { cn } from '@/utils/cn'
import Feature from './Feature'
import Section from './Section'
import './SplitFeature.css'

/**
 * Two-column section: copy, feature list and actions on one side, any media on the other.
 * @param {boolean} reverse puts the media on the left
 */
export default function SplitFeature({ id, title, text, features = [], media, actions, note, reverse, tone, rounded }) {
  return (
    <Section id={id} tone={tone} rounded={rounded}>
      <div className={cn('split-feature', reverse && 'split-feature--reverse')}>
        <div className="split-feature__body">
          <h2 className="split-feature__title">{title}</h2>
          {text && <p className="split-feature__text">{text}</p>}

          {features.length > 0 && (
            <ul className="split-feature__features">
              {features.map((feature) => (
                <li key={feature.title}>
                  <Feature {...feature} />
                </li>
              ))}
            </ul>
          )}

          {actions && <div className="split-feature__actions">{actions}</div>}
          {note && <p className="split-feature__note">{note}</p>}
        </div>

        <div className="split-feature__media">{media}</div>
      </div>
    </Section>
  )
}
