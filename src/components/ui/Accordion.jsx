import { useId, useState } from 'react'
import { Plus } from 'lucide-react'
import { cn } from '@/utils/cn'

/** One-open-at-a-time disclosure list. @param {Array<{title: string, content: string}>} items */
export default function Accordion({ items, defaultOpen = null }) {
  const [openIndex, setOpenIndex] = useState(defaultOpen)
  const baseId = useId()

  return (
    <div>
      {items.map(({ title, content }, index) => {
        const open = openIndex === index
        const panelId = `${baseId}-panel-${index}`

        return (
          <div key={title} className="border-b border-line last:border-b-0">
            <h3>
              <button
                type="button"
                className="flex w-full items-center justify-between gap-6 py-9 text-left font-body text-[18px] font-medium text-black to-760:py-6 to-760:text-[16px]"
                aria-expanded={open}
                aria-controls={panelId}
                onClick={() => setOpenIndex(open ? null : index)}
              >
                {title}
                <Plus
                  size={22}
                  className={cn('shrink-0 transition-transform duration-300 ease-soft', open && 'rotate-45')}
                  aria-hidden="true"
                />
              </button>
            </h3>
            {/* Animates height smoothly without measuring content. */}
            <div
              id={panelId}
              className={cn(
                'grid transition-[grid-template-rows] duration-350 ease-soft',
                open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]',
              )}
              role="region"
              aria-hidden={!open}
            >
              <div className="overflow-hidden">
                <p className="mb-8 rounded-lg bg-white p-6 text-[17px] leading-[1.65] text-ink-soft to-760:text-[15px]">
                  {content}
                </p>
              </div>
            </div>
          </div>
        )
      })}
    </div>
  )
}
