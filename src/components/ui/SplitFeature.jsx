import { cn } from '@/utils/cn'
import Feature from './Feature'
import Section from './Section'

/**
 * Two-column section: copy, feature list and actions on one side, any media on the other.
 * @param {boolean} reverse puts the media on the left
 */
export default function SplitFeature({ id, title, text, features = [], media, actions, note, reverse, tone, rounded }) {
  return (
    <Section id={id} tone={tone} rounded={rounded}>
      <div className={'grid grid-cols-[1fr_1fr] items-center gap-16 to-860:grid-cols-[1fr] to-860:gap-10'}>
        <div>
          <h2 className="mb-8 text-[clamp(34px,4.2vw,48px)] leading-[1.3] font-medium text-ink-soft to-860:mb-5">
            {title}
          </h2>
          {text && <p className="mb-8 text-[18px] leading-[1.6] text-ink-soft">{text}</p>}

          {features.length > 0 && (
            <ul className="mb-9 grid gap-5">
              {features.map((feature) => (
                <li key={feature.title}>
                  <Feature {...feature} />
                </li>
              ))}
            </ul>
          )}

          {actions && <div className="flex flex-wrap items-center gap-4">{actions}</div>}
          {note && <p className="mt-5 text-[14px] text-muted">{note}</p>}
        </div>

        <div className={cn('min-w-0', reverse && '-order-1 to-860:order-0')}>{media}</div>
      </div>
    </Section>
  )
}
