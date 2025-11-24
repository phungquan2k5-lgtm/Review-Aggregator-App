// src/components/ProductDetail.jsx
import { useEffect, useState, useMemo } from 'react'
import { useParams, useNavigate } from 'react-router-dom'
import PropTypes from 'prop-types'

const REVIEWS_PER_PAGE = 8

export default function ProductDetail({ backend, backendAvailable }) {
  const { id } = useParams()
  const navigate = useNavigate()

  const [product, setProduct] = useState(null)
  const [reviews, setReviews] = useState([])
  const [loadingProduct, setLoadingProduct] = useState(true)
  const [loadingReviews, setLoadingReviews] = useState(true)
  const [fetching, setFetching] = useState(false)
  const [error, setError] = useState(null)

  const [search, setSearch] = useState('')
  const [sourceFilter, setSourceFilter] = useState('all')
  const [ratingFilter, setRatingFilter] = useState('all')
  const [onlyVerified, setOnlyVerified] = useState(false)
  const [sortBy, setSortBy] = useState('newest')

  // pagination state for review
  const [reviewPage, setReviewPage] = useState(1)

  const formatDateTime = dt => {
    if (!dt) return ''
    const d = new Date(dt)
    if (Number.isNaN(d.getTime())) return dt
    return d.toLocaleString()
  }

  // When changing filter/search/sort -> return to page 1
  useEffect(() => {
    setReviewPage(1)
  }, [search, sourceFilter, ratingFilter, sortBy])

  // ----------- LOAD PRODUCT -----------
  useEffect(() => {
    if (backendAvailable === false) {
      setError('Backend is unavailable')
      setLoadingProduct(false)
      return
    }

    setLoadingProduct(true)
    fetch(`${backend}/products/${id}`)
      .then(r => {
        if (!r.ok) throw new Error('Product not found')
        return r.json()
      })
      .then(p => {
        setProduct(p)
        setError(null)
      })
      .catch(err => {
        console.error(err)
        setError(err.message)
      })
      .finally(() => setLoadingProduct(false))
  }, [id, backend, backendAvailable])

  // ----------- LOAD REVIEWS -----------
  const loadReviews = async () => {
    setLoadingReviews(true)
    try {
      const r = await fetch(`${backend}/products/${id}/reviews`)
      if (!r.ok) throw new Error('Failed to load reviews')
      const body = await r.json()
      const list = Array.isArray(body) ? body : body.data || []
      setReviews(list)
    } catch (err) {
      console.error(err)
    } finally {
      setLoadingReviews(false)
    }
  }

  useEffect(() => {
    if (backendAvailable !== false) loadReviews()
  }, [id, backend, backendAvailable])

  // ----------- FETCH REVIEWS -----------
  const handleFetchReviews = async () => {
    setFetching(true)
    try {
      const res = await fetch(`${backend}/products/${id}/fetch`, {
        method: 'POST',
      })
      if (!res.ok) throw new Error('Fetch failed')
      await loadReviews()
    } catch (err) {
      console.error(err)
      alert('Failed to fetch reviews from scraper.')
    } finally {
      setFetching(false)
    }
  }

  // ----------- DERIVED STATS + FILTER + CHART DATA -----------
  const {
    paginatedReviews,
    filteredCount,
    totalReviews,
    ratingStats,
    sourceStats,
    avgRating,
    totalPages,
    verifiedCount,
    topSource,
    timeSeriesPoints,
    timeSeriesMax,
    timeWindowLabel,
    topTrendPoint,
    ratingBySource,
  } = useMemo(() => {
    const normalizedSourceFilter = sourceFilter === 'walmart_api' ? 'all' : sourceFilter
    const total = reviews.length
    const ratingCounts = { 1: 0, 2: 0, 3: 0, 4: 0, 5: 0 }
    const sourceCounts = {}
    const sourceRatings = {}
    const timelineBuckets = {}
    let sumRating = 0

    for (const r of reviews) {
      const rating = Number(r.rating) || 0
      if (rating >= 1 && rating <= 5) {
        ratingCounts[rating] += 1
        sumRating += rating

      }

      if (r.source) {
        sourceCounts[r.source] = (sourceCounts[r.source] || 0) + 1
        if (!sourceRatings[r.source]) {
          sourceRatings[r.source] = { total: 0, ratingSum: 0, ratingCount: 0 }
        }
        sourceRatings[r.source].total += 1
        if (rating >= 1 && rating <= 5) {
          sourceRatings[r.source].ratingSum += rating
          sourceRatings[r.source].ratingCount += 1
        }
      }

      const timestamp = r.date || r.created_at
      if (timestamp) {
        const dateObj = new Date(timestamp)
        if (!Number.isNaN(dateObj.getTime())) {
          const key = dateObj.toISOString().slice(0, 10)
          timelineBuckets[key] = (timelineBuckets[key] || 0) + 1
        }
      }
    }

    const average = total > 0 ? sumRating / total : 0

    // filter + search + sort
    let result = [...reviews]
    if (normalizedSourceFilter !== 'all') {
      result = result.filter(
        r => String(r.source).toLowerCase() === normalizedSourceFilter.toLowerCase(),
      )
    }
    if (onlyVerified) {
      result = result.filter(r => r.verifiedPurchase)
    }
    if (ratingFilter !== 'all') {
      const rf = Number(ratingFilter)
      result = result.filter(r => Number(r.rating) === rf)
    }
    if (search.trim()) {
      const q = search.trim().toLowerCase()
      result = result.filter(r => {
        const title = (r.title || '').toLowerCase()
        const body = (r.body || r.content || '').toLowerCase()
        return title.includes(q) || body.includes(q)
      })
    }

    result.sort((a, b) => {
      if (sortBy === 'rating-high') return (b.rating || 0) - (a.rating || 0)
      if (sortBy === 'rating-low') return (a.rating || 0) - (b.rating || 0)
      if (sortBy === 'oldest')
        return new Date(a.date || a.created_at) - new Date(b.date || b.created_at)
      return new Date(b.date || b.created_at) - new Date(a.date || a.created_at) // newest
    })

    const filteredCount = result.length
    const totalPages =
      filteredCount === 0
        ? 1
        : Math.max(1, Math.ceil(filteredCount / REVIEWS_PER_PAGE))
    const currentPage = Math.min(Math.max(1, reviewPage), totalPages)
    const start = (currentPage - 1) * REVIEWS_PER_PAGE
    const paginated = result.slice(start, start + REVIEWS_PER_PAGE)

    const verifiedFiltered = result.filter(r => r.verifiedPurchase)
    const topSourceEntry = Object.entries(sourceCounts).sort((a, b) => b[1] - a[1])[0]
    const topSource = topSourceEntry ? topSourceEntry[0] : null

    const timelinePoints = Object.entries(timelineBuckets)
      .map(([isoDate, count]) => {
        const dateObj = new Date(isoDate)
        return {
          isoDate,
          count,
          label: dateObj.toLocaleDateString(undefined, { month: 'short', day: 'numeric' }),
        }
      })
      .sort((a, b) => new Date(a.isoDate) - new Date(b.isoDate))
    const trimmedTimeline = timelinePoints.slice(-8)
    const timelinePeak = trimmedTimeline.reduce(
      (best, point) => (point.count > (best?.count || 0) ? point : best),
      null,
    )
    const timelineMax = trimmedTimeline.reduce((max, point) => Math.max(max, point.count), 0)
    const windowLabel =
      trimmedTimeline.length > 1
        ? `${trimmedTimeline[0].label} – ${trimmedTimeline[trimmedTimeline.length - 1].label}`
        : trimmedTimeline[0]?.label || 'No data yet'

    const ratingBySource = Object.entries(sourceRatings).map(([src, data]) => ({
      source: src,
      average: data.ratingCount > 0 ? data.ratingSum / data.ratingCount : 0,
      total: data.total,
    }))
    ratingBySource.sort((a, b) => {
      if (b.average === a.average) return b.total - a.total
      return b.average - a.average
    })

    return {
      paginatedReviews: paginated,
      filteredCount,
      totalReviews: total,
      ratingStats: ratingCounts,
      sourceStats: sourceCounts,
      avgRating: average,
      totalPages,
      verifiedCount: verifiedFiltered.length,
      topSource,
      timeSeriesPoints: trimmedTimeline,
      timeSeriesMax: timelineMax || 1,
      timeWindowLabel: windowLabel,
      topTrendPoint: timelinePeak,
      ratingBySource,
    }
  }, [reviews, search, sourceFilter, ratingFilter, sortBy, reviewPage, onlyVerified])

  let sentimentLabel = 'Very Negative'
  let sentimentColor = 'text-red-500'
  if (avgRating >= 4.5) {
    sentimentLabel = 'Excellent'
    sentimentColor = 'text-emerald-500'
  } else if (avgRating >= 3.5) {
    sentimentLabel = 'Very Positive'
    sentimentColor = 'text-emerald-500'
  } else if (avgRating >= 2.5) {
    sentimentLabel = 'Mixed'
    sentimentColor = 'text-yellow-500'
  } else if (avgRating >= 1.5) {
    sentimentLabel = 'Negative'
    sentimentColor = 'text-orange-500'
  }

  const timelinePeakLabel = topTrendPoint
    ? `${topTrendPoint.label} · ${topTrendPoint.count} reviews`
    : 'No spikes detected'

  const verifiedPercent =
    filteredCount > 0 ? Math.round((verifiedCount / filteredCount) * 100) : 0
  const safeTopSource = topSource || 'No source data'
  const selectableSources = Object.keys(sourceStats).filter(src => src !== 'walmart_api')

  // ----------- RENDER -----------
  if (backendAvailable === false) {
    return (
      <div className="p-4 rounded bg-red-50 border border-red-200 text-red-800">
        Cannot load product: backend is unavailable.
      </div>
    )
  }

  if (loadingProduct) {
    return <div className="py-8 text-center text-slate-300">Loading product...</div>
  }

  if (error || !product) {
    return (
      <div className="p-4 rounded bg-red-50 border border-red-200 text-red-800">
        {error || 'Product not found'}
      </div>
    )
  }


  return (
    <div className="max-w-6xl mx-auto space-y-8">
      <button
        className="inline-flex items-center gap-2 text-sm font-semibold text-emerald-400 hover:text-emerald-300"
        onClick={() => navigate(-1)}
      >
        {'<'} Back to catalog
      </button>

      <section className="rounded-[36px] border border-emerald-100/40 bg-gradient-to-br from-slate-900 via-slate-800 to-emerald-900 p-6 sm:p-8 shadow-2xl shadow-emerald-900/40 space-y-6 text-white">
        <div className="grid gap-6 lg:grid-cols-[minmax(0,320px),1fr] items-start">
          <div className="overflow-hidden rounded-3xl border border-white/20 bg-white/10">
            <img
              src={
                product.image_url ||
                'https://placehold.co/600x400?text=No+Image'
              }
              alt={
                product.image_url
                  ? `${product.name} product image`
                  : 'No image available'
              }
              className="h-72 w-full object-cover"
            />
          </div>

          <div className="space-y-4">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.35em] text-emerald-300">
                {product.category_name || 'Uncategorized'}
              </p>
              <div className="mt-3 flex flex-col gap-2 md:flex-row md:items-center md:justify-between">
                <h1 className="text-3xl font-bold">{product.name}</h1>
                <div className="text-3xl font-semibold">
                  ${Number(product.price).toFixed(2)}
                </div>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-white/80">
              {product.description ||
                'No detailed description has been provided for this product yet.'}
            </p>
            <div className="text-xs text-white/60 space-y-1">
              {product.created_at && (
                <div>
                  Added{' '}
                  <time dateTime={product.created_at}>
                    {formatDateTime(product.created_at)}
                  </time>
                </div>
              )}
              {product.updated_at && (
                <div>
                  Updated{' '}
                  <time dateTime={product.updated_at}>
                    {formatDateTime(product.updated_at)}
                  </time>
                </div>
              )}
            </div>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-white/60">Average rating</p>
            <p className="mt-2 text-3xl font-bold">
              {avgRating.toFixed(1)} <span className="text-base font-medium text-white/60">/5</span>
            </p>
            <p className={`text-sm font-semibold ${sentimentColor}`}>{sentimentLabel}</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-white/60">Reviews synced</p>
            <p className="mt-2 text-3xl font-bold">{totalReviews}</p>
            <p className="text-sm text-white/60">Records across all sources</p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-white/60">Verified share</p>
            <p className="mt-2 text-3xl font-bold">{verifiedPercent}%</p>
            <p className="text-sm text-white/60">
              {verifiedCount} of {filteredCount || 0} in current view
            </p>
          </div>
          <div className="rounded-2xl border border-white/20 bg-white/5 p-4">
            <p className="text-xs uppercase tracking-wide text-white/60">Top source</p>
            <p className="mt-2 text-xl font-semibold">{safeTopSource}</p>
            <p className="text-sm text-white/60">
              {Object.keys(sourceStats).length} sources tracked
            </p>
          </div>
        </div>
      </section>

      <section className="rounded-[36px] border border-slate-100/70 bg-white/90 p-6 sm:p-8 shadow-xl shadow-emerald-100/50 space-y-8">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.3em] text-slate-400">
              Customer intelligence
            </p>
            <h2 className="mt-1 text-2xl font-bold text-slate-900">Reviews & insights</h2>
          </div>
          <div className="flex flex-wrap items-center gap-3">
            <button
              className="inline-flex items-center justify-center rounded-2xl bg-emerald-500 px-4 py-2 text-sm font-semibold text-white shadow hover:bg-emerald-400 focus:outline-none focus:ring-2 focus:ring-emerald-200 disabled:opacity-60"
              onClick={handleFetchReviews}
              disabled={fetching}
            >
              {fetching ? 'Fetching...' : 'Fetch reviews'}
            </button>
          </div>
        </div>

        <div className="grid gap-8 lg:grid-cols-3">
          <div className="space-y-6 lg:col-span-2">
            <div>
              <label className="text-sm font-semibold text-slate-700">Search reviews</label>
              <div className="relative mt-2">
                <span className="pointer-events-none absolute inset-y-0 left-4 flex items-center text-slate-400">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    className="h-4 w-4"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                  >
                    <circle cx="11" cy="11" r="8" />
                    <line x1="21" y1="21" x2="16.65" y2="16.65" />
                  </svg>
                </span>
                <input
                  type="text"
                  value={search}
                  onChange={e => setSearch(e.target.value)}
                  placeholder="Search by title or content..."
                  className="w-full rounded-2xl border-2 border-slate-200 bg-white px-11 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-indigo-400 focus:outline-none focus:ring-4 focus:ring-indigo-100"
                />
              </div>
            </div>

              <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4 flex flex-wrap items-center gap-4 text-sm text-slate-600">
              <div className="flex items-center gap-2">
                <span>Source</span>
                <select
                  value={sourceFilter}
                  onChange={e => setSourceFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-indigo-400 focus:outline-none"
                >
                  <option value="all">All</option>
                  {selectableSources.map(src => (
                    <option key={src} value={src}>
                      {src}
                    </option>
                  ))}
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span>Rating</span>
                <select
                  value={ratingFilter}
                  onChange={e => setRatingFilter(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-indigo-400 focus:outline-none"
                >
                  <option value="all">All</option>
                  <option value="5">5 stars</option>
                  <option value="4">4 stars</option>
                  <option value="3">3 stars</option>
                  <option value="2">2 stars</option>
                  <option value="1">1 star</option>
                </select>
              </div>
              <div className="flex items-center gap-2">
                <span>Sort</span>
                <select
                  value={sortBy}
                  onChange={e => setSortBy(e.target.value)}
                  className="rounded-xl border border-slate-300 bg-white px-3 py-1.5 text-sm focus:border-indigo-400 focus:outline-none"
                >
                  <option value="newest">Newest first</option>
                  <option value="oldest">Oldest first</option>
                  <option value="rating-high">Rating high-low</option>
                  <option value="rating-low">Rating low-high</option>
                </select>
              </div>
              <label className="flex items-center gap-2">
                <input
                  type="checkbox"
                  checked={onlyVerified}
                  onChange={e => setOnlyVerified(e.target.checked)}
                  className="h-4 w-4 rounded border-slate-300 text-indigo-600 focus:ring-indigo-500"
                />
                Only verified
              </label>
              <div className="ml-auto text-xs font-semibold uppercase tracking-wide text-slate-400">
                Showing {filteredCount} of {totalReviews}
              </div>
            </div>

            {loadingReviews ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-white/60 py-8 text-center text-sm text-slate-500">
                Loading reviews...
              </div>
            ) : paginatedReviews.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-slate-200 bg-slate-50 py-10 text-center text-sm text-slate-500">
                {totalReviews === 0
                  ? 'No reviews yet. Use fetch actions above to populate data.'
                  : 'No reviews match the current filters.'}
              </div>
            ) : (
              <>
                <ul className="space-y-4">
                  {paginatedReviews.map((r, index) => {
                    const initials = (r.author || 'Anonymous')
                      .split(' ')
                      .filter(Boolean)
                      .map(part => part[0]?.toUpperCase())
                      .slice(0, 2)
                      .join('')
                    const avatarColors = ['#6366f1', '#22c55e', '#f97316', '#06b6d4', '#eab308']
                    const color = avatarColors[Math.abs((r.author || 'anon').length) % avatarColors.length]
                    const reviewKey = r.id || `${r.source || 'source'}-${r.review_id || index}`

                    return (
                      <li
                        key={reviewKey}
                        className="rounded-2xl border border-slate-200 bg-white/95 p-4 shadow-sm hover:shadow-md"
                      >
                        <div className="flex items-start justify-between gap-4">
                          <div className="flex items-start gap-3">
                            <div
                              className="h-10 w-10 rounded-full text-sm font-semibold text-white flex items-center justify-center"
                              style={{ backgroundColor: color }}
                              aria-hidden="true"
                            >
                              {initials || 'A'}
                            </div>
                            <div className="space-y-1">
                              <div className="flex flex-wrap items-center gap-2">
                                <span className="font-semibold text-slate-900">
                                  {r.author || 'Anonymous'}
                                </span>
                                {r.verifiedPurchase && (
                                  <span className="inline-flex items-center gap-1 rounded-full border border-emerald-200 bg-emerald-50 px-2 py-0.5 text-[11px] font-semibold text-emerald-700">
                                    <svg
                                      xmlns="http://www.w3.org/2000/svg"
                                      className="h-3 w-3"
                                      fill="none"
                                      viewBox="0 0 24 24"
                                      stroke="currentColor"
                                      strokeWidth="2"
                                    >
                                      <path
                                        strokeLinecap="round"
                                        strokeLinejoin="round"
                                        d="M9 12l2 2 4-4m5 2a9 9 0 11-18 0 9 9 0 0118 0z"
                                      />
                                    </svg>
                                    Verified
                                  </span>
                                )}
                                {r.source && (
                                  <span className="text-xs rounded-full bg-slate-100 px-2 py-0.5 text-slate-600">
                                    {r.source}
                                  </span>
                                )}
                              </div>
                              <div className="flex items-center gap-2 text-sm text-slate-600">
                                <div className="flex items-center gap-1 text-amber-500" aria-label={`${r.rating || 0} out of 5`}>
                                  {[1, 2, 3, 4, 5].map(star => (
                                    <svg
                                      key={star}
                                      xmlns="http://www.w3.org/2000/svg"
                                      viewBox="0 0 24 24"
                                      className="h-4 w-4"
                                      fill={star <= (r.rating || 0) ? 'currentColor' : 'none'}
                                      stroke="currentColor"
                                      strokeWidth="1.5"
                                    >
                                      <path d="M12 2l3.09 6.26 6.91.99-5 4.87 1.18 6.88L12 17.77l-6.18 3.23 1.18-6.88-5-4.87 6.91-.99z" />
                                    </svg>
                                  ))}
                                </div>
                                {r.rating && <span className="font-semibold text-slate-800">{r.rating}/5</span>}
                              </div>
                            </div>
                          </div>
                          {(r.date || r.created_at) && (
                            <time
                              className="text-xs text-slate-400"
                              dateTime={r.date || r.created_at}
                            >
                              {formatDateTime(r.date || r.created_at)}
                            </time>
                          )}
                        </div>
                        {r.title && (
                          <div className="mt-3 text-base font-semibold text-slate-900">
                            {r.title}
                          </div>
                        )}
                        {(r.body || r.content) && (
                          <p className="mt-1 text-sm text-slate-600 whitespace-pre-line">
                            {r.body || r.content}
                          </p>
                        )}
                      </li>
                    )
                  })}
                </ul>

                {totalPages > 1 && (
                  <nav
                    className="flex flex-col gap-3 rounded-2xl border border-slate-200 bg-slate-50/80 p-4 text-sm text-slate-600 sm:flex-row sm:items-center sm:justify-between"
                    aria-label="Review pagination"
                  >
                    <button
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                      onClick={() => setReviewPage(p => Math.max(1, p - 1))}
                      disabled={reviewPage == 1}
                    >
                      Previous
                    </button>
                    <div className="text-xs font-semibold tracking-wide text-slate-500">
                      Page {reviewPage} of {totalPages}
                    </div>
                    <button
                      className="inline-flex items-center justify-center rounded-xl border border-slate-200 bg-white px-4 py-2 font-semibold text-slate-600 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600 disabled:cursor-not-allowed disabled:opacity-40"
                      onClick={() => setReviewPage(p => Math.min(totalPages, p + 1))}
                      disabled={reviewPage == totalPages}
                    >
                      Next
                    </button>
                  </nav>
                )}
              </>
            )}
          </div>

          <aside className="space-y-5">
            <div className="rounded-2xl border border-slate-200 bg-white/95 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Time top trend</p>
                  <p className="text-sm font-semibold text-slate-900">{timelinePeakLabel}</p>
                </div>
                <span className="text-xs text-slate-500">{timeWindowLabel}</span>
              </div>
              {timeSeriesPoints.length === 0 ? (
                <p className="mt-4 text-sm text-slate-500">No timeline data yet.</p>
              ) : (
                <div className="mt-4 flex items-end gap-2">
                  {timeSeriesPoints.map(point => (
                    <div key={point.isoDate} className="flex-1">
                      <div className="flex flex-col items-center gap-2 text-[11px] text-slate-500">
                        <div className="flex h-24 w-full items-end rounded-full bg-slate-100">
                          <div
                            className="w-full rounded-full bg-gradient-to-t from-sky-200 to-sky-500"
                            style={{ height: `${Math.max((point.count / timeSeriesMax) * 100, 6)}%` }}
                          />
                        </div>
                        <span className="text-xs font-semibold text-slate-700">{point.count}</span>
                        <span className="text-[10px] text-slate-400">{point.label}</span>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>

            <div className="rounded-2xl border border-slate-200 bg-slate-50/80 p-4">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-xs uppercase tracking-wide text-slate-400">Average score</p>
                  <p className="text-4xl font-bold text-slate-900">{avgRating.toFixed(1)}</p>
                </div>
                <div className="text-right">
                  <p className={`text-sm font-semibold ${sentimentColor}`}>{sentimentLabel}</p>
                  <p className="text-xs text-slate-500">{totalReviews} total reviews</p>
                </div>
              </div>
              <div className="mt-4 text-sm text-slate-600">
                <p className="text-xs uppercase tracking-wide text-slate-400">Sources</p>
                {Object.keys(sourceStats).length === 0 ? (
                  <p className="mt-2 text-sm text-slate-500">No source data available.</p>
                ) : (
                  <ul className="mt-2 space-y-1 text-xs">
                    {Object.entries(sourceStats).map(([src, count]) => (
                      <li key={src} className="flex items-center justify-between">
                        <span>{src}</span>
                        <span>
                          {count} (
                          {totalReviews > 0 ? Math.round((count / totalReviews) * 100) : 0}%
                          )
                        </span>
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
              <p className="text-sm font-semibold text-slate-900">Rating distribution</p>
              <div className="mt-3 space-y-2 text-xs text-slate-600">
                {[5, 4, 3, 2, 1].map(star => {
                  const count = ratingStats[star] || 0
                  const percent = totalReviews > 0 ? (count / totalReviews) * 100 : 0
                  return (
                    <div key={star} className="flex items-center gap-3">
                      <span className="w-16 font-medium text-slate-700">{star} stars</span>
                      <div className="flex-1 h-2 rounded-full bg-slate-200">
                        <div
                          className="h-full rounded-full bg-indigo-500"
                          style={{ width: `${percent}%` }}
                        />
                      </div>
                      <span className="w-12 text-right">
                        {count} ({Math.round(percent)}%)
                      </span>
                    </div>
                  )
                })}
              </div>
            </div>

            <div className="rounded-2xl border border-slate-200 bg-white/90 p-4">
              <p className="text-sm font-semibold text-slate-900">Rating by source</p>
              {ratingBySource.length === 0 ? (
                <p className="mt-3 text-sm text-slate-500">Not enough per-source data yet.</p>
              ) : (
                <ul className="mt-4 space-y-3 text-sm text-slate-600">
                  {ratingBySource.map(item => {
                    const fillPercent = Math.min(100, Math.max(0, (item.average / 5) * 100))
                    return (
                      <li key={item.source}>
                        <div className="flex items-center justify-between text-xs text-slate-500">
                          <span className="font-semibold text-slate-700">{item.source}</span>
                          <span>
                            {item.average.toFixed(1)} / 5 ({item.total}{' '}
                            {item.total === 1 ? 'review' : 'reviews'})
                          </span>
                        </div>
                        <div className="mt-2 h-2 rounded-full bg-slate-200">
                          <div
                            className="h-full rounded-full bg-gradient-to-r from-emerald-400 to-sky-500"
                            style={{ width: `${fillPercent}%` }}
                          />
                        </div>
                      </li>
                    )
                  })}
                </ul>
              )}
            </div>

          </aside>
        </div>
      </section>
    </div>
  )
}

ProductDetail.propTypes = {
  backend: PropTypes.string.isRequired,
  backendAvailable: PropTypes.bool,
}
