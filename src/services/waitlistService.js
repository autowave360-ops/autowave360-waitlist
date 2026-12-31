const MOCK_LATENCY_MS = 900

/**
 * Adds someone to the waitlist.
 * Mocked for now: replace the body with a real request, e.g.
 *   const response = await fetch('/api/waitlist', { method: 'POST', body: JSON.stringify(entry) })
 */
export async function joinWaitlist(entry) {
  await new Promise((resolve) => setTimeout(resolve, MOCK_LATENCY_MS))
  return { ...entry, joinedAt: new Date().toISOString() }
}
