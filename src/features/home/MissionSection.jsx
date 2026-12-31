import { Button, Stat } from '@/components/ui'
import { useReveal } from '@/hooks'
import './MissionSection.css'

export default function MissionSection({ id, title, text, cta, tagline, stats }) {
  const ref = useReveal()

  return (
    <section id={id} className="mission">
      <div ref={ref} className="mission__inner reveal">
        <div className="mission__body">
          <h2 className="mission__title">{title}</h2>
          <p className="mission__text">{text}</p>
          <Button href={cta.href}>{cta.label}</Button>
        </div>

        <div className="mission__panel">
          <blockquote className="mission__tagline">{tagline}</blockquote>
          <div className="mission__stats">
            {stats.map((stat) => (
              <Stat key={stat.label} {...stat} />
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
