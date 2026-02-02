import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { PostCard } from '@/components/PostCard'
import { SuburbCard } from '@/components/SuburbCard'
import { NewsletterCTA } from '@/components/NewsletterCTA'
import { ScoreBadge } from '@/components/ScoreBadge'

export const revalidate = 60

export default async function HomePage() {
  let posts: any[] = []
  let suburbs: any[] = []
  let featuredPost: any = null

  try {
    const payload = await getPayloadClient()

    const postsResult = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      sort: '-publishedAt',
      limit: 6,
      depth: 1,
    })
    posts = postsResult.docs

    featuredPost = posts.find((p) => p.featured) || posts[0]

    const suburbsResult = await payload.find({
      collection: 'suburbs',
      sort: '-scorecard.boomScore',
      limit: 6,
      depth: 0,
    })
    suburbs = suburbsResult.docs
  } catch {
    // CMS not connected yet — show placeholder content
  }

  return (
    <>
      {/* Hero Section */}
      <section className="relative overflow-hidden bg-slate-900 py-20 md:py-28">
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,_var(--tw-gradient-stops))] from-emerald-900/20 via-transparent to-transparent" />
        <div className="container-site relative">
          <div className="mx-auto max-w-3xl text-center">
            <div className="mb-4 inline-flex items-center rounded-full bg-emerald-500/10 px-4 py-1.5 text-sm text-emerald-400">
              100% data-driven property insights
            </div>
            <h1 className="text-4xl font-bold tracking-tight text-white md:text-6xl">
              Stop guessing.
              <br />
              <span className="text-emerald-400">Start knowing.</span>
            </h1>
            <p className="mt-6 text-lg text-slate-300">
              Every suburb scored. Every trend backed by numbers. PropNinja cuts through the noise so you can make property decisions based on evidence, not emotion.
            </p>
            <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
              <Link href="/suburbs" className="btn-primary px-8 py-3.5 text-base">
                Explore Suburbs
              </Link>
              <Link
                href="/methodology"
                className="inline-flex items-center gap-2 rounded-lg px-6 py-3.5 text-sm font-semibold text-white transition-colors hover:bg-white/10"
              >
                How We Score Suburbs
                <span aria-hidden="true">&rarr;</span>
              </Link>
            </div>
          </div>

          {/* Quick Score Preview */}
          <div className="mt-16 grid gap-4 sm:grid-cols-3">
            {[
              { label: 'Boom Score', desc: 'Growth momentum', score: 82 },
              { label: 'Risk Score', desc: 'Investment safety', score: 34 },
              { label: 'Stability Score', desc: 'Market consistency', score: 71 },
            ].map((item) => (
              <div key={item.label} className="rounded-xl bg-white/5 p-6 text-center backdrop-blur">
                <ScoreBadge score={item.score} size="lg" />
                <p className="mt-2 font-semibold text-white">{item.label}</p>
                <p className="text-sm text-slate-400">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-16 md:py-24">
        <div className="container-site">
          <div className="text-center">
            <h2 className="text-3xl font-bold text-slate-900">Data in. Decisions out.</h2>
            <p className="mt-3 text-slate-600">
              We analyse millions of data points to produce simple, actionable suburb scores.
            </p>
          </div>

          <div className="mt-12 grid gap-8 md:grid-cols-3">
            {[
              {
                step: '01',
                title: 'We crunch the numbers',
                desc: 'Our pipeline ingests market data, demographic shifts, infrastructure plans, and economic indicators across every Australian suburb.',
              },
              {
                step: '02',
                title: 'We score every suburb',
                desc: 'Each suburb gets a Boom Score (0-100), Risk Score, and Stability Score — so you can compare apples to apples across the entire market.',
              },
              {
                step: '03',
                title: 'You decide with confidence',
                desc: 'Use our scorecards, checklists, and frameworks to make property decisions backed by evidence instead of FOMO.',
              },
            ].map((item) => (
              <div key={item.step} className="relative rounded-xl border border-slate-200 p-8">
                <span className="text-5xl font-black text-slate-100">{item.step}</span>
                <h3 className="mt-2 text-lg font-bold text-slate-900">{item.title}</h3>
                <p className="mt-2 text-sm text-slate-600">{item.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Featured Suburb Spotlights */}
      <section className="bg-slate-50 py-16 md:py-24">
        <div className="container-site">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Trending Suburbs</h2>
              <p className="mt-2 text-slate-600">Highest Boom Scores this month</p>
            </div>
            <Link href="/suburbs" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              View all suburbs &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {suburbs.length > 0
              ? suburbs.map((suburb: any) => (
                  <SuburbCard
                    key={suburb.id}
                    suburbName={suburb.suburbName}
                    state={suburb.state}
                    slug={suburb.slug}
                    boomScore={suburb.scorecard?.boomScore || 0}
                    medianPrice={suburb.keyMetrics?.medianPrice}
                    growth12m={suburb.keyMetrics?.growth12m}
                    yield={suburb.keyMetrics?.yield}
                    vacancyRate={suburb.keyMetrics?.vacancyRate}
                  />
                ))
              : /* Placeholder cards when CMS not connected */
                [
                  { name: 'Parramatta', state: 'NSW', score: 82, price: 850000, growth: 12.3 },
                  { name: 'Footscray', state: 'VIC', score: 78, price: 720000, growth: 9.8 },
                  { name: 'Woolloongabba', state: 'QLD', score: 75, price: 680000, growth: 15.1 },
                ].map((s) => (
                  <SuburbCard
                    key={s.name}
                    suburbName={s.name}
                    state={s.state}
                    slug={`${s.name.toLowerCase()}-${s.state.toLowerCase()}`}
                    boomScore={s.score}
                    medianPrice={s.price}
                    growth12m={s.growth}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* Latest Insights */}
      <section className="py-16 md:py-24">
        <div className="container-site">
          <div className="flex items-end justify-between">
            <div>
              <h2 className="text-3xl font-bold text-slate-900">Latest Insights</h2>
              <p className="mt-2 text-slate-600">Data-driven analysis published daily</p>
            </div>
            <Link href="/insights" className="text-sm font-semibold text-emerald-600 hover:text-emerald-700">
              View all insights &rarr;
            </Link>
          </div>

          <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
            {posts.length > 0
              ? posts.slice(0, 6).map((post: any) => (
                  <PostCard
                    key={post.id}
                    title={post.title}
                    slug={post.slug}
                    excerpt={post.excerpt}
                    category={typeof post.category === 'object' ? post.category?.title : undefined}
                    publishedAt={post.publishedAt}
                    readingTime={post.readingTime}
                    featured={post.featured}
                  />
                ))
              : /* Placeholder cards */
                [
                  {
                    title: 'Which Suburbs Are Booming in 2026? A Data-Driven Breakdown',
                    slug: 'booming-suburbs-2026',
                    excerpt: 'We scored every suburb across 9 key metrics. Here are the standouts — and the ones to watch.',
                    category: 'Suburb Spotlight',
                    date: '2026-02-01',
                  },
                  {
                    title: 'The 3 Signals Most Investors Miss Before a Suburb Booms',
                    slug: '3-signals-investors-miss',
                    excerpt: 'Price growth is the last signal, not the first. Here are the early indicators our data picks up.',
                    category: 'Investing Frameworks',
                    date: '2026-01-30',
                  },
                  {
                    title: 'Rental Yield vs Capital Growth: Which Strategy Fits You?',
                    slug: 'yield-vs-growth',
                    excerpt: 'The right strategy depends on your timeline, risk tolerance, and cash position. Here is the framework.',
                    category: 'Buying Smarter',
                    date: '2026-01-28',
                  },
                ].map((p) => (
                  <PostCard
                    key={p.slug}
                    title={p.title}
                    slug={p.slug}
                    excerpt={p.excerpt}
                    category={p.category}
                    publishedAt={p.date}
                    readingTime={5}
                  />
                ))}
          </div>
        </div>
      </section>

      {/* Newsletter CTA */}
      <section className="container-site pb-16 md:pb-24">
        <NewsletterCTA source="homepage" />
      </section>
    </>
  )
}
