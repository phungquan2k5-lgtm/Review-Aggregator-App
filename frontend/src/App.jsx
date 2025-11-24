// src/App.jsx
import { useState, useEffect } from 'react'
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  Link,
} from 'react-router-dom'

import ProductList from './components/ProductList'
import ProductDetail from './components/ProductDetail'
import AdminPanel from './components/AdminPanel'

const LAYOUT_THEMES = {
  catalog: {
    body: 'bg-gradient-to-br from-[#fbfcff] via-[#fffaf4] to-[#f4fbff] text-slate-900',
    halo:
      'radial-gradient(circle at 8% 12%, rgba(56,189,248,0.25), transparent 45%), radial-gradient(circle at 95% 0%, rgba(251,191,36,0.25), transparent 55%)',
    navShell: 'bg-white/95 border border-slate-200',
    hero: 'bg-white/95 border border-slate-200 shadow-[0_25px_60px_rgba(15,23,42,0.08)]',
    navActive: 'bg-slate-900 text-white shadow-[0_15px_35px_rgba(15,23,42,0.25)]',
    navInactive: 'text-slate-500 hover:text-slate-900',
    badge: 'text-sky-600',
    statusUp: 'bg-emerald-50 text-emerald-700',
    statusDown: 'bg-rose-50 text-rose-600',
    chrome: 'bg-white/90 border border-slate-200 text-slate-600',
    logo: 'bg-slate-900 text-white',
  },
  detail: {
    body: 'bg-gradient-to-br from-[#f1fdf7] via-[#fdfdfc] to-[#edf8ff] text-slate-900',
    halo:
      'radial-gradient(circle at 85% 0%, rgba(16,185,129,0.25), transparent 45%), radial-gradient(circle at 0% 25%, rgba(59,130,246,0.2), transparent 55%)',
    navShell: 'bg-white/95 border border-emerald-100',
    hero: 'bg-white/95 border border-emerald-100 shadow-[0_25px_60px_rgba(16,185,129,0.15)]',
    navActive: 'bg-emerald-600 text-white shadow-[0_15px_35px_rgba(16,185,129,0.3)]',
    navInactive: 'text-emerald-600/80 hover:text-emerald-800',
    badge: 'text-emerald-600',
    statusUp: 'bg-emerald-50 text-emerald-700',
    statusDown: 'bg-rose-50 text-rose-600',
    chrome: 'bg-white border border-emerald-100 text-emerald-700/80',
    logo: 'bg-emerald-500 text-white',
  },
  admin: {
    body: 'bg-gradient-to-br from-[#fff8f4] via-[#fffdf6] to-[#f3f0ff] text-slate-900',
    halo:
      'radial-gradient(circle at 5% 15%, rgba(251,191,36,0.25), transparent 45%), radial-gradient(circle at 85% 0%, rgba(147,51,234,0.2), transparent 55%)',
    navShell: 'bg-white/95 border border-amber-100',
    hero: 'bg-white/95 border border-amber-100 shadow-[0_25px_60px_rgba(147,51,234,0.15)]',
    navActive: 'bg-amber-500 text-white shadow-[0_15px_35px_rgba(251,191,36,0.4)]',
    navInactive: 'text-amber-600/80 hover:text-amber-800',
    badge: 'text-amber-600',
    statusUp: 'bg-amber-50 text-amber-700',
    statusDown: 'bg-rose-50 text-rose-600',
    chrome: 'bg-white border border-amber-100 text-amber-700/80',
    logo: 'bg-gradient-to-br from-amber-400 to-rose-400 text-white',
  },
}

const LAYOUT_COPY = {
  catalog: {
    kicker: 'Signal control tower',
    title: 'Unified catalog operations',
    description: 'Spot anomalies, broadcast updates, and control every review surface from one bright cockpit.',
  },
  detail: {
    kicker: 'Forensics view',
    title: 'Product telemetry deep dives',
    description: 'Trace sentiment spikes, compare data streams, and verify each touchpoint in one pane.',
  },
  admin: {
    kicker: 'Orchestration suite',
    title: 'Schema & ingestion governance',
    description: 'Curate taxonomy, moderate sources, and deploy fresh connectors in minutes.',
  },
}

const NAV_LINKS = [
  {
    id: 'catalog',
    to: '/',
    label: 'Workspace',
    description: 'Search + monitor',
    end: true,
    variants: ['catalog', 'detail'],
  },
  {
    id: 'admin',
    to: '/admin',
    label: 'Control room',
    description: 'Models + schema',
    variants: ['admin'],
  },
]

