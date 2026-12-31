import { cn } from '@/utils/cn'
import StatusPill from './StatusPill'
import './DataTable.css'

/**
 * Card-style table.
 * Column `type` controls rendering:
 *   'title'  -> value is { title, subtitle, icon }
 *   'status' -> value is { label, tone } rendered as a StatusPill
 *   default  -> plain text
 * @param {Array<{key: string, label: string, type?: 'title'|'status'}>} columns
 */
export default function DataTable({ columns, rows, label, className }) {
  return (
    <div className={cn('data-table', className)}>
      <table aria-label={label}>
        <thead>
          <tr>
            {columns.map(({ key, label: heading }) => (
              <th key={key} scope="col">
                {heading}
              </th>
            ))}
          </tr>
        </thead>
        <tbody>
          {rows.map((row, index) => (
            <tr key={index}>
              {columns.map((column) => (
                <td key={column.key}>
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
      <span className="data-table__title">
        {Icon && (
          <span className="data-table__icon" aria-hidden="true">
            <Icon size={18} />
          </span>
        )}
        <span>
          <strong>{title}</strong>
          {subtitle && <small>{subtitle}</small>}
        </span>
      </span>
    )
  }

  return value
}
