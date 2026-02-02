import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { generateSEO, generateArticleSchema, generateBreadcrumbSchema } from '@/lib/seo'
import { NewsletterCTA } from '@/components/NewsletterCTA'
import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'

interface Props {
  params: Promise<{ slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug }, status: { equals: 'published' } },
      limit: 1,
      depth: 1,
    })
    const post = result.docs[0]
    if (!post) return {}

    return generateSEO({
      title: post.seo?.metaTitle || post.title,
      description: post.seo?.metaDescription || post.excerpt,
      path: `/insights/${slug}`,
      type: 'article',
      publishedAt: post.publishedAt,
      author: typeof post.author === 'object' ? post.author.name : undefined,
    })
  } catch {
    return {}
  }
}

export default async function PostPage({ params }: Props) {
  const { slug } = await params
  let post: any = null

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'posts',
      where: { slug: { equals: slug }, status: { equals: 'published' } },
      limit: 1,
      depth: 2,
    })
    post = result.docs[0]
  } catch {
    // CMS not connected
  }

  if (!post) notFound()

  const author = typeof post.author === 'object' ? post.author : null
  const category = typeof post.category === 'object' ? post.category : null
  const tags = post.tags?.filter((t: any) => typeof t === 'object') || []

  const articleSchema = generateArticleSchema({
    title: post.title,
    description: post.excerpt,
    url: `${SITE_URL}/insights/${slug}`,
    publishedAt: post.publishedAt,
    author: author?.name || 'PropNinja',
  })

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Insights', url: `${SITE_URL}/insights` },
    { name: post.title, url: `${SITE_URL}/insights/${slug}` },
  ])

  const publishDate = new Date(post.publishedAt).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(articleSchema) }}
      />
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <article className="py-12 md:py-16">
        <div className="container-site">
          <div className="mx-auto max-w-3xl">
            {/* Breadcrumbs */}
            <nav className="mb-6 text-sm text-slate-500">
              <Link href="/" className="hover:text-emerald-600">Home</Link>
              <span className="mx-2">/</span>
              <Link href="/insights" className="hover:text-emerald-600">Insights</Link>
              {category && (
                <>
                  <span className="mx-2">/</span>
                  <Link href={`/insights?category=${category.slug}`} className="hover:text-emerald-600">
                    {category.title}
                  </Link>
                </>
              )}
            </nav>

            {/* Header */}
            <header>
              {category && (
                <span className="mb-3 inline-block rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
                  {category.title}
                </span>
              )}
              <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
                {post.title}
              </h1>
              <p className="mt-4 text-lg text-slate-600">{post.excerpt}</p>

              <div className="mt-6 flex items-center gap-4 border-b border-slate-200 pb-6">
                {author && (
                  <div>
                    <p className="text-sm font-semibold text-slate-900">{author.name}</p>
                  </div>
                )}
                <div className="flex items-center gap-3 text-sm text-slate-500">
                  <time dateTime={post.publishedAt}>{publishDate}</time>
                  {post.readingTime && <span>&middot; {post.readingTime} min read</span>}
                </div>
              </div>
            </header>

            {/* Content */}
            <div className="prose-ninja mt-8">
              {post.content && (
                <div
                  dangerouslySetInnerHTML={{
                    __html:
                      typeof post.content === 'string'
                        ? post.content
                        : '<p>Rich text content renders here when connected to the CMS.</p>',
                  }}
                />
              )}
            </div>

            {/* Tags */}
            {tags.length > 0 && (
              <div className="mt-8 flex flex-wrap gap-2 border-t border-slate-200 pt-6">
                {tags.map((tag: any) => (
                  <Link
                    key={tag.id}
                    href={`/insights?tag=${tag.slug}`}
                    className="rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 transition-colors hover:bg-emerald-50 hover:text-emerald-700"
                  >
                    {tag.title}
                  </Link>
                ))}
              </div>
            )}

            {/* References */}
            {post.references && post.references.length > 0 && (
              <div className="mt-8 rounded-lg bg-slate-50 p-6">
                <h3 className="text-sm font-semibold text-slate-900">Sources &amp; References</h3>
                <ul className="mt-3 space-y-1">
                  {post.references.map((ref: any, i: number) => (
                    <li key={i} className="text-sm text-slate-600">
                      <a
                        href={ref.url}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-emerald-600 hover:underline"
                      >
                        {ref.label}
                      </a>
                      {ref.note && <span className="text-slate-400"> — {ref.note}</span>}
                    </li>
                  ))}
                </ul>
              </div>
            )}

            {/* Disclaimer */}
            <div className="mt-8 rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
              General information only. Not financial advice. Consider your own circumstances and seek licensed professional advice before making property decisions.
            </div>

            {/* Newsletter */}
            <div className="mt-12">
              <NewsletterCTA source="post" />
            </div>
          </div>
        </div>
      </article>
    </>
  )
}
