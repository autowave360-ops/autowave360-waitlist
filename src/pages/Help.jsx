import { useMemo, useRef, useState } from 'react'
import { SearchBar } from '@/components/form'
import { Accordion, Button, PageHero, Section } from '@/components/ui'
import { useDocumentTitle } from '@/hooks'
import { helpPage, helpTopics } from '@/data/help'
import { cn } from '@/utils/cn'
import { searchHelp } from '@/utils/searchHelp'

const allItems = helpTopics.flatMap(({ items }) => items)

export default function Help() {
  useDocumentTitle('Help center')
  const [query, setQuery] = useState('')
  const [topicId, setTopicId] = useState(helpTopics[0].id)
  const answersRef = useRef(null)

  const searching = query.trim().length > 0
  const results = useMemo(() => searchHelp(allItems, query), [query])
  const topic = helpTopics.find(({ id }) => id === topicId)
  const { cta, ...contact } = helpPage.contact

  const showAnswers = () => answersRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' })

  const chooseTopic = (id) => {
    setTopicId(id)
    // On small screens the answers sit below the topics, out of sight.
    if (answersRef.current?.getBoundingClientRect().top > window.innerHeight * 0.6) showAnswers()
  }

  return (
    <>
      <PageHero {...helpPage.hero}>
        <SearchBar
          label={helpPage.search.label}
          placeholder={helpPage.search.placeholder}
          value={query}
          onChange={setQuery}
          onSubmit={showAnswers}
        />
        <div className="mt-6 flex flex-wrap items-center justify-center gap-2.5 text-[15px]">
          <span className="text-white/70">Popular:</span>
          {helpPage.search.popular.map((term) => (
            <button
              key={term}
              type="button"
              className="h-9 rounded-full border border-white/20 px-4 text-white/90 transition-colors hover:border-gold hover:text-gold"
              onClick={() => setQuery(term)}
            >
              {term}
            </button>
          ))}
        </div>
      </PageHero>

      <Section reveal={false}>
        {!searching && <TopicPicker selected={topicId} onSelect={chooseTopic} />}

        <div ref={answersRef} className="scroll-mt-6">
          <p className="sr-only" role="status">
            {searching && `${results.length} ${results.length === 1 ? 'result' : 'results'} for ${query}`}
          </p>

          {searching && results.length === 0 ? (
            <div className="py-10 text-center">
              <h2 className="text-[28px] font-medium">No results for “{query.trim()}”</h2>
              <p className="mt-3 text-[17px] text-muted">Try a different word, or browse the topics instead.</p>
              <Button variant="secondary" className="mt-6" onClick={() => setQuery('')}>
                Browse topics
              </Button>
            </div>
          ) : (
            <div className="rounded-xl bg-surface px-12 pt-10 pb-4 to-600:px-5 to-600:pt-7">
              <h2 className="text-[clamp(26px,3vw,34px)] leading-tight font-medium text-ink-soft">
                {searching ? `Results for “${query.trim()}”` : topic.title}
              </h2>
              <Accordion
                key={searching ? query : topicId}
                items={searching ? results : topic.items}
                defaultOpen={searching ? 0 : null}
              />
            </div>
          )}
        </div>
      </Section>

      <Section {...contact} action={<Button to={cta.to}>{cta.label}</Button>} tone="muted" rounded />
    </>
  )
}

function TopicPicker({ selected, onSelect }) {
  return (
    <ul className="mb-10 grid grid-cols-5 gap-4 to-960:grid-cols-3 to-600:grid-cols-1 to-600:gap-3" aria-label="Topics">
      {helpTopics.map(({ id, icon: Icon, title, text }) => {
        const active = id === selected

        return (
          <li key={id}>
            <button
              type="button"
              aria-pressed={active}
              onClick={() => onSelect(id)}
              className={cn(
                'flex h-full w-full flex-col items-start gap-4 rounded-lg border p-5 text-left transition-colors to-600:flex-row to-600:items-center to-600:p-4',
                active ? 'border-gold bg-gold/10' : 'border-line hover:border-gold',
              )}
            >
              <span className="grid size-11 shrink-0 place-items-center rounded-md bg-gold/18 text-gold-deep">
                <Icon size={20} strokeWidth={1.8} aria-hidden="true" />
              </span>
              <span>
                <span className="block text-[16px] font-semibold">{title}</span>
                <span className="mt-0.5 block text-[14px] leading-snug text-muted">{text}</span>
              </span>
            </button>
          </li>
        )
      })}
    </ul>
  )
}
