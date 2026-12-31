import { DataTable, Section } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'
import './MechanicsSection.css'

export default function MechanicsSection({ id, title, text, tables, cta }) {
  return (
    <div className="mechanics">
      <svg className="mechanics__lines" viewBox="0 0 160 600" fill="none" aria-hidden="true">
        {Array.from({ length: 14 }, (_, index) => (
          <path key={index} d={`M${-40 + index * 6} 0 C ${160 - index * 4} 200, ${-60 + index * 8} 380, ${110 - index * 3} 600`} />
        ))}
      </svg>

      <Section id={id} title={title} subtitle={text} align="center">
        <div className="mechanics__tables">
          {tables.map((table) => (
            <DataTable key={table.label} {...table} />
          ))}
        </div>

        <div className="mechanics__actions">
          <WaitlistButton size="lg" prefill={cta.prefill}>
            {cta.label}
          </WaitlistButton>
        </div>
      </Section>
    </div>
  )
}
