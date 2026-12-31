import { cn } from '@/utils/cn'
import StatusPill from './StatusPill'

/**
 * Card-style table.
 * Column `type` controls rendering:
 *   'title'  -> value is { title, subtitle, icon }
 *   'status' -> value is { label, tone } rendered as a StatusPill
 *   default  -> plain text
 * Set the --table-min-width variable where a table should scroll sideways rather than squeeze.
 * @param {Array<{key: string, label: string, type?: 'title'|'status'}>} columns
 */
export default function DataTable({ columns, rows, label, className }) {
  return (
    <div className={cn('overflow-x-auto rounded-lg border border-line bg-white px-2 pt-1 pb-2 shadow-card', className)}>
      <table className="w-full min-w-[var(--table-min-width,0)] border-collapse" aria-label={label}>
        <thead>
          <tr>
            {columns.map(({ key, label: heading }) => (
              <th
                key={key}
                scope="col"
                className="border-b border-line px-3 pt-4.5 pb-3.5 text-left text-[12px] font-semibold tracking-[0.04em] text-ink-soft uppercase"
              >
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index} className="group">
              {columns.map((column) => (
                <td
                  key={column.key}
                  className="border-b border-line px-3 py-4 text-[14px] text-ink-soft group-last:border-b-0"
                >
                  <Cell type={column.type} value={row[column.key]} />
                </td>
              ))}
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  )
}

function Cell({ type, value }) {
  if (type === 'status') return <StatusPill tone={value.tone}>{value.label}</StatusPill>

  if (type === 'title') {
    const { icon: Icon, title, subtitle } = value
    return (
      <span className="flex items-center gap-3">
        {Icon && (
          <span
            className="grid size-11 shrink-0 place-items-center rounded-full bg-black text-white"
            aria-hidden="true"
          >
            <Icon size={18} />
          </span>
        )}
        <span>
          <strong className="block text-[15px] font-semibold text-ink">{title}</strong>
          {subtitle && <small className="text-[13px] text-muted">{subtitle}</small>}
        </span>
      </span>
    )
  }

  return value
}
