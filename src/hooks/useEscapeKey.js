import { useEffect } from 'react'

export default function useEscapeKey(onEscape, enabled = true) {
  useEffect(() => {
    if (!enabled) return

    const onKeyDown = (event) => {
      if (event.key === 'Escape') onEscape()
    }

    window.addEventListener('keydown', onKeyDown)
    return () => window.removeEventListener('keydown', onKeyDown)
  }, [onEscape, enabled])
}
