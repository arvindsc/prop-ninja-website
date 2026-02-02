import { MetadataRoute } from 'next'
import { getPayloadClient } from '@/lib/payload'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const staticPages: MetadataRoute.Sitemap = [
    { url: SITE_URL, lastModified: new Date(), changeFrequency: 'daily', priority: 1 },
    { url: `${SITE_URL}/insights`, lastModified: new Date(), changeFrequency: 'daily', priority: 0.9 },
    { url: `${SITE_URL}/suburbs`, lastModified: new Date(), changeFrequency: 'weekly', priority: 0.9 },
    { url: `${SITE_URL}/guides`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.8 },
    { url: `${SITE_URL}/guides/first-home-buyer`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/guides/investing-basics`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/guides/risk-due-diligence`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/guides/retire-early`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/methodology`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.7 },
    { url: `${SITE_URL}/about`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.5 },
    { url: `${SITE_URL}/waitlist`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.6 },
    { url: `${SITE_URL}/contact`, lastModified: new Date(), changeFrequency: 'monthly', priority: 0.4 },
    { url: `${SITE_URL}/legal/privacy`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/legal/terms`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
    { url: `${SITE_URL}/legal/disclaimer`, lastModified: new Date(), changeFrequency: 'yearly', priority: 0.2 },
  ]

  // State pages
  const states = ['nsw', 'vic', 'qld', 'sa', 'wa', 'tas', 'act', 'nt']
  const statePages: MetadataRoute.Sitemap = states.map((state) => ({
    url: `${SITE_URL}/suburbs/${state}`,
    lastModified: new Date(),
    changeFrequency: 'weekly' as const,
    priority: 0.8,
  }))

  let dynamicPages: MetadataRoute.Sitemap = []

  try {
    const payload = await getPayloadClient()

    // Post URLs
    const posts = await payload.find({
      collection: 'posts',
      where: { status: { equals: 'published' } },
      limit: 1000,
      depth: 0,
    })

    const postPages: MetadataRoute.Sitemap = posts.docs.map((post: any) => ({
      url: `${SITE_URL}/insights/${post.slug}`,
      lastModified: new Date(post.updatedAt || post.publishedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    // Suburb URLs
    const suburbs = await payload.find({
      collection: 'suburbs',
      limit: 5000,
      depth: 0,
    })

    const suburbPages: MetadataRoute.Sitemap = suburbs.docs.map((suburb: any) => ({
      url: `${SITE_URL}/suburbs/${suburb.state.toLowerCase()}/${suburb.slug}`,
      lastModified: new Date(suburb.updatedAt),
      changeFrequency: 'weekly' as const,
      priority: 0.7,
    }))

    dynamicPages = [...postPages, ...suburbPages]
  } catch {
    // CMS not connected
  }

  return [...staticPages, ...statePages, ...dynamicPages]
}
