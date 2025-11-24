import React, { useMemo } from 'react'
import PropTypes from 'prop-types'

const sourceBadgeClass = source => {
  switch ((source || '').toLowerCase()) {
    case 'amazon':
      return 'border-orange-400/40 bg-orange-500/20 text-orange-100'
    case 'bestbuy':
      return 'border-blue-400/40 bg-blue-500/20 text-blue-100'
    case 'walmart':
      return 'border-green-400/40 bg-green-500/20 text-green-100'
    default:
      return 'border-white/20 bg-white/10 text-white/70'
  }
}

const getSentiment = average => {
  if (average >= 4.5) return { label: 'Very positive', color: 'text-emerald-300', icon: '\u2197' }
  if (average >= 3.5) return { label: 'Positive', color: 'text-emerald-200', icon: '\u2197' }
  if (average >= 2.5) return { label: 'Neutral', color: 'text-amber-200', icon: '\u2192' }
  if (average >= 1.5) return { label: 'Negative', color: 'text-rose-200', icon: '\u2198' }
  return { label: 'Very negative', color: 'text-rose-300', icon: '\u2198' }
}

const getTrendIndicator = histogram => {
  if (!histogram) return { trend: 'stable', percentage: 0 }
  const positive = (histogram[5] || 0) + (histogram[4] || 0)
  const negative = (histogram[1] || 0) + (histogram[2] || 0)
  const total = positive + negative
  if (total === 0) return { trend: 'stable', percentage: 0 }
  const percentage = (positive / total) * 100
  if (percentage > 66) return { trend: 'up', percentage }
  if (percentage < 34) return { trend: 'down', percentage }
  return { trend: 'stable', percentage }
}

function Skeleton() {
  return (
    <div className="space-y-3 text-white/50">
      <div className="h-10 w-32 rounded bg-white/10" />
      <div className="h-5 w-48 rounded bg-white/10" />
      <div className="space-y-2">
        <div className="h-3 w-full rounded bg-white/10" />
        <div className="h-3 w-5/6 rounded bg-white/10" />
        <div className="h-3 w-2/3 rounded bg-white/10" />
      </div>
    </div>
  )
}

export default function ReviewStats({ stats, loading }) {
  const { overallAverage = 0, totalReviews = 0, sourceBreakdown = [], ratingHistogram = {} } = stats || {}

  const histogram = useMemo(() => {
    const total = totalReviews || Object.values(ratingHistogram).reduce((sum, value = 0) => sum + value, 0)
    return [5, 4, 3, 2, 1].map(rating => {
      const count = ratingHistogram[rating] || 0
      const percent = total ? Math.round((count / total) * 100) : 0
      return { rating, count, percent }
    })
  }, [ratingHistogram, totalReviews])

  const sentiment = useMemo(() => getSentiment(overallAverage), [overallAverage])
  const trend = useMemo(() => getTrendIndicator(ratingHistogram), [ratingHistogram])

  if (loading) {
    return (
      <section aria-live="polite" className="rounded-[28px] border border-white/10 bg-slate-900/50 p-4 sm:p-6">
        <Skeleton />
      </section>
    )
  }

  return (
    <section
      aria-label="Review statistics"
      className="space-y-6 rounded-[28px] border border-white/10 bg-slate-900/50 p-4 sm:p-6 text-white"
    >
      <div className="space-y-2">
        <p className="text-xs uppercase tracking-[0.4em] text-white/50">Average rating</p>
        <div className="flex items-baseline justify-between gap-4">
          <div className="flex items-baseline gap-3">
            <span className="text-5xl font-semibold">{overallAverage.toFixed(1)}</span>
            <span className={`text-sm font-semibold ${sentiment.color}`}>
              {sentiment.icon} {sentiment.label}
            </span>
          </div>

          <div className="text-right text-xs text-white/60">
            <p>Total reviews</p>
            <p className="text-lg font-semibold text-white">{totalReviews}</p>
          </div>
        </div>

        <div className="text-xs text-white/60">
          Live trend{' '}
          <span
            className={`font-semibold ${
              trend.trend === 'up' ? 'text-emerald-300' : trend.trend === 'down' ? 'text-rose-300' : 'text-white/60'
            }`}
          >
            {trend.trend === 'up' ? '\u2197' : trend.trend === 'down' ? '\u2198' : '\u2192'} {Math.round(trend.percentage)}%
          </span>
        </div>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-[0.4em] text-white/50">By source</h4>
        <ul className="mt-3 space-y-3">
          {sourceBreakdown && sourceBreakdown.length ? (
            sourceBreakdown.map(s => {
              const percent = Math.round(((s.average || 0) / 5) * 100)
              return (
                <li
                  key={s.source}
                  className="flex items-center justify-between gap-4 rounded-2xl border border-white/10 bg-white/5 px-4 py-3"
                >
                  <div className="flex flex-col gap-1">
                    <span
                      className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${sourceBadgeClass(
                        s.source,
                      )}`}
                    >
                      {s.source}
                    </span>
                    <span className="text-xs text-white/60">{s.count} reviews</span>
                    <div className="mt-1 h-1.5 w-28 rounded-full bg-white/10">
                      <div className="h-full rounded-full bg-white/70" style={{ width: `${percent}%` }} />
                    </div>
                  </div>
                  <div className="text-right">
                    <p className="text-lg font-semibold text-white">
                      {s.average.toFixed(1)}{' '}
                      <span className="text-base font-medium text-white/70">{'\u2605'}</span>
                    </p>
                    <p className="text-xs text-white/60">avg score</p>
                  </div>
                </li>
              )
            })
          ) : (
            <li className="text-sm text-white/60">No source data</li>
          )}
        </ul>
      </div>

      <div>
        <h4 className="text-xs uppercase tracking-[0.4em] text-white/50">Rating distribution</h4>
        <div className="mt-3 space-y-2">
          {histogram.map(row => (
            <div key={row.rating} className="flex items-center gap-3">
              <span className="w-10 text-sm text-white/60">
                {row.rating}
                {'\u2605'}
              </span>
              <div className="h-2 flex-1 overflow-hidden rounded-full bg-white/10">
                <div
                  className={`h-full rounded-full ${
                    row.rating >= 4 ? 'bg-emerald-400/80' : row.rating === 3 ? 'bg-amber-300/80' : 'bg-rose-400/80'
                  }`}
                  style={{ width: `${row.percent}%` }}
                  role="progressbar"
                  aria-valuenow={row.percent}
                  aria-valuemin={0}
                  aria-valuemax={100}
                  aria-label={`${row.count} reviews (${row.percent}%)`}
                />
              </div>
              <span className="w-12 text-right text-xs text-white/60">{row.percent}%</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

ReviewStats.propTypes = {
  loading: PropTypes.bool,
  stats: PropTypes.shape({
    overallAverage: PropTypes.number,
    totalReviews: PropTypes.number,
    sourceBreakdown: PropTypes.arrayOf(
      PropTypes.shape({
        source: PropTypes.string.isRequired,
        average: PropTypes.number.isRequired,
        count: PropTypes.number.isRequired,
      }),
    ),
    ratingHistogram: PropTypes.objectOf(PropTypes.number),
  }),
}

ReviewStats.defaultProps = {
  loading: false,
  stats: {
    overallAverage: 0,
    totalReviews: 0,
    sourceBreakdown: [],
    ratingHistogram: { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 },
  },
}
