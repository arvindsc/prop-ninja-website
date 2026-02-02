import Link from 'next/link'
import { getPayloadClient } from '@/lib/payload'
import { SuburbCard } from '@/components/SuburbCard'
import { generateSEO } from '@/lib/seo'
import { stateFullName } from '@/lib/utils'

export const metadata = generateSEO({
  title: 'Suburbs Directory',
  description:
    'Explore scored suburb profiles across every Australian state. Compare Boom Scores, yields, growth rates, and risk scores to find your next investment.',
  path: '/suburbs',
})

export const revalidate = 300

const STATES = ['NSW', 'VIC', 'QLD', 'SA', 'WA', 'TAS', 'ACT', 'NT']

export default async function SuburbsPage() {
  let suburbsByState: Record<string, any[]> = {}

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'suburbs',
      sort: '-scorecard.boomScore',
      limit: 100,
      depth: 0,
    })

    for (const suburb of result.docs) {
      const state = (suburb as any).state
      if (!suburbsByState[state]) suburbsByState[state] = []
      suburbsByState[state].push(suburb)
    }
  } catch {
    // CMS not connected
  }

  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Suburb Directory</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Every suburb scored across 9 key metrics. Pick a state to explore, or browse the highest-ranked suburbs across Australia.
        </p>

        {/* State Quick Links */}
        <div className="mt-8 flex flex-wrap gap-2">
          {STATES.map((state) => (
            <Link
              key={state}
              href={`/suburbs/${state.toLowerCase()}`}
              className="rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium text-slate-700 transition-colors hover:border-emerald-500 hover:text-emerald-600"
            >
              {state}
            </Link>
          ))}
        </div>

        {/* Suburbs by State */}
        {Object.keys(suburbsByState).length > 0 ? (
          STATES.filter((s) => suburbsByState[s]?.length > 0).map((state) => (
            <section key={state} className="mt-12">
              <div className="flex items-end justify-between">
                <h2 className="text-2xl font-bold text-slate-900">{stateFullName(state)}</h2>
                <Link
                  href={`/suburbs/${state.toLowerCase()}`}
                  className="text-sm font-semibold text-emerald-600 hover:text-emerald-700"
                >
                  View all {state} &rarr;
                </Link>
              </div>
              <div className="mt-4 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                {suburbsByState[state].slice(0, 3).map((suburb: any) => (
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
                ))}
              </div>
            </section>
          ))
        ) : (
          <div className="mt-12 rounded-xl border border-dashed border-slate-300 p-12 text-center">
            <h3 className="text-lg font-semibold text-slate-700">Suburb data loading soon</h3>
            <p className="mt-2 text-sm text-slate-500">
              Suburb scorecards will appear here once data is published in the CMS.
            </p>
          </div>
        )}
      </div>
    </div>
  )
}
