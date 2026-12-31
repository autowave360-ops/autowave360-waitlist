import { Suspense } from 'react'
import { Outlet, ScrollRestoration } from 'react-router-dom'
import { WaitlistProvider } from '@/features/waitlist'

export default function RootLayout() {
  return (
    <WaitlistProvider>
      <ScrollRestoration />
      <Suspense fallback={null}>
        <Outlet />
      </Suspense>
    </WaitlistProvider>
  )
}
