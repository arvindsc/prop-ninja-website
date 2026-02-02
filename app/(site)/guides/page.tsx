import Link from 'next/link'
import { generateSEO } from '@/lib/seo'

export const metadata = generateSEO({
  title: 'Guides',
  description:
    'Free property guides for Australian buyers and investors. First home buyer checklists, investment frameworks, risk analysis, and data-driven strategies.',
  path: '/guides',
})

const guides = [
  {
    slug: 'first-home-buyer',
    title: 'First Home Buyer Guide',
    description:
      'A step-by-step, data-backed guide for first home buyers in Australia. From budgeting to suburb selection to settlement day.',
    icon: '🏠',
  },
  {
    slug: 'investing-basics',
    title: 'Property Investing Basics',
    description:
      'The fundamentals of property investment in Australia. Yield vs growth, negative gearing, LVR, and how to build a portfolio that actually works.',
    icon: '📈',
  },
  {
    slug: 'risk-due-diligence',
    title: 'Risk & Due Diligence',
    description:
      'How to spot red flags before they cost you. Due diligence checklists, risk scoring frameworks, and the metrics that matter.',
    icon: '🔍',
  },
  {
    slug: 'retire-early',
    title: 'Retire Early Through Property',
    description:
      'A realistic, numbers-driven framework for building property wealth. No hype — just compound returns, cashflow planning, and discipline.',
    icon: '🎯',
  },
]

export default function GuidesPage() {
  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <h1 className="text-3xl font-bold text-slate-900 md:text-4xl">Guides</h1>
        <p className="mt-2 max-w-2xl text-slate-600">
          Free, data-driven guides for Australian property buyers and investors. No fluff. Just frameworks, checklists, and the numbers that matter.
        </p>

        <div className="mt-12 grid gap-6 md:grid-cols-2">
          {guides.map((guide) => (
            <Link key={guide.slug} href={`/guides/${guide.slug}`} className="card group block p-8">
              <span className="text-3xl">{guide.icon}</span>
              <h2 className="mt-4 text-xl font-bold text-slate-900 transition-colors group-hover:text-emerald-600">
                {guide.title}
              </h2>
              <p className="mt-2 text-sm text-slate-600">{guide.description}</p>
              <span className="mt-4 inline-block text-sm font-semibold text-emerald-600">
                Read guide &rarr;
              </span>
            </Link>
          ))}
        </div>
      </div>
    </div>
  )
}
