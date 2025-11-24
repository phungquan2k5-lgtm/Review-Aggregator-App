import React from 'react'
import PropTypes from 'prop-types'

const getSourceColors = source => {
  switch ((source || '').toLowerCase()) {
    case 'amazon':
      return { badge: 'border-orange-400/40 bg-orange-500/20 text-orange-100', bar: 'bg-orange-300/80' }
    case 'bestbuy':
      return { badge: 'border-blue-400/40 bg-blue-500/20 text-blue-100', bar: 'bg-blue-300/80' }
    case 'walmart':
      return { badge: 'border-green-400/40 bg-green-500/20 text-green-100', bar: 'bg-green-300/80' }
    default:
      return { badge: 'border-white/20 bg-white/10 text-white/70', bar: 'bg-white/60' }
  }
}

export default function SourceBreakdown({ sourceBreakdown = [], selectedSource = null, onSourceSelect = () => {} }) {
  if (!sourceBreakdown || sourceBreakdown.length === 0) {
    return null
  }

  const sortedSources = [...sourceBreakdown].sort((a, b) => (b.average || 0) - (a.average || 0))

  return (
    <div className="rounded-[28px] border border-white/10 bg-white/5 p-5 text-white">
      <h3 className="text-sm uppercase tracking-[0.4em] text-white/60 mb-4">Rating by source</h3>

      <div className="space-y-4">
        {sortedSources.map(item => {
          const colors = getSourceColors(item.source)
          const percentage = ((item.average || 0) / 5) * 100

          return (
            <button
              type="button"
              key={item.source}
              onClick={() => onSourceSelect(item.source)}
              className={`w-full rounded-2xl border px-4 py-4 text-left transition ${
                selectedSource === item.source
                  ? `${colors.badge} border-current`
                  : 'border-white/15 bg-white/5 text-white/80 hover:border-white/30'
              }`}
            >
              <div className="flex items-center justify-between mb-2">
                <div className="flex items-center gap-2">
                  <span className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${colors.badge}`}>
                    {item.source}
                  </span>
                  <span className="text-xs text-white/60">{item.count} review{item.count !== 1 ? 's' : ''}</span>
                </div>
                <div className="text-lg font-semibold text-white">{item.average ? item.average.toFixed(1) : 'N/A'}</div>
              </div>

              <div className="flex items-center gap-2">
                <div className="flex-1 h-2 rounded-full bg-white/10 overflow-hidden">
                  <div className={`h-full rounded-full ${colors.bar}`} style={{ width: `${percentage}%` }} />
                </div>
                <div className="w-10 text-right text-xs text-white/60">{Math.round(percentage)}%</div>
              </div>
            </button>
          )
        })}
      </div>

      <p className="mt-4 text-xs text-white/60">Tap a source to sync the review list.</p>
    </div>
  )
}

SourceBreakdown.propTypes = {
  sourceBreakdown: PropTypes.arrayOf(
    PropTypes.shape({
      source: PropTypes.string.isRequired,
      average: PropTypes.number,
      count: PropTypes.number,
    }),
  ),
  selectedSource: PropTypes.string,
  onSourceSelect: PropTypes.func,
}
