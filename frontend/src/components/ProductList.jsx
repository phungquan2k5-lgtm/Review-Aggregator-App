// src/components/ProductList.jsx
import { useState, useEffect, useCallback } from 'react'
import PropTypes from 'prop-types'
import { Link } from 'react-router-dom'

const ROW_ACCENTS = [
  {
    badge: 'bg-sky-50 text-sky-700 border border-sky-100',
    bar: 'from-sky-300 to-sky-500',
    thumb: 'border-sky-100 bg-sky-50',
  },
  {
    badge: 'bg-rose-50 text-rose-700 border border-rose-100',
    bar: 'from-rose-300 to-orange-400',
    thumb: 'border-rose-100 bg-rose-50',
  },
  {
    badge: 'bg-emerald-50 text-emerald-700 border border-emerald-100',
    bar: 'from-emerald-300 to-teal-400',
    thumb: 'border-emerald-100 bg-emerald-50',
  },
  {
    badge: 'bg-indigo-50 text-indigo-700 border border-indigo-100',
    bar: 'from-indigo-300 to-purple-400',
    thumb: 'border-indigo-100 bg-indigo-50',
  },
]

// Product catalog with pagination + category filter (filter UI handled by parent)
export default function ProductList({
  categories = [],
  backend,
  backendAvailable = null,
  searchTerm = '',
  categoryFilter = '',
}) {
  const [page, setPage] = useState(1)
  const [perPage] = useState(6)
  const [products, setProducts] = useState([])
  const [meta, setMeta] = useState({
    total: 0,
    page: 1,
    per_page: perPage,
    total_pages: 1,
  })
  const [loading, setLoading] = useState(false)

  const fetchPage = useCallback(
    async (pageToFetch, categoryId) => {
      setLoading(true)
      try {
        const params = new globalThis.URLSearchParams({
          page: String(pageToFetch),
          per_page: String(perPage),
        })
        if (categoryId) params.set('category_id', categoryId)

        const res = await fetch(`${backend}/products?${params.toString()}`)
        const body = await res.json()

        setProducts(body.data || [])
        setMeta(
          body.meta || {
            total: 0,
            page: pageToFetch,
            per_page: perPage,
            total_pages: 1,
          },
        )
      } catch (err) {
        console.error('Fetch page failed', err)
      } finally {
        setLoading(false)
      }
    },
    [backend, perPage],
  )

  useEffect(() => {
    fetchPage(1, categoryFilter)
    setPage(1)
  }, [categoryFilter, fetchPage])

  useEffect(() => {
    fetchPage(page, categoryFilter)
  }, [page, categoryFilter, fetchPage])

  if (loading) {
    return (
      <div className="py-10 text-center text-slate-500 font-medium">
        Loading products...
      </div>
    )
  }

  if (backendAvailable === false) {
    return (
      <div className="py-8 text-center text-rose-600 bg-rose-50 border border-rose-200 rounded-2xl">
        The backend is currently unavailable. Products cannot be loaded. Please try again later.
      </div>
    )
  }

  if (!products || products.length === 0) {
    return (
      <div className="py-8 text-center text-slate-500 border border-dashed border-slate-300 rounded-2xl bg-slate-50">
        No products yet. Try seeding the database.
      </div>
    )
  }

  // ---- Client-side search on the current page's listing ----
  const normalizedSearch = searchTerm.trim().toLowerCase()
  const visibleProducts = normalizedSearch
    ? products.filter(p => {
        const name = (p.name || '').toLowerCase()
        const desc = (p.description || '').toLowerCase()
        return name.includes(normalizedSearch) || desc.includes(normalizedSearch)
      })
    : products

  return (
    <div className="space-y-8">
      <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Realtime catalog</p>
          <p className="text-3xl font-semibold text-slate-900">Live merch board</p>
          <p className="mt-2 text-sm text-slate-500">
            Showing {visibleProducts.length} of {products.length} loaded items — page {meta.page}
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-3 text-xs font-semibold tracking-wide text-slate-500">
          <span className="rounded-full bg-slate-100 px-3 py-1.5 text-slate-600">
            {meta.total} tracked items
          </span>
          <span className="rounded-full bg-indigo-100 px-3 py-1.5 text-indigo-600">
            Page {meta.page} / {meta.total_pages}
          </span>
        </div>
      </div>

      {visibleProducts.length === 0 && (
        <div className="rounded-[30px] border-2 border-dashed border-slate-300 bg-gradient-to-br from-white to-slate-50 px-6 py-12 text-center text-slate-500">
          No products match your search.
        </div>
      )}

      {visibleProducts.length > 0 && (
        <div
          className="overflow-hidden rounded-[32px] border border-slate-200 bg-white shadow-[0_20px_60px_rgba(15,23,42,0.08)]"
          aria-label="Product catalog"
        >
          <div className="hidden lg:grid grid-cols-[2fr_1fr_1fr_auto] gap-4 border-b border-slate-100 bg-slate-50 px-6 py-4 text-xs font-semibold uppercase tracking-[0.3em] text-slate-500">
            <span>Product</span>
            <span>Commerce</span>
            <span>Signals</span>
            <span />
          </div>
          <ul className="divide-y divide-slate-100">
            {visibleProducts.map((p, idx) => {
              const accent = ROW_ACCENTS[idx % ROW_ACCENTS.length]
              const parsedPrice = Number.parseFloat(p.price)
              const displayPrice = Number.isFinite(parsedPrice) ? `$${parsedPrice.toFixed(2)}` : 'N/A'
              const parsedRating = Number.parseFloat(p.avg_rating)
              const displayRating = Number.isFinite(parsedRating) ? parsedRating.toFixed(1) : '—'
              const ratingPercent = Number.isFinite(parsedRating) ? Math.min(100, Math.max(0, (parsedRating / 5) * 100)) : 0
              const reviewValue = Number(p.review_count)
              const reviewCount = Number.isFinite(reviewValue) ? reviewValue : 0
              const summaryLabel =
                reviewCount > 0 ? `${reviewCount} signal${reviewCount === 1 ? '' : 's'}` : 'Awaiting reviews'

              return (
                <li key={p.id} className="transition hover:bg-slate-50/80 focus-within:bg-slate-50/90">
                  <Link
                    to={`/products/${p.id}`}
                    className="block rounded-[28px] px-4 py-5 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white"
                    aria-label={`View details and reviews for ${p.name}`}
                  >
                    <div className="grid gap-6 lg:grid-cols-[2fr_1fr_1fr_auto] lg:items-center">
                      <div className="flex items-start gap-4">
                        <div className={`relative h-16 w-16 overflow-hidden rounded-2xl border ${accent.thumb}`}>
                          <div className="absolute inset-0 rounded-2xl bg-white/30" aria-hidden="true" />
                          {p.image_url ? (
                            <img
                              src={p.image_url}
                              alt={`${p.name} product image`}
                              className="relative h-full w-full object-cover"
                            />
                          ) : (
                            <span className="relative flex h-full w-full items-center justify-center text-[11px] font-semibold text-slate-400">
                              Preview
                            </span>
                          )}
                        </div>
                        <div className="space-y-2">
                          {p.category_name ? (
                            <span className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${accent.badge}`}>
                              {p.category_name}
                            </span>
                          ) : (
                            <span className="inline-flex items-center rounded-full border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-500">
                              Uncategorized
                            </span>
                          )}
                          <div>
                            <h2 className="text-lg font-semibold text-slate-900">{p.name}</h2>
                            <p className="mt-1 text-sm text-slate-500 line-clamp-2">
                              {p.description ||
                                'Select this listing to stream sentiment, benchmarks, and feed alignment in the detail workspace.'}
                            </p>
                          </div>
                        </div>
                      </div>

                      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-1">
                        <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3 text-center">
                          <p className="text-xs uppercase tracking-wide text-slate-400">Price</p>
                          <p className="mt-1 text-xl font-semibold text-slate-900">{displayPrice}</p>
                        </div>
                        <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3">
                          <p className="text-xs uppercase tracking-wide text-slate-400">Avg rating</p>
                          <div className="mt-1 flex items-baseline gap-2">
                            <span className="text-xl font-semibold text-slate-900">{displayRating}</span>
                            <span className="text-xs text-slate-500">/ 5</span>
                          </div>
                          <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-slate-200">
                            <span
                              className={`block h-full bg-gradient-to-r ${accent.bar}`}
                              style={{ width: `${ratingPercent}%` }}
                            />
                          </div>
                        </div>
                      </div>

                      <div className="space-y-3">
                        <div className="rounded-2xl border border-slate-100 bg-white px-4 py-3">
                          <p className="text-xs uppercase tracking-wide text-slate-400">Signals</p>
                          <p className="mt-1 text-lg font-semibold text-slate-900">{summaryLabel}</p>
                          <p className="text-sm text-slate-500">
                            {reviewCount} review{reviewCount === 1 ? '' : 's'}
                          </p>
                        </div>
                        <p className="text-xs uppercase tracking-[0.4em] text-slate-400">ID {p.id}</p>
                      </div>

                      <div className="flex items-center justify-end">
                        <span className="inline-flex items-center gap-2 rounded-full border border-slate-200 px-4 py-2 text-sm font-semibold text-slate-600">
                          Open detail
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            fill="none"
                            viewBox="0 0 24 24"
                            strokeWidth="1.5"
                            stroke="currentColor"
                            className="h-4 w-4"
                            aria-hidden="true"
                          >
                            <path strokeLinecap="round" strokeLinejoin="round" d="M13.5 6l6 6-6 6" />
                            <path strokeLinecap="round" strokeLinejoin="round" d="M4.5 12h15" />
                          </svg>
                        </span>
                      </div>
                    </div>
                  </Link>
                </li>
              )
            })}
          </ul>
        </div>
      )}

      <nav
        className="mt-12 flex flex-col gap-4 rounded-[28px] border border-slate-200 bg-white/90 p-5 text-slate-600 shadow-sm shadow-slate-200/80 sm:flex-row sm:items-center sm:justify-between"
        aria-label="Product pagination"
      >
        <button
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-200 bg-white px-5 py-2 text-sm font-semibold text-slate-600 transition hover:bg-slate-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-sky-200 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:text-slate-300"
          onClick={() => setPage(p => Math.max(1, p - 1))}
          disabled={meta.page === 1}
          aria-label="Go to previous page"
        >
          Previous
        </button>
        <div className="text-sm font-medium text-slate-500" aria-live="polite">
          Page {meta.page} of {meta.total_pages} — {meta.total} items
        </div>
        <button
          className="inline-flex items-center justify-center gap-2 rounded-2xl border border-slate-900 bg-slate-900 px-5 py-2 text-sm font-semibold text-white transition hover:bg-slate-800 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-slate-300 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:border-slate-200 disabled:bg-slate-200 disabled:text-slate-400"
          onClick={() => setPage(p => Math.min(meta.total_pages, p + 1))}
          disabled={meta.page === meta.total_pages}
          aria-label="Go to next page"
        >
          Next
        </button>
      </nav>
    </div>
  )
}

ProductList.propTypes = {
  categories: PropTypes.arrayOf(
    PropTypes.shape({
      id: PropTypes.number.isRequired,
      name: PropTypes.string.isRequired,
    }),
  ),
  backend: PropTypes.string.isRequired,
  backendAvailable: PropTypes.bool,
  searchTerm: PropTypes.string,
  categoryFilter: PropTypes.oneOfType([PropTypes.string, PropTypes.number]),
}
