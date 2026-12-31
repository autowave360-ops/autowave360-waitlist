import { lazy } from 'react'
import { createBrowserRouter, Navigate } from 'react-router-dom'
import RootLayout from '@/layouts/RootLayout'
import MainLayout from '@/layouts/MainLayout'
import { ROUTES, servicePath } from './paths'

const Home = lazy(() => import('@/pages/Home'))
const Services = lazy(() => import('@/pages/Services'))
const ServiceDetail = lazy(() => import('@/pages/ServiceDetail'))
const CarOwners = lazy(() => import('@/pages/CarOwners'))
const Mechanics = lazy(() => import('@/pages/Mechanics'))
const Learn = lazy(() => import('@/pages/Learn'))
const About = lazy(() => import('@/pages/About'))
const UseCases = lazy(() => import('@/pages/UseCases'))
const Pricing = lazy(() => import('@/pages/Pricing'))
const Blog = lazy(() => import('@/pages/Blog'))
const BlogPost = lazy(() => import('@/pages/BlogPost'))
const Help = lazy(() => import('@/pages/Help'))
const Contact = lazy(() => import('@/pages/Contact'))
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
          { path: servicePath(':id'), element: <ServiceDetail />, handle: darkHero },
          { path: ROUTES.carOwners, element: <CarOwners />, handle: darkHero },
          { path: ROUTES.mechanics, element: <Mechanics />, handle: darkHero },
          { path: ROUTES.learn, element: <Learn />, handle: darkHero },
          { path: ROUTES.about, element: <About />, handle: darkHero },
          { path: ROUTES.useCases, element: <UseCases />, handle: darkHero },
          { path: ROUTES.pricing, element: <Pricing />, handle: darkHero },
          { path: ROUTES.blog, element: <Blog />, handle: darkHero },
          { path: `${ROUTES.blog}/:slug`, element: <BlogPost />, handle: darkHero },
          { path: ROUTES.help, element: <Help />, handle: darkHero },
          { path: ROUTES.contact, element: <Contact />, handle: darkHero },
          // The FAQ used to be its own page.
          { path: '/faq', element: <Navigate to={ROUTES.faq} replace />, handle: darkHero },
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
