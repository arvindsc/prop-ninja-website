import Link from 'next/link'
import { notFound } from 'next/navigation'
import { generateSEO } from '@/lib/seo'
import { NewsletterCTA } from '@/components/NewsletterCTA'
import type { Metadata } from 'next'

interface Props {
  params: Promise<{ slug: string }>
}

const guides: Record<string, { title: string; description: string; content: string }> = {
  'first-home-buyer': {
    title: 'First Home Buyer Guide',
    description:
      'A data-backed guide for first home buyers in Australia. From budgeting and stamp duty to suburb selection and settlement.',
    content: `
      <h2>Step 1: Know your numbers</h2>
      <p>Before you look at a single property, get clear on what you can actually afford. This means understanding your borrowing capacity, stamp duty costs, and ongoing ownership costs — not just the purchase price.</p>

      <h3>The affordability checklist</h3>
      <ul>
        <li>Get a pre-approval from your lender (not just an online calculator)</li>
        <li>Calculate stamp duty for your state using the official calculator</li>
        <li>Budget for conveyancing, building inspections, and pest reports ($3,000–$5,000)</li>
        <li>Factor in Lenders Mortgage Insurance (LMI) if your deposit is under 20%</li>
        <li>Check if you qualify for First Home Owner Grant or stamp duty concessions in your state</li>
      </ul>

      <h2>Step 2: Pick your suburb with data</h2>
      <p>Most first home buyers pick suburbs based on where their friends live or where they saw a listing on Domain. That is not a strategy. Use these data points instead:</p>

      <h3>What to look at</h3>
      <ul>
        <li><strong>Median price trend (5yr)</strong> — Is the suburb growing or stagnating?</li>
        <li><strong>Days on market</strong> — Under 30 days = high demand</li>
        <li><strong>Vacancy rate</strong> — Under 2% = tight rental market (good for future investment value)</li>
        <li><strong>Infrastructure pipeline</strong> — New train stations, hospitals, or schools within 5km?</li>
        <li><strong>Population growth</strong> — Is the area attracting people or losing them?</li>
      </ul>

      <h2>Step 3: Inspect with a checklist</h2>
      <p>Emotions run high at open homes. A checklist keeps you grounded.</p>
      <ul>
        <li>Water damage signs (stains, bubbling paint, musty smell)</li>
        <li>Structural cracks (anything wider than a coin is worth investigating)</li>
        <li>Natural light and ventilation</li>
        <li>Noise levels (visit at different times)</li>
        <li>Car parking and street traffic</li>
        <li>Mobile reception inside the property</li>
      </ul>

      <h2>Step 4: Make an offer backed by research</h2>
      <p>Use recent comparable sales (not listing prices) to determine fair value. Your conveyancer or buyer's agent can pull these. If the asking price is significantly above recent comps, you need a data-driven reason to go higher — or walk away.</p>

      <h2>Decision framework</h2>
      <ul>
        <li>Can I afford the repayments if rates rise 2%?</li>
        <li>Does the suburb data support growth over 5–10 years?</li>
        <li>Have I had a building and pest inspection?</li>
        <li>Am I buying because the data supports it, or because I feel pressure?</li>
        <li>Would I be comfortable holding this property for 7+ years?</li>
      </ul>
    `,
  },
  'investing-basics': {
    title: 'Property Investing Basics',
    description:
      'The fundamentals of property investment in Australia. Yield vs growth, negative gearing, LVR, and building a portfolio.',
    content: `
      <h2>Yield vs Capital Growth</h2>
      <p>Every property investment decision comes down to a trade-off between two things: how much income it produces now (yield) and how much the value increases over time (capital growth). Most suburbs lean one way or the other.</p>

      <h3>Yield-focused suburbs</h3>
      <ul>
        <li>Higher rental return relative to purchase price (typically 5%+)</li>
        <li>Often regional areas or lower-median-price suburbs</li>
        <li>Better for cashflow-positive strategies</li>
        <li>Risk: lower long-term price appreciation</li>
      </ul>

      <h3>Growth-focused suburbs</h3>
      <ul>
        <li>Lower rental yield (typically 2–4%) but stronger price appreciation</li>
        <li>Often metro areas with infrastructure investment</li>
        <li>Better for long-term wealth building</li>
        <li>Risk: negative cashflow, requiring income to subsidise</li>
      </ul>

      <h2>Understanding Negative Gearing</h2>
      <p>If your rental income is less than your expenses (mortgage interest, management fees, maintenance, depreciation), the loss can be offset against your taxable income. This is negative gearing. It is not a strategy — it is a tax treatment. Do not buy a bad property just to get a tax deduction.</p>

      <h2>The Numbers That Matter</h2>
      <ul>
        <li><strong>Net yield</strong> — Gross rent minus costs, divided by property value</li>
        <li><strong>Loan-to-Value Ratio (LVR)</strong> — How much you are borrowing vs property value</li>
        <li><strong>Debt Service Ratio</strong> — Can you cover repayments from rental income?</li>
        <li><strong>Capital growth rate</strong> — Historical and projected price growth</li>
        <li><strong>Vacancy rate</strong> — How often the property sits empty</li>
      </ul>

      <h2>Decision framework</h2>
      <ul>
        <li>What is my investment timeline? (Under 5 years = risky for property)</li>
        <li>Do I need cashflow now, or can I hold for growth?</li>
        <li>Can I afford the holding costs if the property sits vacant for 8 weeks?</li>
        <li>Have I stress-tested my cashflow against a 2% rate rise?</li>
        <li>Am I diversified, or is everything in one suburb/state?</li>
      </ul>
    `,
  },
  'risk-due-diligence': {
    title: 'Risk & Due Diligence',
    description:
      'How to spot red flags before they cost you. Due diligence checklists, risk scoring, and the metrics that matter.',
    content: `
      <h2>The Due Diligence Checklist</h2>
      <p>Every property purchase should go through this checklist before you commit. Skip any of these and you are gambling, not investing.</p>

      <h3>Property-level checks</h3>
      <ul>
        <li>Building and pest inspection (non-negotiable)</li>
        <li>Strata report (for units — check the sinking fund and any special levies)</li>
        <li>Flood and bushfire zone check</li>
        <li>Council zoning — is higher density development planned nearby?</li>
        <li>Title search — encumbrances, easements, caveats</li>
        <li>Rental appraisal from a local property manager (not the selling agent)</li>
      </ul>

      <h3>Suburb-level checks</h3>
      <ul>
        <li>Population trend (growing or declining?)</li>
        <li>Employment data (what are the major employers? Is the economy diversified?)</li>
        <li>Vacancy rate trend (rising vacancy = oversupply signal)</li>
        <li>New supply pipeline (how many new dwellings approved in the last 12 months?)</li>
        <li>Infrastructure commitments (transport, hospitals, schools)</li>
        <li>Crime statistics relative to state average</li>
      </ul>

      <h2>Red flags</h2>
      <ul>
        <li>Vacancy rate above 4% — oversupply risk</li>
        <li>Median price decline for 2+ consecutive quarters</li>
        <li>Single-industry town (mining, tourism)</li>
        <li>High proportion of investor-owned stock (&gt;40%)</li>
        <li>Developer-heavy area with large off-the-plan pipeline</li>
      </ul>

      <h2>Decision framework</h2>
      <ul>
        <li>Have I completed every item on the property-level checklist?</li>
        <li>Do the suburb-level metrics support the price I am paying?</li>
        <li>Are there any red flags I am choosing to ignore?</li>
        <li>What is the worst-case scenario, and can I survive it financially?</li>
        <li>Have I sought independent advice (not from the selling agent)?</li>
      </ul>
    `,
  },
  'retire-early': {
    title: 'Retire Early Through Property',
    description:
      'A realistic, numbers-driven framework for building property wealth. No hype — just compound returns and discipline.',
    content: `
      <h2>The reality check</h2>
      <p>Property can build serious wealth. But it is slow, requires discipline, and is not a shortcut. Anyone promising you will retire in 5 years with property is selling something. Here is what the numbers actually look like.</p>

      <h2>The compound growth model</h2>
      <p>Australian residential property has returned roughly 6–7% per annum on average over the last 30 years. That means a $500,000 property doubles in value approximately every 10–12 years. With leverage (a mortgage), your return on equity is magnified.</p>

      <h3>Example scenario</h3>
      <ul>
        <li>Buy property 1 at $600,000 with 20% deposit ($120,000)</li>
        <li>At 6.5% annual growth, worth ~$1.12M after 10 years</li>
        <li>Equity growth: ~$520,000 on a $120,000 investment</li>
        <li>Use equity to acquire property 2</li>
        <li>Repeat over 20–25 years</li>
      </ul>

      <h2>The cashflow equation</h2>
      <p>You retire when your passive income covers your living expenses. For property, this means either:</p>
      <ul>
        <li><strong>Debt-free rental income</strong> — Pay off mortgages, live off net rent</li>
        <li><strong>Equity drawdown</strong> — Sell one or more properties, invest proceeds</li>
        <li><strong>Combination</strong> — Some rentals for income, some equity for growth</li>
      </ul>

      <h2>Decision framework</h2>
      <ul>
        <li>What annual passive income do I need to cover my lifestyle?</li>
        <li>How many properties (debt-free) would generate that income?</li>
        <li>What is my realistic timeline to acquire and pay down those properties?</li>
        <li>Can I maintain cashflow discipline for 15–25 years?</li>
        <li>Have I stress-tested against rate rises, vacancies, and maintenance costs?</li>
        <li>Am I diversified across markets, or concentrated in one area?</li>
      </ul>

      <h2>The bottom line</h2>
      <p>Early retirement through property is possible, but it requires a 15–25 year horizon, disciplined cashflow management, and data-driven suburb selection. Start with the numbers. Build the plan. Execute with patience.</p>
    `,
  },
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params
  const guide = guides[slug]
  if (!guide) return {}
  return generateSEO({
    title: guide.title,
    description: guide.description,
    path: `/guides/${slug}`,
  })
}

export default async function GuidePage({ params }: Props) {
  const { slug } = await params
  const guide = guides[slug]
  if (!guide) notFound()

  return (
    <div className="py-12 md:py-16">
      <div className="container-site">
        <div className="mx-auto max-w-3xl">
          <nav className="mb-6 text-sm text-slate-500">
            <Link href="/" className="hover:text-emerald-600">Home</Link>
            <span className="mx-2">/</span>
            <Link href="/guides" className="hover:text-emerald-600">Guides</Link>
            <span className="mx-2">/</span>
            <span className="text-slate-900">{guide.title}</span>
          </nav>

          <h1 className="text-3xl font-bold tracking-tight text-slate-900 md:text-4xl">
            {guide.title}
          </h1>
          <p className="mt-4 text-lg text-slate-600">{guide.description}</p>

          <div
            className="prose-ninja mt-8"
            dangerouslySetInnerHTML={{ __html: guide.content }}
          />

          <div className="mt-8 rounded-lg border border-slate-200 p-4 text-xs text-slate-500">
            General information only. Not financial advice. Consider your own circumstances and seek licensed professional advice before making property decisions.
          </div>

          <div className="mt-12">
            <NewsletterCTA source="guide" />
          </div>
        </div>
      </div>
    </div>
  )
}
