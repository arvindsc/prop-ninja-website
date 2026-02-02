interface MetricRowProps {
  label: string
  value: string | number
  trend?: 'up' | 'down' | 'neutral'
  suffix?: string
}

export function MetricRow({ label, value, trend, suffix }: MetricRowProps) {
  const trendIcon = trend === 'up' ? '↑' : trend === 'down' ? '↓' : '→'
  const trendColor =
    trend === 'up' ? 'text-emerald-600' : trend === 'down' ? 'text-red-600' : 'text-slate-400'

  return (
    <div className="metric-row">
      <span className="text-sm text-slate-600">{label}</span>
      <div className="flex items-center gap-2">
        <span className="text-sm font-semibold text-slate-900">
          {value}{suffix}
        </span>
        {trend && (
          <span className={`text-xs font-medium ${trendColor}`}>{trendIcon}</span>
        )}
      </div>
    </div>
  )
}
