import { SplitFeature } from '@/components/ui'
import BookingCard from './BookingCard'

export default function DriversSection({ card, ...content }) {
  return <SplitFeature {...content} tone="muted" rounded media={<BookingCard {...card} />} />
}
