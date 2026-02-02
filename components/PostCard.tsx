import Link from 'next/link'

interface PostCardProps {
  title: string
  slug: string
  excerpt: string
  category?: string
  tags?: string[]
  publishedAt: string
  readingTime?: number
  featured?: boolean
}

export function PostCard({
  title,
  slug,
  excerpt,
  category,
  tags,
  publishedAt,
  readingTime,
  featured,
}: PostCardProps) {
  const date = new Date(publishedAt).toLocaleDateString('en-AU', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
  })

  return (
    <article className={`card ${featured ? 'ring-2 ring-emerald-500' : ''}`}>
      <div className="p-6">
        <div className="mb-3 flex items-center gap-2">
          {category && (
            <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
              {category}
            </span>
          )}
          {featured && (
            <span className="rounded-full bg-amber-50 px-3 py-1 text-xs font-medium text-amber-700">
              Featured
            </span>
          )}
        </div>

        <Link href={`/insights/${slug}`} className="group">
          <h3 className="text-lg font-bold text-slate-900 transition-colors group-hover:text-emerald-600">
            {title}
          </h3>
        </Link>

        <p className="mt-2 line-clamp-2 text-sm text-slate-600">{excerpt}</p>

        <div className="mt-4 flex items-center justify-between">
          <div className="flex items-center gap-3 text-xs text-slate-400">
            <time dateTime={publishedAt}>{date}</time>
            {readingTime && <span>{readingTime} min read</span>}
          </div>
          {tags && tags.length > 0 && (
            <div className="flex gap-1">
              {tags.slice(0, 3).map((tag) => (
                <span key={tag} className="rounded bg-slate-100 px-2 py-0.5 text-xs text-slate-500">
                  {tag}
                </span>
              ))}
            </div>
          )}
        </div>
      </div>
    </article>
  )
}
