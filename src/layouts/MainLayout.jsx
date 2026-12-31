import { Outlet, useMatches } from 'react-router-dom'
import Header from '@/components/header/Header'
import Footer from '@/components/footer/Footer'

export default function MainLayout() {
  // Pages that open on a dark hero set `handle.darkHero`, so the header floats transparently over it.
  const overlayHeader = useMatches().some(({ handle }) => handle?.darkHero)

  return (
    <>
      <Header overlay={overlayHeader} />
      <main>
        <Outlet />
      </main>
      <Footer />
    </>
  )
}
