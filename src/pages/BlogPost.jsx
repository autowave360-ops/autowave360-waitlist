import { ArrowLeft } from 'lucide-react'
import { Link, Navigate, useParams } from 'react-router-dom'
import { PostCard } from '@/components/cards'
import { PageHero, Section } from '@/components/ui'
import { useDocumentTitle } from '@/hooks'
import { posts } from '@/data/posts'
import { ROUTES } from '@/router/paths'

export default function BlogPost() {
  const { slug } = useParams()
  const post = posts.find((candidate) => candidate.slug === slug)
  useDocumentTitle(post?.title ?? 'Blog')

  if (!post) return <Navigate to={ROUTES.blog} replace />

  return (
    <>
      <PageHero title={post.title} text={post.excerpt} />

      <article className="page max-w-[720px] py-20 to-760:py-14">
        <Link
          to={ROUTES.blog}
          className="mb-10 inline-flex items-center gap-1.5 text-[15px] font-semibold text-muted transition-colors hover:text-ink"
        >
          <ArrowLeft size={18} aria-hidden="true" /> All posts
        </Link>

        {post.sections.map(({ heading, text, list }) => (
          <section key={heading} className="mb-10 last:mb-0">
            <h2 className="mb-3 text-[26px] leading-tight font-semibold">{heading}</h2>
            {text && <p className="text-[18px] leading-[1.7] text-ink-soft">{text}</p>}
            {list && (
              <ul className="mt-4 grid list-disc gap-2.5 pl-5 text-[18px] leading-[1.6] text-ink-soft marker:text-gold">
                {list.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            )}
          </section>
        ))}
      </article>

      <Section title="Keep reading" tone="muted" rounded>
        <ul className="grid grid-cols-2 gap-6 to-600:grid-cols-1 to-600:gap-12">
          {posts
            .filter((other) => other !== post)
            .slice(0, 2)
            .map((other) => (
              <li key={other.slug}>
                <PostCard {...other} />
              </li>
            ))}
        </ul>
      </Section>
    </>
  )
}