function AppLayout({ children, backendAvailable, backendUrl, variant = 'catalog' }) {
  const theme = LAYOUT_THEMES[variant] || LAYOUT_THEMES.catalog
  const copy = LAYOUT_COPY[variant] || LAYOUT_COPY.catalog
  const statusText = backendAvailable === false ? 'Backend offline' : 'Backend streaming'
  const statusTone = backendAvailable === false ? theme.statusDown : theme.statusUp
  const focusRing =
    variant === 'admin'
      ? 'focus-visible:ring-amber-200'
      : variant === 'detail'
      ? 'focus-visible:ring-emerald-200'
      : 'focus-visible:ring-sky-200'

  return (
    <div className={`relative min-h-screen overflow-hidden ${theme.body}`}>
      <div
        className="pointer-events-none absolute inset-0 -z-10 opacity-80 blur-[120px]"
        aria-hidden="true"
        style={{ background: theme.halo }}
      />
      <div className="pointer-events-none absolute inset-0 -z-20 bg-[radial-gradient(circle_at_top,_rgba(15,23,42,0.08),_transparent_45%)]" />

      <div className="relative mx-auto max-w-6xl px-4 py-8 sm:px-6 lg:px-8 space-y-6">
        <div className={`${theme.navShell} rounded-[28px] px-6 py-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)] backdrop-blur`}>
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex items-center gap-4">
              <div className={`h-12 w-12 rounded-2xl font-semibold text-lg flex items-center justify-center ${theme.logo}`}>
                RA
              </div>
              <div>
                <p className="text-xs uppercase tracking-[0.45em] text-slate-400">Review grid</p>
                <p className="text-lg font-semibold text-slate-900">Realtime intelligence</p>
              </div>
            </div>

            <nav className="flex flex-wrap gap-2">
              {NAV_LINKS.map(link => (
                <NavLink
                  key={link.id}
                  to={link.to}
                  end={link.end}
                  className={({ isActive }) => {
                    const active = isActive || link.variants?.includes(variant)
                    return `rounded-2xl px-4 py-2 text-sm font-semibold tracking-wide transition focus-visible:outline-none ${focusRing} focus-visible:ring-offset-2 focus-visible:ring-offset-white ${
                      active ? linkActiveClass(theme) : theme.navInactive
                    }`
                  }}
                >
                  <span>{link.label}</span>
                  {link.description && (
                    <span className="block text-[11px] font-normal tracking-normal text-slate-400">{link.description}</span>
                  )}
                </NavLink>
              ))}
            </nav>

            <div className="flex flex-col gap-1 text-sm text-slate-500 lg:items-end">
              <span className={`inline-flex items-center gap-2 rounded-full px-3 py-1 text-xs font-semibold ${statusTone}`}>
                <span className="h-2 w-2 rounded-full bg-current" />
                {statusText}
              </span>
              <span className="font-mono text-xs text-slate-400 break-all">{backendUrl}</span>
            </div>
          </div>
        </div>

        <header className={`${theme.hero} rounded-[36px] p-6 sm:p-10`}>
          <div className="flex flex-col gap-8 lg:flex-row lg:items-center">
            <div className="flex-1">
              <p className={`text-xs font-semibold uppercase tracking-[0.5em] ${theme.badge}`}>{copy.kicker}</p>
              <h1 className="mt-4 text-3xl sm:text-4xl font-semibold text-slate-900 leading-tight">{copy.title}</h1>
              <p className="mt-3 text-base text-slate-600">{copy.description}</p>
            </div>

            <div className="grid w-full max-w-md gap-4 sm:grid-cols-2">
              <div className={`${theme.chrome} rounded-2xl p-4`}>
                <p className="text-xs uppercase tracking-wide text-slate-500">Connection</p>
                <p className="mt-2 text-lg font-semibold text-slate-900">{statusText}</p>
                <p className="text-sm text-slate-500">
                  {backendAvailable === false ? 'Awaiting backend boot sequence' : 'Streaming ingestion heartbeat'}
                </p>
              </div>
              <div className={`${theme.chrome} rounded-2xl p-4`}>
                <p className="text-xs uppercase tracking-wide text-slate-500">Workspace mode</p>
                <p className="mt-2 text-lg font-semibold text-slate-900 capitalize">{variant}</p>
                <p className="text-sm text-slate-500">Switch views using the navigation chips</p>
              </div>
            </div>
          </div>
        </header>

        {backendAvailable === false && (
          <div className="rounded-3xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
            Backend server is not responding. Start it at <span className="font-mono text-xs text-rose-900">{backendUrl}</span>.
          </div>
        )}

        {children}
      </div>
    </div>
  )
}

function linkActiveClass(theme) {
  return theme.navActive || 'bg-slate-900 text-white'
}

