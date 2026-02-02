import Link from 'next/link'
import { notFound } from 'next/navigation'
import { getPayloadClient } from '@/lib/payload'
import { SuburbCard } from '@/components/SuburbCard'
import { generateSEO, generateBreadcrumbSchema } from '@/lib/seo'
import { stateFullName } from '@/lib/utils'
import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'

const VALID_STATES = ['nsw', 'vic', 'qld', 'sa', 'wa', 'tas', 'act', 'nt']

interface Props {
  params: Promise<{ state: string }>
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { state } = await params
  const stateUpper = state.toUpperCase()
  return generateSEO({
    title: `${stateFullName(stateUpper)} Suburbs`,
    description: `Explore scored suburb profiles across ${stateFullName(stateUpper)}. Compare Boom Scores, yields, and growth rates.`,
    path: `/suburbs/${state}`,
  })
}

export default async function StatePage({ params }: Props) {
  const { state } = await params
  if (!VALID_STATES.includes(state.toLowerCase())) notFound()

  const stateUpper = state.toUpperCase()
  let suburbs: any[] = []

  try {
    const payload = await getPayloadClient()
    const result = await payload.find({
      collection: 'suburbs',
      where: { state: { equals: stateUpper } },
      sort: '-scorecard.boomScore',
      limit: 50,
      depth: 0,
    })
    suburbs = result.docs
  } catch {
    // CMS not connected
  }

  const breadcrumbSchema = generateBreadcrumbSchema([
    { name: 'Home', url: SITE_URL },
    { name: 'Suburbs', url: `${SITE_URL}/suburbs` },
    { name: stateFullName(stateUpper), url: `${SITE_URL}/suburbs/${state}` },
  ])

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(breadcrumbSchema) }}
      />
      <div className="py-12 md:py-16">
        <div className="container-site">
          <nav className="mb-6 text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/suburbs" className="hover:text-emerald-600">Suburbs</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{stateFullName(stateUpper)}</span>
          </nav>

          <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">
            {stateFullName(stateUpper)} Suburbs
          </h1>
          <p className="mt-2 text-slate-600">
            Ranked by Boom Score. Every suburb scored across yield, growth, vacancy, supply, and demand.
          </p>

          {suburbs.length > 0 ? (
            <div className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
              {suburbs.map((suburb: any) => (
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
          ) : (
            <div className="mt-8 rounded-xl border border-dashed border-slate-300 p-12 text-center">
              <h3 className="text-lg font-semibold text-slate-700">No suburbs scored yet for {stateUpper}</h3>
              <p className="mt-2 text-sm text-slate-500">
                Suburb profiles will appear here as data is published.
              </p>
            </div>
          )}
        </div>
      </div>
    </>
  )
}
