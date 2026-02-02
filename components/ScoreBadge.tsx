import { getScoreBgColor } from '@/lib/utils'

interface ScoreBadgeProps {
  score: number
  label?: string
  size?: 'sm' | 'md' | 'lg'
}

export function ScoreBadge({ score, label, size = 'md' }: ScoreBadgeProps) {
  const bgColor = getScoreBgColor(score)
  const sizeClasses = {
    sm: 'h-10 w-10 text-xs',
    md: 'h-12 w-12 text-sm',
    lg: 'h-16 w-16 text-lg',
  }

  return (
    <div className="flex flex-col items-center gap-1">
      <div
        className={`inline-flex items-center justify-center rounded-full font-bold text-white ${bgColor} ${sizeClasses[size]}`}
      >
        {score}
      </div>
      {label && (
        <span className="text-xs font-medium text-slate-500">{label}</span>
      )}
    </div>
  )
}
