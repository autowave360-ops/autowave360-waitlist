import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/utils/cn'
import './Accordion.css'

/** One-open-at-a-time disclosure list. @param {Array<{title: string, content: string}>} items */
export default function Accordion({ items, defaultOpen = null }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div className="accordion">
      {items.map(({ title, content }, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={title} className={cn('accordion__item', open && 'accordion__item--open')}>
            <h3>
              <button
                type="button"
                className="accordion__trigger"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {title}
                <Plus size={22} className="accordion__icon" aria-hidden="true" />
              </button>
            </h3>
            <div id={panelId} className="accordion__panel" role="region" aria-hidden={!open}>
              <div className="accordion__content">
                <p>{content}</p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
