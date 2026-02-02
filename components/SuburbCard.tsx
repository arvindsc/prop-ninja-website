import Link from 'next/link'
import { ScoreBadge } from './ScoreBadge'
import { formatPrice, formatPercent } from '@/lib/utils'

interface SuburbCardProps {
  suburbName: string
  state: string
  slug: string
  boomScore: number
  medianPrice?: number
  growth12m?: number
  yield?: number
  vacancyRate?: number
}

export function SuburbCard({
  suburbName,
  state,
  slug,
  boomScore,
  medianPrice,
  growth12m,
  yield: rentalYield,
  vacancyRate,
}: SuburbCardProps) {
  return (
    <Link href={`/suburbs/${state.toLowerCase()}/${slug}`} className="card group block">
      <div className="p-6">
        <div className="flex items-start justify-between">
          <div>
            <h3 className="font-bold text-slate-900 transition-colors group-hover:text-emerald-600">
              {suburbName}
            </h3>
            <p className="text-sm text-slate-500">{state}</p>
          </div>
          <ScoreBadge score={boomScore} label="Boom" size="sm" />
        </div>

        <div className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2">
          {medianPrice != null && (
            <div>
              <p className="text-xs text-slate-400">Median Price</p>
              <p className="text-sm font-semibold text-slate-900">{formatPrice(medianPrice)}</p>
            </div>
          )}
          {growth12m != null && (
            <div>
              <p className="text-xs text-slate-400">12m Growth</p>
              <p className={`text-sm font-semibold ${growth12m >= 0 ? 'text-emerald-600' : 'text-red-600'}`}>
                {formatPercent(growth12m)}
              </p>
            </div>
          )}
          {rentalYield != null && (
            <div>
              <p className="text-xs text-slate-400">Yield</p>
              <p className="text-sm font-semibold text-slate-900">{rentalYield.toFixed(1)}%</p>
            </div>
          )}
          {vacancyRate != null && (
            <div>
              <p className="text-xs text-slate-400">Vacancy</p>
              <p className="text-sm font-semibold text-slate-900">{vacancyRate.toFixed(1)}%</p>
            </div>
          )}
        </div>
      </div>
    </Link>
  )
}
