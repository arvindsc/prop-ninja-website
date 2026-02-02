import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo'
import { ScoreBadge } from '@/components/ScoreBadge'
import { MetricRow } from '@/components/MetricRow'
import { PostCard } from '@/components/PostCard'
import { NewsletterCTA } from '@/components/NewsletterCTA'
import { formatPrice, stateFullName } from '@/lib/utils'
import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'

interface Props {
  params: Promise<{ state: string; slug: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'suburbs',
      where: { slug: { equals: slug } },
      limit: 1,
    })
    const suburb = result.docs[0] as any
    if (!suburb) return {}

    return generateSEO({
      title: `${suburb.suburbName}, ${suburb.state} — Suburb Scorecard`,
      description:
        suburb.seo?.metaDescription ||
        suburb.shortSummary ||
        `Data-driven scorecard for ${suburb.suburbName}, ${suburb.state}. Boom Score: ${suburb.scorecard?.boomScore}/100.`,
      path: `/suburbs/${suburb.state.toLowerCase()}/${slug}`,
    })
  } catch {
    return {}
  }
}

export default async function SuburbDetailPage({ params }: Props) {
  const { state, slug } = await params
  let suburb: any = null
  let relatedPosts: any[] = []

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'suburbs',
      where: { slug: { equals: slug } },
      limit: 1,
      depth: 1,
    })
    suburb = result.docs[0]

    if (suburb) {
      const postsResult = await payload.find({
        collection: 'posts',
        where: { status: { equals: 'published' } },
        sort: '-publishedAt',
        limit: 3,
        depth: 1,
      })
      relatedPosts = postsResult.docs
    }
  } catch {
    // CMS not connected
  }

  if (!suburb) notFound()

  const km = suburb.keyMetrics || {}
  const sc = suburb.scorecard || {}

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Suburbs', url: `${SITE_URL}/suburbs` },
    { name: stateFullName(suburb.state), url: `${SITE_URL}/suburbs/${state}` },
    { name: suburb.suburbName, url: `${SITE_URL}/suburbs/${state}/${slug}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />

      <div className="py-12 md:py-16">
        <div className="container-site">
          {/* Breadcrumbs */}
          <nav className="mb-6 text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/suburbs" className="hover:text-emerald-600">Suburbs</Link>
            <span className="mx-2">/</span>
            <Link href={`/suburbs/${state}`} className="hover:text-emerald-600">{stateFullName(suburb.state)}</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{suburb.suburbName}</span>
          </nav>

          {/* Header */}
          <div className="flex flex-col gap-6 md:flex-row md:items-start md:justify-between">
            <div>
              <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
                {suburb.suburbName}
              </h1>
              <p className="mt-1 text-lg text-slate-500">
                {suburb.state} {suburb.postcode}
              </p>
              {suburb.shortSummary && (
                <p className="mt-3 max-w-2xl text-slate-600">{suburb.shortSummary}</p>
              )}
            </div>

            {/* Scores */}
            <div className="flex gap-6">
              {sc.boomScore != null && <ScoreBadge score={sc.boomScore} label="Boom" size="lg" />}
              {sc.riskScore != null && <ScoreBadge score={sc.riskScore} label="Risk" size="lg" />}
              {sc.stabilityScore != null && <ScoreBadge score={sc.stabilityScore} label="Stability" size="lg" />}
            </div>
          </div>

          <div className="mt-12 grid gap-8 lg:grid-cols-3">
            {/* Key Metrics */}
            <div className="lg:col-span-2">
              <div className="card p-6">
                <h2 className="mb-4 text-lg font-bold text-slate-900">Key Metrics</h2>
                {km.medianPrice != null && (
                  <MetricRow label="Median Price" value={formatPrice(km.medianPrice)} />
                )}
                {km.medianRent != null && (
                  <MetricRow label="Median Rent (weekly)" value={`$${km.medianRent}`} />
                )}
                {km.yield != null && (
                  <MetricRow label="Rental Yield" value={`${km.yield.toFixed(1)}%`} trend={km.yield > 4 ? 'up' : 'neutral'} />
                )}
                {km.growth12m != null && (
                  <MetricRow
                    label="12-Month Growth"
                    value={`${km.growth12m >= 0 ? '+' : ''}${km.growth12m.toFixed(1)}%`}
                    trend={km.growth12m > 0 ? 'up' : km.growth12m < 0 ? 'down' : 'neutral'}
                  />
                )}
                {km.vacancyRate != null && (
                  <MetricRow label="Vacancy Rate" value={`${km.vacancyRate.toFixed(1)}%`} trend={km.vacancyRate < 2 ? 'up' : 'neutral'} />
                )}
                {km.daysOnMarket != null && (
                  <MetricRow label="Days on Market" value={km.daysOnMarket} />
                )}
                {km.supplyIndex != null && (
                  <MetricRow label="Supply Index" value={`${km.supplyIndex}/100`} />
                )}
                {km.demandIndex != null && (
                  <MetricRow label="Demand Index" value={`${km.demandIndex}/100`} />
                )}
                {km.affordabilityIndex != null && (
                  <MetricRow label="Affordability Index" value={`${km.affordabilityIndex}/100`} />
                )}
              </div>

              {/* Scorecard Rationale */}
              {sc.rationale && (
                <div className="card mt-6 p-6">
                  <h2 className="mb-4 text-lg font-bold text-slate-900">Score Rationale</h2>
                  <div className="prose-ninja text-sm">
                    <p>Score rationale content renders here from the CMS rich text field.</p>
                  </div>
                </div>
              )}
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              <div className="card p-6">
                <h3 className="mb-3 text-sm font-semibold text-slate-900">Method</h3>
                <p className="text-sm text-slate-600">
                  Scores are computed from 9 weighted indicators including price momentum, rental yield, vacancy trends, supply pipeline, and demographic shifts.
                </p>
                <a href="/methodology" className="mt-3 inline-block text-sm font-medium text-emerald-600 hover:text-emerald-700">
                  Read our methodology &rarr;
                </a>
              </div>

              <div className="rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
                General information only. Not financial advice. Data is indicative and subject to revision.
              </div>
            </div>
          </div>

          {/* Related Posts */}
          {relatedPosts.length > 0 && (
            <section className="mt-16">
              <h2 className="text-2xl font-bold text-slate-900">Related Insights</h2>
              <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {relatedPosts.map((post: any) => (
                  <PostCard
                    key={post.id}
                    title={post.title}
                    slug={post.slug}
                    excerpt={post.excerpt}
                    category={typeof post.category === 'object' ? post.category?.title : undefined}
                    publishedAt={post.publishedAt}
                    readingTime={post.readingTime}
                  />
                ))}
              </div>
            </section>
          )}

          <div className="mt-16">
            <NewsletterCTA source="suburb-detail" />
          </div>
        </div>
      </div>
    </>
  )
}
