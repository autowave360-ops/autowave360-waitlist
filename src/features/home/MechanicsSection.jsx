import { DataTable, Section } from '@/components/ui'
import { WaitlistButton } from '@/features/waitlist'

// Sits over the previous table, shifted right.
const OVERLAPPING =
  'relative -mt-[150px] -mr-30 ml-40 shadow-lg! to-1100:-mt-30 to-1100:mr-0 to-1100:ml-20 to-700:mt-0 to-700:ml-0'

export default function MechanicsSection({ id, title, text, tables, cta }) {
  return (
    <div className="relative overflow-hidden">
      <svg
        className="pointer-events-none absolute top-0 left-0 h-[600px] w-40 stroke-black/14 stroke-1 to-700:hidden"
        viewBox="0 0 160 600"
        fill="none"
        aria-hidden="true"
      >
        {Array.from({ length: 14 }, (_, index) => (
          <path
            key={index}
            d={`M${-40 + index * 6} 0 C ${160 - index * 4} 200, ${-60 + index * 8} 380, ${110 - index * 3} 600`}
          />
        ))}
      </svg>

      <Section id={id} title={title} subtitle={text} align="center">
        <div className="relative pr-30 [--table-min-width:600px] to-1100:pr-0 to-700:grid to-700:gap-4">
          {tables.map((table, index) => (
            <DataTable key={table.label} {...table} className={index > 0 ? OVERLAPPING : undefined} />
          ))}
        </div>

        <div className="mt-14 flex justify-center">
          <WaitlistButton size="lg" prefill={cta.prefill}>
            {cta.label}
          </WaitlistButton>
        </div>
      </Section>
    </div>
  )
}
