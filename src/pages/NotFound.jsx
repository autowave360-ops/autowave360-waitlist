import { Button } from '@/components/ui'
import { useDocumentTitle } from '@/hooks'
import { ROUTES } from '@/router/paths'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <section className="flex animate-[rise_0.6s_var(--ease-soft)_both] flex-col items-center gap-4 py-30 text-center page">
      <p className="text-[96px] leading-none font-extrabold tracking-[-0.05em] text-brand">404</p>
      <h1 className="text-[32px] font-bold tracking-[-0.02em]">We can't find that page</h1>
      <p className="mb-4 text-muted">The link may be broken, or the page may have moved.</p>
      <Button size="lg" to={ROUTES.home}>
        Back to home
      </Button>
    </section>
  )
}
