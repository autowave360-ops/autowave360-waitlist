import { RouterProvider } from 'react-router-dom'
import { router, routerFuture } from '@/router'

export default function App() {
  return <RouterProvider router={router} future={routerFuture} />
}
