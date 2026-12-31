import { PostCard } from '@/components/cards'
import { PageHero, Section } from '@/components/ui'
import { CtaBanner } from '@/features/home'
import { useDocumentTitle } from '@/hooks'
import { finalCta } from '@/data/home'
import { blogPage, posts } from '@/data/posts'

export default function Blog() {
  useDocumentTitle('Blog')

  return (
    <>
      <PageHero {...blogPage.hero} />
      <Section reveal={false}>
        <ul className="grid grid-cols-[repeat(auto-fill,minmax(min(280px,100%),1fr))] gap-x-6 gap-y-12">
          {posts.map((post) => (
            <li key={post.slug}>
              <PostCard {...post} />
            </li>
          ))}
        </ul>
      </Section>
      <CtaBanner {...finalCta} />
    </>
  )
}
