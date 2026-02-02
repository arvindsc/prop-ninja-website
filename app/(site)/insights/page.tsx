import { Suspense } from 'react'
import { getPayloadClient } from '@/lib/payload'
import { PostCard } from '@/components/PostCard'
import { FilterBar } from '@/components/FilterBar'
import { NewsletterCTA } from '@/components/NewsletterCTA'
import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Insights',
  description:
    'Data-driven property insights, suburb analysis, and investment frameworks for Australian property investors. Updated daily.',
  path: '/insights',
})

export const revalidate = 60

interface Props {
  searchParams: Promise<{
    category?: string
    tag?: string
    state?: string
    sort?: string
    page?: string
  }>
}

export default async function InsightsPage({ searchParams }: Props) {
  const params = await searchParams
  const currentPage = Number(params.page) || 1
  const limit = 12

  let posts: any[] = []
  let totalPages = 1
  let categories: any[] = []
  let tags: any[] = []

  try {
    const payload = await getPayloadClient()

    const where: any = { status: { equals: 'published' } }
    if (params.category) {
      const cat = await payload.find({
        collection: 'categories',
        where: { slug: { equals: params.category } },
        limit: 1,
      })
      if (cat.docs[0]) where.category = { equals: cat.docs[0].id }
    }
    if (params.tag) {
      const tag = await payload.find({
        collection: 'tags',
        where: { slug: { equals: params.tag } },
        limit: 1,
      })
      if (tag.docs[0]) where.tags = { contains: tag.docs[0].id }
    }

    let sort = '-publishedAt'
    if (params.sort === 'oldest') sort = 'publishedAt'
    if (params.sort === 'featured') sort = '-featured'

    const postsResult = await payload.find({
      collection: 'posts',
      where,
      sort,
      limit,
      page: currentPage,
      depth: 1,
    })
    posts = postsResult.docs
    totalPages = postsResult.totalPages

    const catsResult = await payload.find({ collection: 'categories', limit: 50 })
    categories = catsResult.docs

    const tagsResult = await payload.find({ collection: 'tags', limit: 100 })
    tags = tagsResult.docs
  } catch {
    // CMS not connected
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Insights</h1>
          <p className="mt-2 text-slate-600">
            Data-driven property analysis, suburb spotlights, and investment frameworks. Updated daily.
          </p>
        </div>

        <Suspense fallback={<div className="h-12" />}>
          <div className="mb-8">
            <FilterBar
              categories={categories.map((c: any) => ({ label: c.title, value: c.slug }))}
              tags={tags.map((t: any) => ({ label: t.title, value: t.slug }))}
            />
          </div>
        </Suspense>

        {posts.length > 0 ? (
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.map((post: any) => (
              <PostCard
                key={post.id}
                title={post.title}
                slug={post.slug}
                excerpt={post.excerpt}
                category={typeof post.category === 'object' ? post.category?.title : undefined}
                tags={
                  post.tags?.map((t: any) => (typeof t === 'object' ? t.title : '')) || []
                }
                publishedAt={post.publishedAt}
                readingTime={post.readingTime}
                featured={post.featured}
              />
            ))}
          </div>
        ) : (
          <div className="rounded-xl border border-dashed border-slate-300 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-700">No posts yet</h3>
            <p className="mt-2 text-sm text-slate-500">
              Content will appear here once posts are published in the CMS.
            </p>
          </div>
        )}

        {/* Pagination */}
        {totalPages > 1 && (
          <div className="mt-12 flex justify-center gap-2">
            {Array.from({ length: totalPages }, (_, i) => i + 1).map((page) => (
              <a
                key={page}
                href={`/insights?${new URLSearchParams({
                  ...params,
                  page: String(page),
                }).toString()}`}
                className={`rounded-lg px-4 py-2 text-sm font-medium transition-colors ${
                  page === currentPage
                    ? 'bg-emerald-600 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200'
                }`}
              >
                {page}
              </a>
            ))}
          </div>
        )}

        <div className="mt-16">
          <NewsletterCTA source="insights" />
        </div>
      </div>
    </div>
  )
}
