import { getPayload } from 'payload'
import config from '../payload.config'

async function seed() {
  const payload = await getPayload({ config })

  console.log('Seeding PropNinja database...')

  // Create admin user
  try {
    await payload.create({
      collection: 'users',
      data: {
        email: 'admin@propninja.com.au',
        password: 'changeme123',
        role: 'admin',
        name: 'PropNinja Admin',
      },
    })
    console.log('Created admin user')
  } catch {
    console.log('Admin user already exists')
  }

  // Create categories
  const categoryData = [
    { title: 'Market Pulse', slug: 'market-pulse', description: 'Daily and weekly market updates and data-driven snapshots.' },
    { title: 'Suburb Spotlight', slug: 'suburb-spotlight', description: 'In-depth analysis of booming suburbs backed by scorecard data.' },
    { title: 'Buying Smarter', slug: 'buying-smarter', description: 'Practical guidance for owner-occupiers making data-driven decisions.' },
    { title: 'Investing Frameworks', slug: 'investing-frameworks', description: 'Portfolio strategies, yield vs growth analysis, and investment decision models.' },
    { title: 'Data Explainers', slug: 'data-explainers', description: 'What the metrics mean and how to interpret property data.' },
    { title: 'Decision Psychology', slug: 'decision-psychology', description: 'Avoiding emotional decisions, building confidence through frameworks.' },
  ]

  const categories: Record<string, string> = {}
  for (const cat of categoryData) {
    try {
      const created = await payload.create({ collection: 'categories', data: cat })
      categories[cat.slug] = String(created.id)
      console.log(`Created category: ${cat.title}`)
    } catch {
      const existing = await payload.find({
        collection: 'categories',
        where: { slug: { equals: cat.slug } },
        limit: 1,
      })
      if (existing.docs[0]) categories[cat.slug] = String(existing.docs[0].id)
    }
  }

  // Create tags
  const tagData = [
    { title: 'Growth', slug: 'growth' },
    { title: 'Yield', slug: 'yield' },
    { title: 'Vacancy', slug: 'vacancy' },
    { title: 'Infrastructure', slug: 'infrastructure' },
    { title: 'Affordability', slug: 'affordability' },
    { title: 'Risk', slug: 'risk' },
    { title: 'First Home Buyer', slug: 'first-home-buyer' },
    { title: 'Interest Rates', slug: 'interest-rates' },
    { title: 'Units vs Houses', slug: 'units-vs-houses' },
    { title: 'New Builds', slug: 'new-builds' },
  ]

  const tags: Record<string, string> = {}
  for (const tag of tagData) {
    try {
      const created = await payload.create({ collection: 'tags', data: tag })
      tags[tag.slug] = String(created.id)
      console.log(`Created tag: ${tag.title}`)
    } catch {
      const existing = await payload.find({
        collection: 'tags',
        where: { slug: { equals: tag.slug } },
        limit: 1,
      })
      if (existing.docs[0]) tags[tag.slug] = String(existing.docs[0].id)
    }
  }

  // Create author
  let authorId: string | undefined
  try {
    const author = await payload.create({
      collection: 'authors',
      data: {
        name: 'PropNinja Research',
        bio: 'The PropNinja data team analyses millions of property data points to produce actionable suburb insights for Australian investors.',
        expertiseTags: [
          { tag: 'Property Data' },
          { tag: 'Suburb Analysis' },
          { tag: 'Market Trends' },
        ],
      },
    })
    authorId = String(author.id)
    console.log('Created author: PropNinja Research')
  } catch {
    const existing = await payload.find({
      collection: 'authors',
      limit: 1,
    })
    authorId = existing.docs[0] ? String(existing.docs[0].id) : undefined
  }

  if (!authorId) {
    console.error('No author found, skipping posts')
    process.exit(1)
  }

  // Create suburbs
  const suburbData = [
    {
      suburbName: 'Parramatta',
      state: 'NSW' as const,
      postcode: '2150',
      slug: 'parramatta-nsw-2150',
      shortSummary: 'Western Sydney powerhouse with major infrastructure investment. The new Parramatta Light Rail and Powerhouse Museum relocation are driving demand. Strong population growth and employment base.',
      keyMetrics: {
        medianPrice: 850000,
        medianRent: 550,
        yield: 3.4,
        growth12m: 12.3,
        vacancyRate: 1.8,
        daysOnMarket: 24,
        supplyIndex: 62,
        demandIndex: 81,
        affordabilityIndex: 45,
      },
      scorecard: {
        boomScore: 82,
        riskScore: 34,
        stabilityScore: 71,
      },
    },
    {
      suburbName: 'Footscray',
      state: 'VIC' as const,
      postcode: '3011',
      slug: 'footscray-vic-3011',
      shortSummary: 'Inner-west Melbourne suburb undergoing rapid gentrification. Proximity to CBD, diverse food scene, and relative affordability make it a standout for young investors.',
      keyMetrics: {
        medianPrice: 720000,
        medianRent: 480,
        yield: 3.5,
        growth12m: 9.8,
        vacancyRate: 2.1,
        daysOnMarket: 28,
        supplyIndex: 55,
        demandIndex: 74,
        affordabilityIndex: 52,
      },
      scorecard: {
        boomScore: 78,
        riskScore: 38,
        stabilityScore: 68,
      },
    },
    {
      suburbName: 'Woolloongabba',
      state: 'QLD' as const,
      postcode: '4102',
      slug: 'woolloongabba-qld-4102',
      shortSummary: 'Olympic precinct suburb set for transformative infrastructure. The 2032 Olympics venue and Cross River Rail station are catalysts for growth. Strong rental demand from young professionals.',
      keyMetrics: {
        medianPrice: 680000,
        medianRent: 520,
        yield: 4.0,
        growth12m: 15.1,
        vacancyRate: 1.5,
        daysOnMarket: 19,
        supplyIndex: 58,
        demandIndex: 85,
        affordabilityIndex: 58,
      },
      scorecard: {
        boomScore: 88,
        riskScore: 31,
        stabilityScore: 65,
      },
    },
  ]

  for (const suburb of suburbData) {
    try {
      await payload.create({ collection: 'suburbs', data: suburb })
      console.log(`Created suburb: ${suburb.suburbName}`)
    } catch {
      console.log(`Suburb ${suburb.suburbName} already exists`)
    }
  }

  // Create posts
  const postData = [
    {
      title: 'Which Suburbs Are Booming in 2026? A Data-Driven Breakdown',
      slug: 'booming-suburbs-2026',
      excerpt: 'We scored every suburb across 9 key metrics. Here are the standouts — and the ones to watch closely as infrastructure investment reshapes the Australian market.',
      status: 'published' as const,
      publishedAt: '2026-02-01T06:00:00.000Z',
      category: categories['suburb-spotlight'],
      tags: [tags['growth'], tags['infrastructure']],
      postType: 'suburb-scorecard' as const,
      featured: true,
      author: authorId,
      seo: {
        metaTitle: 'Booming Suburbs Australia 2026 | Data-Driven Guide',
        metaDescription: 'Which Australian suburbs are booming in 2026? PropNinja scores every suburb across 9 metrics. See the top-ranked suburbs by Boom Score.',
      },
    },
    {
      title: 'The 3 Signals Most Investors Miss Before a Suburb Booms',
      slug: '3-signals-investors-miss',
      excerpt: 'Price growth is the last signal, not the first. Here are the three early indicators our data picks up months before the median price moves.',
      status: 'published' as const,
      publishedAt: '2026-01-30T06:00:00.000Z',
      category: categories['investing-frameworks'],
      tags: [tags['growth'], tags['risk']],
      postType: 'signals' as const,
      featured: false,
      author: authorId,
      seo: {
        metaTitle: '3 Signals Before a Suburb Booms | PropNinja',
        metaDescription: 'Price growth is the last signal. Learn the 3 early indicators that predict suburb booms before the market moves.',
      },
    },
    {
      title: 'Rental Yield vs Capital Growth: Which Strategy Fits Your Timeline?',
      slug: 'yield-vs-growth-strategy',
      excerpt: 'The right investment strategy depends on your timeline, risk tolerance, and cash position. Here is the framework to decide which approach works for you.',
      status: 'published' as const,
      publishedAt: '2026-01-28T06:00:00.000Z',
      category: categories['investing-frameworks'],
      tags: [tags['yield'], tags['growth']],
      postType: 'article' as const,
      featured: false,
      author: authorId,
      seo: {
        metaTitle: 'Yield vs Growth: Property Investment Strategy | PropNinja',
        metaDescription: 'Should you invest for rental yield or capital growth? A data-driven framework to match your strategy to your timeline.',
      },
    },
  ]

  for (const post of postData) {
    try {
      await payload.create({ collection: 'posts', data: post })
      console.log(`Created post: ${post.title}`)
    } catch {
      console.log(`Post "${post.title}" already exists`)
    }
  }

  console.log('\nSeed complete!')
  process.exit(0)
}

seed().catch((err) => {
  console.error('Seed failed:', err)
  process.exit(1)
})
