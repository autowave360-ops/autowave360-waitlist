import { Button } from '@/components/ui'
import { useDocumentTitle } from '@/hooks'
import { ROUTES } from '@/router/paths'
import './NotFound.css'

export default function NotFound() {
  useDocumentTitle('Page not found')

  return (
    <section className="not-found container">
      <p className="not-found__code">404</p>
      <h1 className="not-found__title">We can't find that page</h1>
      <p className="not-found__text">The link may be broken, or the page may have moved.</p>
      <Button size="lg" to={ROUTES.home}>
        Back to home
      </Button>
    </section>
  )
}
