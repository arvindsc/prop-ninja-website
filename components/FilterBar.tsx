'use client'

import { useRouter, useSearchParams, usePathname } from 'next/navigation'

interface FilterOption {
  label: string
  value: string
}

interface FilterBarProps {
  categories?: FilterOption[]
  states?: FilterOption[]
  tags?: FilterOption[]
}

export function FilterBar({ categories, states, tags }: FilterBarProps) {
  const router = useRouter()
  const pathname = usePathname()
  const searchParams = useSearchParams()

  function updateFilter(key: string, value: string) {
    const params = new URLSearchParams(searchParams.toString())
    if (value) {
      params.set(key, value)
    } else {
      params.delete(key)
    }
    params.delete('page')
    router.push(`${pathname}?${params.toString()}`)
  }

  const selectClass =
    'rounded-lg border border-slate-300 bg-white px-3 py-2 text-sm text-slate-700 focus:border-emerald-500 focus:outline-none focus:ring-1 focus:ring-emerald-500'

  return (
    <div className="flex flex-wrap gap-3">
      {categories && categories.length > 0 && (
        <select
          className={selectClass}
          value={searchParams.get('category') || ''}
          onChange={(e) => updateFilter('category', e.target.value)}
        >
          <option value="">All Categories</option>
          {categories.map((cat) => (
            <option key={cat.value} value={cat.value}>
              {cat.label}
            </option>
          ))}
        </select>
      )}

      {states && states.length > 0 && (
        <select
          className={selectClass}
          value={searchParams.get('state') || ''}
          onChange={(e) => updateFilter('state', e.target.value)}
        >
          <option value="">All States</option>
          {states.map((s) => (
            <option key={s.value} value={s.value}>
              {s.label}
            </option>
          ))}
        </select>
      )}

      {tags && tags.length > 0 && (
        <select
          className={selectClass}
          value={searchParams.get('tag') || ''}
          onChange={(e) => updateFilter('tag', e.target.value)}
        >
          <option value="">All Tags</option>
          {tags.map((tag) => (
            <option key={tag.value} value={tag.value}>
              {tag.label}
            </option>
          ))}
        </select>
      )}

      <select
        className={selectClass}
        value={searchParams.get('sort') || 'newest'}
        onChange={(e) => updateFilter('sort', e.target.value)}
      >
        <option value="newest">Newest First</option>
        <option value="oldest">Oldest First</option>
        <option value="featured">Featured</option>
      </select>
    </div>
  )
}
