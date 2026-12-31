import { lazy } from 'react'
import { createBrowserRouter } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import MainLayout from '@/layouts/MainLayout'
import { ROUTES } from './paths'

const Home = lazy(() => import('@/pages/Home'))
const Services = lazy(() => import('@/pages/Services'))
const CarOwners = lazy(() => import('@/pages/CarOwners'))
const Mechanics = lazy(() => import('@/pages/Mechanics'))
const Learn = lazy(() => import('@/pages/Learn'))
const About = lazy(() => import('@/pages/About'))
const Faq = lazy(() => import('@/pages/Faq'))
const NotFound = lazy(() => import('@/pages/NotFound'))

const darkHero = { darkHero: true }

const routes = [
  {
    element: <RootLayout />,
    children: [
      {
        element: <MainLayout />,
        children: [
          { path: ROUTES.home, element: <Home />, handle: darkHero },
          { path: ROUTES.services, element: <Services />, handle: darkHero },
          { path: ROUTES.carOwners, element: <CarOwners />, handle: darkHero },
          { path: ROUTES.mechanics, element: <Mechanics />, handle: darkHero },
          { path: ROUTES.learn, element: <Learn />, handle: darkHero },
          { path: ROUTES.about, element: <About />, handle: darkHero },
          { path: ROUTES.faq, element: <Faq />, handle: darkHero },
          { path: '*', element: <NotFound /> },
        ],
      },
    ],
  },
]

export const routerFuture = {
  v7_startTransition: true,
  v7_relativeSplatPath: true,
  v7_fetcherPersist: true,
  v7_normalizeFormMethod: true,
  v7_partialHydration: true,
  v7_skipActionErrorRevalidation: true,
}

export const router = createBrowserRouter(routes, { future: routerFuture })

export { ROUTES }
