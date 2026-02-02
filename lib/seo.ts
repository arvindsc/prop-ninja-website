import type { Metadata } from 'next'

const SITE_URL = process.env.NEXT_PUBLIC_SITE_URL || 'https://propninja.com.au'
const SITE_NAME = 'PropNinja'

interface SEOProps {
  title: string
  description: string
  path?: string
  ogImage?: string
  type?: 'website' | 'article'
  publishedAt?: string
  author?: string
}

export function generateSEO({
  title,
  description,
  path = '',
  ogImage,
  type = 'website',
  publishedAt,
  author,
}: SEOProps): Metadata {
  const url = `${SITE_URL}${path}`

  return {
    title: `${title} | ${SITE_NAME}`,
    description,
    alternates: {
      canonical: url,
    },
    openGraph: {
      title: `${title} | ${SITE_NAME}`,
      description,
      url,
      siteName: SITE_NAME,
      type: type === 'article' ? 'article' : 'website',
      ...(ogImage && { images: [{ url: ogImage, width: 1200, height: 630 }] }),
      ...(publishedAt && { publishedTime: publishedAt }),
      ...(author && { authors: [author] }),
    },
    twitter: {
      card: 'summary_large_image',
      title: `${title} | ${SITE_NAME}`,
      description,
      ...(ogImage && { images: [ogImage] }),
    },
  }
}

interface ArticleSchemaProps {
  title: string
  description: string
  url: string
  publishedAt: string
  author: string
  image?: string
}

export function generateArticleSchema({
  title,
  description,
  url,
  publishedAt,
  author,
  image,
}: ArticleSchemaProps) {
  return {
    '@context': 'https://schema.org',
    '@type': 'Article',
    headline: title,
    description,
    url,
    datePublished: publishedAt,
    author: {
      '@type': 'Person',
      name: author,
    },
    publisher: {
      '@type': 'Organization',
      name: SITE_NAME,
      url: SITE_URL,
    },
    ...(image && { image }),
  }
}

interface BreadcrumbItem {
  name: string
  url: string
}

export function generateBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: items.map((item, index) => ({
      '@type': 'ListItem',
      position: index + 1,
      name: item.name,
      item: item.url,
    })),
  }
}