function App() {
  const [categories, setCategories] = useState([])
  const [backendAvailable, setBackendAvailable] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [categoryFilter, setCategoryFilter] = useState('')

  const rawBackend = import.meta.env.VITE_API_BASE || 'http://localhost:4000/api'
  const backendUrl = rawBackend.endsWith('/api') ? rawBackend : `${rawBackend.replace(/\/+$/, '')}/api`
  const apiLabel = backendUrl.replace(/^https?:\/\//i, '')
  const backendStatusChip = backendAvailable === false ? 'Sync paused' : 'Streaming live data'
  const normalizedSearchTerm = searchTerm.trim()
  const selectedCategoryLabel =
    categoryFilter && categories.length
      ? categories.find(c => String(c.id) === String(categoryFilter))?.name || 'Category removed'
      : 'All categories'

  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const res = await fetch(`${backendUrl}/categories`)
        if (res.ok) {
          const body = await res.json()
          const list = Array.isArray(body) ? body : body.data || []
          setCategories(list)
          setBackendAvailable(true)
        } else {
          setBackendAvailable(false)
        }
      } catch (err) {
        console.error('Failed to fetch categories:', err)
        setBackendAvailable(false)
      }
    }

    fetchCategories()
  }, [backendUrl])

  return (
    <Router>
      <Routes>
        <Route
          path="/"
          element={
            <AppLayout backendAvailable={backendAvailable} backendUrl={backendUrl} variant="catalog">
              <div className="space-y-8">
                <section className="grid gap-6 xl:grid-cols-[minmax(0,1.45fr)_minmax(0,1fr)]">
                  <div className="rounded-[32px] border border-slate-200 bg-white/95 p-6 sm:p-8 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
                    <div className="space-y-6">
                      <div>
                        <p className="text-sm font-semibold text-slate-600">Search catalog</p>
                        <div className="relative mt-3">
                          <span className="pointer-events-none absolute left-4 top-1/2 -translate-y-1/2 text-slate-400">
                            <svg
                              xmlns="http://www.w3.org/2000/svg"
                              className="h-5 w-5"
                              viewBox="0 0 24 24"
                              fill="none"
                              stroke="currentColor"
                              strokeWidth="1.5"
                              strokeLinecap="round"
                              strokeLinejoin="round"
                            >
                              <circle cx="11" cy="11" r="8" />
                              <line x1="21" y1="21" x2="16.65" y2="16.65" />
                            </svg>
                          </span>
                          <input
                            type="text"
                            value={searchTerm}
                            onChange={e => setSearchTerm(e.target.value)}
                            placeholder="Search by product name or description..."
                            className="w-full rounded-2xl border border-slate-200 bg-white px-12 py-3 text-base text-slate-900 placeholder:text-slate-400 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100"
                          />
                        </div>
                      </div>

                      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_220px]">
                        <div>
                          <label htmlFor="category-filter" className="text-sm font-semibold text-slate-600">
                            Category dial
                          </label>
                          <select
                            id="category-filter"
                            value={categoryFilter}
                            onChange={e => setCategoryFilter(e.target.value)}
                            className="mt-2 w-full rounded-2xl border border-slate-200 bg-white px-4 py-3 text-sm sm:text-base text-slate-900 focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100"
                          >
                            <option value="">All categories</option>
                            {categories.map(c => (
                              <option key={c.id} value={c.id}>
                                {c.name}
                              </option>
                            ))}
                          </select>
                        </div>

                        <Link
                          to="/admin"
                          className="inline-flex w-full items-center justify-center gap-2 rounded-2xl bg-gradient-to-r from-sky-500 to-indigo-500 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-200 transition hover:-translate-y-0.5 focus:outline-none focus-visible:ring-4 focus-visible:ring-sky-200"
                        >
                          <span className="text-lg leading-none">+</span>
                          Launch new product
                        </Link>
                      </div>
                    </div>
                  </div>

                  <div className="rounded-[32px] border border-slate-200 bg-gradient-to-br from-sky-50 via-white to-indigo-50 p-6 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
                    <p className="text-xs uppercase tracking-[0.4em] text-slate-500">Live signal thread</p>
                    <p className="mt-4 text-3xl font-semibold text-slate-900">{backendStatusChip}</p>
                    <p className="mt-2 text-sm text-slate-600 break-all">{apiLabel}</p>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      <div className="rounded-2xl border border-white/70 bg-white/80 p-4 text-slate-700">
                        <p className="text-xs uppercase tracking-wide text-slate-400">Tracked categories</p>
                        <p className="mt-3 text-4xl font-semibold text-slate-900">{categories.length || 0}</p>
                        <p className="text-sm text-slate-500">Synced from backend taxonomy</p>
                      </div>
                      <Link
                        to="/admin"
                        className="rounded-2xl border border-slate-200 bg-white/80 p-4 text-left text-slate-700 transition hover:border-slate-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-sky-200"
                      >
                        <p className="text-xs uppercase tracking-[0.3em] text-slate-400">Control room</p>
                        <p className="mt-3 text-lg font-semibold text-slate-900">Open admin</p>
                        <p className="text-sm text-slate-500">Manage sources & ingestion rules</p>
                      </Link>
                    </div>
                  </div>
                </section>

                <section className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
                  <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Active filters</p>
                    <ul className="mt-4 space-y-2 text-sm text-slate-600">
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-sky-400" />
                        Keyword: <span className="font-semibold text-slate-900">{normalizedSearchTerm || 'none'}</span>
                      </li>
                      <li className="flex items-center gap-2">
                        <span className="h-2 w-2 rounded-full bg-violet-400" />
                        Category: <span className="font-semibold text-slate-900">{selectedCategoryLabel}</span>
                      </li>
                    </ul>
                  </article>

                  <article className="rounded-3xl border border-slate-200 bg-gradient-to-br from-emerald-50 via-white to-cyan-50 p-5 text-slate-800 shadow-sm shadow-emerald-100/70">
                    <p className="text-xs uppercase tracking-[0.35em] text-emerald-500">Quality gates</p>
                    <ul className="mt-4 space-y-2 text-sm">
                      {['Sentiment blending', 'Marketplace parity', 'Anomaly pings'].map(item => (
                        <li key={item} className="flex items-center gap-2">
                          <svg
                            xmlns="http://www.w3.org/2000/svg"
                            className="h-4 w-4 text-emerald-500"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="1.5"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                          >
                            <polyline points="5 13 9 17 19 7" />
                          </svg>
                          {item}
                        </li>
                      ))}
                    </ul>
                  </article>

                  <article className="rounded-3xl border border-slate-200 bg-white p-5 shadow-sm shadow-slate-200/60">
                    <p className="text-xs uppercase tracking-[0.35em] text-slate-400">Workflow hints</p>
                    <p className="mt-3 text-sm text-slate-500">
                      Jump into detail mode to validate spikes, then come back to broadcast status updates.
                    </p>
                    <div className="mt-4 flex flex-wrap gap-2 text-xs text-slate-600">
                      {['Compare marketplaces', 'Merge sources', 'Trigger export'].map(hint => (
                        <span key={hint} className="rounded-full border border-slate-200 px-3 py-1">
                          {hint}
                        </span>
                      ))}
                    </div>
                  </article>
                </section>

                <section className="rounded-[36px] border border-slate-200 bg-white/95 p-4 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
                  <div className="flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                    <div>
                      <p className="text-xs uppercase tracking-[0.4em] text-slate-400">Product feed</p>
                      <h2 className="text-2xl font-semibold text-slate-900">Live catalog</h2>
                    </div>
                    <p className="text-sm text-slate-500">Scope: {selectedCategoryLabel}</p>
                  </div>

                  <div className="mt-6 rounded-[28px] border border-slate-100 bg-slate-50/70 p-4 sm:p-6">
                    <ProductList
                      categories={categories}
                      backend={backendUrl}
                      backendAvailable={backendAvailable}
                      searchTerm={searchTerm}
                      categoryFilter={categoryFilter}
                    />
                  </div>
                </section>
              </div>
            </AppLayout>
          }
        />

        <Route
          path="/admin"
          element={
            <AppLayout backendAvailable={backendAvailable} backendUrl={backendUrl} variant="admin">
              <section className="rounded-[36px] border border-slate-200 bg-white p-4 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 p-4 sm:p-6">
                  <AdminPanel backend={backendUrl} backendAvailable={backendAvailable} categories={categories} />
                </div>
              </section>
            </AppLayout>
          }
        />

        <Route
          path="/products/:id"
          element={
            <AppLayout backendAvailable={backendAvailable} backendUrl={backendUrl} variant="detail">
              <section className="rounded-[36px] border border-slate-200 bg-white p-4 sm:p-8 shadow-[0_25px_70px_rgba(15,23,42,0.08)]">
                <div className="rounded-[28px] border border-slate-100 bg-slate-50 px-4 py-6 sm:px-8 sm:py-8">
                  <ProductDetail backend={backendUrl} backendAvailable={backendAvailable} />
                </div>
              </section>
            </AppLayout>
          }
        />
      </Routes>
    </Router>
  )
}

export default App
