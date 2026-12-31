import { Link } from 'react-router-dom'
import { ROUTES } from '@/router/paths'

/** Blog post preview. The whole card links to the post. */
export default function PostCard({ slug, category, icon: Icon, title, excerpt }) {
  return (
    <Link to={`${ROUTES.blog}/${slug}`} className="group flex h-full flex-col">
      <span className="grid aspect-[16/10] place-items-center rounded-xl bg-service text-gold">
        <Icon
          size={72}
          strokeWidth={1}
          className="transition-transform duration-300 ease-soft group-hover:scale-105"
          aria-hidden="true"
        />
      </span>
      <p className="mt-5 text-[14px] font-semibold text-gold-deep">{category}</p>
      <h2 className="mt-1.5 text-[22px] leading-snug font-semibold underline-offset-4 group-hover:underline">{title}</h2>
      <p className="mt-2 text-[15px] leading-[1.6] text-muted">{excerpt}</p>
    </Link>
  )
}
