export const ROUTES = {
  home: '/',
  services: '/services',
  carOwners: '/car-owners',
  mechanics: '/mechanics',
  learn: '/learn',
  about: '/about',
  useCases: '/use-cases',
  pricing: '/pricing',
  blog: '/blog',
  help: '/help',
  contact: '/contact',
  // A section of the homepage
  faq: '/#faq',
}

export const servicePath = (id) => `${ROUTES.services}/${id}`

export const CONTACT_TOPIC_QUERY = 'topic'

/** Topics are listed in data/contact.js. */
export const contactPath = (topic) => `${ROUTES.contact}?${CONTACT_TOPIC_QUERY}=${topic}`

// Any page URL with ?join (or ?join=mechanic) opens the waitlist, so invite links can be shared.
export const WAITLIST_QUERY = 'join'
