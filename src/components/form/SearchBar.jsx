import { useRef } from 'react'
import { Search, X } from 'lucide-react'

/** Large search field for dark backgrounds, with a button to clear it. */
export default function SearchBar({ label, placeholder, value, onChange, onSubmit }) {
  const inputRef = useRef(null)

  return (
    <form
      role="search"
      className="relative w-full max-w-[720px]"
      onSubmit={(event) => {
        event.preventDefault()
        onSubmit?.()
      }}
    >
      <Search
        size={24}
        className="pointer-events-none absolute top-1/2 left-7 -translate-y-1/2 text-gold-deep to-600:left-5"
        aria-hidden="true"
      />
      <input
        ref={inputRef}
        type="text"
        enterKeyHint="search"
        autoComplete="off"
        aria-label={label}
        placeholder={placeholder}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        className="h-19 w-full rounded-full bg-white pr-18 pl-17 text-[20px] text-ink shadow-lg ring-gold/50 transition-shadow outline-none placeholder:text-muted focus:ring-4 focus-visible:outline-none to-600:h-16 to-600:pr-14 to-600:pl-14 to-600:text-[17px]"
      />
      {value && (
        <button
          type="button"
          aria-label="Clear search"
          className="absolute top-1/2 right-5 grid size-10 -translate-y-1/2 place-items-center rounded-full text-muted transition-colors hover:bg-surface hover:text-ink to-600:right-3"
          onClick={() => {
            onChange('')
            inputRef.current?.focus()
          }}
        >
          <X size={20} aria-hidden="true" />
        </button>
      )}
    </form>
  )
}
