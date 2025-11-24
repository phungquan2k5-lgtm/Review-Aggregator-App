import { useEffect, useMemo, useState } from 'react'
import PropTypes from 'prop-types'

const inputField =
  'w-full rounded-2xl border border-slate-200 bg-white px-4 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 shadow-sm focus:border-sky-400 focus:outline-none focus:ring-4 focus:ring-sky-100'

function ProductForm({ categories, onSave, saving, product }) {
  const emptyForm = { name: '', description: '', price: '', category_id: '', image_url: '' }
  const [form, setForm] = useState(product || emptyForm)
  const [imagePreview, setImagePreview] = useState(product?.image_url || '')

  useEffect(() => {
    setForm(product || emptyForm)
    setImagePreview(product?.image_url || '')
  }, [product])

  const handleChange = e => {
    const { name, value } = e.target
    setForm(prev => ({ ...prev, [name]: value }))
  }

  const handleFile = e => {
    const file = e.target.files?.[0]
    if (!file) return
    if (file.size > 1.5 * 1024 * 1024) {
      alert('Image is too large (max ~1.5MB). Please choose a smaller file or use a URL.')
      return
    }
    const reader = new FileReader()
    reader.onload = ev => {
      const dataUrl = ev.target?.result
      if (typeof dataUrl === 'string') {
        setForm(prev => ({ ...prev, image_url: dataUrl }))
        setImagePreview(dataUrl)
      }
    }
    reader.readAsDataURL(file)
  }

  const handleSubmit = e => {
    e.preventDefault()
    onSave({
      ...form,
      price: Number(form.price),
      category_id: form.category_id ? Number(form.category_id) : null,
    })
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-5">
      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-600">
          <span className="mb-1 block">Name</span>
          <input name="name" value={form.name} onChange={handleChange} required className={inputField} />
        </label>
        <label className="text-sm font-medium text-slate-600">
          <span className="mb-1 block">Price</span>
          <input
            name="price"
            type="number"
            step="0.01"
            value={form.price}
            onChange={handleChange}
            required
            className={inputField}
          />
        </label>
      </div>

      <label className="text-sm font-medium text-slate-600 block">
        <span className="mb-1 block">Category</span>
        <select name="category_id" value={form.category_id || ''} onChange={handleChange} className={inputField}>
          <option value="">Uncategorized</option>
          {categories.map(c => (
            <option key={c.id} value={c.id}>
              {c.name}
            </option>
          ))}
        </select>
      </label>

      <label className="text-sm font-medium text-slate-600 block">
        <span className="mb-1 block">Description</span>
        <textarea
          name="description"
          value={form.description || ''}
          onChange={handleChange}
          rows={3}
          className={`${inputField} resize-none`}
        />
      </label>

      <div className="grid gap-4 md:grid-cols-2">
        <label className="text-sm font-medium text-slate-600 block">
          <span className="mb-1 block">Image URL</span>
          <input
            name="image_url"
            value={form.image_url || ''}
            onChange={e => {
              handleChange(e)
              setImagePreview(e.target.value)
            }}
            placeholder="https://example.com/image.jpg"
            className={inputField}
          />
          <div className="mt-2 flex items-center gap-2">
            <label className="cursor-pointer rounded-2xl border border-slate-200 px-3 py-1.5 text-xs font-medium text-slate-600 hover:bg-slate-50">
              <input type="file" accept="image/*" className="hidden" onChange={handleFile} />
              Upload image
            </label>
            <span className="text-xs text-slate-500">Paste a URL or select a file (base64)</span>
          </div>
        </label>

        <div className="flex items-center justify-center rounded-2xl border border-dashed border-slate-200 bg-slate-50/70 p-4 min-h-[140px]">
          {imagePreview ? (
            <img
              src={imagePreview}
              alt="Product preview"
              className="max-h-32 max-w-full object-contain"
              onError={() => setImagePreview('')}
            />
          ) : (
            <span className="text-xs text-slate-500">No image selected</span>
          )}
        </div>
      </div>

      <div className="flex flex-wrap items-center gap-3">
        <button
          type="submit"
          disabled={saving}
          className="rounded-2xl bg-emerald-500 px-5 py-2 text-sm font-semibold text-white shadow-lg shadow-emerald-200/60 transition hover:-translate-y-0.5 disabled:translate-y-0 disabled:opacity-60"
        >
          {saving ? 'Saving...' : product ? 'Update product' : 'Create product'}
        </button>
        {product && <span className="text-xs text-slate-500">Editing product ID {product.id}. Click a row to reset.</span>}
      </div>
    </form>
  )
}

ProductForm.propTypes = {
  categories: PropTypes.arrayOf(PropTypes.shape({ id: PropTypes.number })).isRequired,
  onSave: PropTypes.func.isRequired,
  saving: PropTypes.bool,
  product: PropTypes.object,
}

function ModerationFilters({ status, setStatus, flaggedOnly, setFlaggedOnly, reload }) {
  return (
    <div className="flex flex-wrap items-center gap-3">
      <select value={status} onChange={e => setStatus(e.target.value)} className={inputField}>
        <option value="">All statuses</option>
        <option value="pending">Pending</option>
        <option value="approved">Approved</option>
        <option value="rejected">Rejected</option>
      </select>
      <label className="inline-flex items-center gap-2 rounded-2xl border border-slate-200 bg-white px-3 py-2 text-sm text-slate-600">
        <input type="checkbox" checked={flaggedOnly} onChange={e => setFlaggedOnly(e.target.checked)} className="accent-sky-500" />
        Flagged only
      </label>
      <button
        type="button"
        onClick={reload}
        className="rounded-2xl border border-slate-200 bg-white px-4 py-2 text-sm font-semibold text-slate-600 shadow-sm hover:bg-slate-50"
      >
        Refresh
      </button>
    </div>
  )
}

ModerationFilters.propTypes = {
  status: PropTypes.string.isRequired,
  setStatus: PropTypes.func.isRequired,
  flaggedOnly: PropTypes.bool.isRequired,
  setFlaggedOnly: PropTypes.func.isRequired,
  reload: PropTypes.func.isRequired,
}

export default function AdminPanel({ backend, backendAvailable, categories: categoriesProp = [] }) {
  const [categories, setCategories] = useState(categoriesProp)
  const [products, setProducts] = useState([])
  const [productsMeta, setProductsMeta] = useState({})
  const [loadingProducts, setLoadingProducts] = useState(false)
  const [savingProduct, setSavingProduct] = useState(false)
  const [productError, setProductError] = useState(null)
  const [editingProduct, setEditingProduct] = useState(null)

  const [queue, setQueue] = useState([])
  const [loadingQueue, setLoadingQueue] = useState(false)
  const [queueError, setQueueError] = useState(null)
  const [filterStatus, setFilterStatus] = useState('pending')
  const [flaggedOnly, setFlaggedOnly] = useState(true)

  const apiUnavailable = backendAvailable === false

  useEffect(() => {
    if (categoriesProp && categoriesProp.length > 0) {
      setCategories(categoriesProp)
    }
  }, [categoriesProp])

  const loadCategories = async () => {
    if (categoriesProp.length > 0) return
    try {
      const res = await fetch(`${backend}/categories`)
      if (res.ok) {
        const body = await res.json()
        const list = Array.isArray(body) ? body : body.data || []
        setCategories(list)
      }
    } catch (err) {
      console.error('Failed to load categories', err)
    }
  }

  const loadProducts = async () => {
    if (apiUnavailable) return
    setLoadingProducts(true)
    setProductError(null)
    try {
      const res = await fetch(`${backend}/products?per_page=50&page=1`)
      if (!res.ok) throw new Error('Failed to load products')
      const body = await res.json()
      setProducts(body.data || [])
      setProductsMeta(body.meta || {})
    } catch (err) {
      setProductError(err.message)
    } finally {
      setLoadingProducts(false)
    }
  }

  const saveProduct = async payload => {
    setSavingProduct(true)
    setProductError(null)
    try {
      const isUpdate = Boolean(editingProduct?.id)
      const url = isUpdate ? `${backend}/products/${editingProduct.id}` : `${backend}/products`
      const method = isUpdate ? 'PUT' : 'POST'
      const res = await fetch(url, {
        method,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(payload),
      })
      if (!res.ok) throw new Error('Save failed')
      await loadProducts()
      setEditingProduct(null)
    } catch (err) {
      setProductError(err.message)
    } finally {
      setSavingProduct(false)
    }
  }

  const deleteProduct = async id => {
    if (!window.confirm('Delete this product and all its reviews?')) return
    try {
      const res = await fetch(`${backend}/products/${id}`, { method: 'DELETE' })
      if (!res.ok) throw new Error('Delete failed')
      await loadProducts()
    } catch (err) {
      setProductError(err.message)
    }
  }

  const loadQueue = async () => {
    if (apiUnavailable) return
    setLoadingQueue(true)
    setQueueError(null)
    try {
      const params = new URLSearchParams()
      params.set('limit', '50')
      if (filterStatus) params.set('status', filterStatus)
      if (flaggedOnly) params.set('flagged', '1')
      const res = await fetch(`${backend}/admin/reviews?${params.toString()}`)
      if (!res.ok) throw new Error('Failed to load moderation queue')
      const body = await res.json()
      setQueue(body.data || [])
    } catch (err) {
      setQueueError(err.message)
    } finally {
      setLoadingQueue(false)
    }
  }

  const updateReview = async (id, payload) => {
    const res = await fetch(`${backend}/admin/reviews/${id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(payload),
    })
    if (!res.ok) throw new Error('Update failed')
  }

  const deleteReview = async id => {
    const res = await fetch(`${backend}/admin/reviews/${id}`, { method: 'DELETE' })
    if (!res.ok) throw new Error('Delete failed')
  }

  useEffect(() => {
    loadCategories()
    loadProducts()
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  useEffect(() => {
    loadQueue()
  }, [filterStatus, flaggedOnly]) // eslint-disable-line react-hooks/exhaustive-deps

  const statusBadge = status => {
    const tone =
      status === 'approved'
        ? 'bg-emerald-50 text-emerald-700 border border-emerald-100'
        : status === 'rejected'
        ? 'bg-rose-50 text-rose-600 border border-rose-100'
        : 'bg-amber-50 text-amber-700 border border-amber-100'
    return <span className={`rounded-full px-3 py-1 text-xs font-semibold ${tone}`}>{status || 'pending'}</span>
  }

  const flaggedCount = useMemo(() => queue.filter(r => r.flagged).length, [queue])

  return (
    <div className="space-y-8 text-slate-900">
      <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
        <div>
          <h1 className="text-3xl font-semibold text-slate-900">Operations console</h1>
          <p className="text-sm text-slate-500">Moderate reviews and manage products via live API routes.</p>
        </div>
        {apiUnavailable && (
          <div className="rounded-full border border-rose-200 bg-rose-50 px-4 py-2 text-xs font-semibold text-rose-600">
            Backend unavailable
          </div>
        )}
      </div>

      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">
        <section className="rounded-[32px] border border-slate-200 bg-white/95 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Product management</h2>
              <p className="text-xs text-slate-500">Create, edit, or delete products</p>
            </div>
            <button
              type="button"
              onClick={loadProducts}
              className="rounded-2xl border border-slate-200 bg-white px-3 py-1.5 text-xs font-semibold text-slate-600 shadow-sm hover:bg-slate-50"
            >
              Refresh
            </button>
          </div>

          {productError && (
            <div className="mb-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">{productError}</div>
          )}

          <ProductForm categories={categories} onSave={saveProduct} saving={savingProduct} product={editingProduct} />

          <div className="mt-6">
            <div className="mb-2 text-xs text-slate-500">
              Showing {products.length} of {productsMeta.total || products.length} products
            </div>

            {loadingProducts ? (
              <div className="text-sm text-slate-500">Loading products...</div>
            ) : (
              <div className="overflow-x-auto rounded-2xl border border-slate-200">
                <table className="min-w-full text-left text-sm text-slate-600">
                  <thead className="bg-slate-50 text-xs uppercase tracking-[0.3em] text-slate-400">
                    <tr>
                      <th className="px-4 py-3">Name</th>
                      <th className="px-4 py-3">Price</th>
                      <th className="px-4 py-3">Category</th>
                      <th className="px-4 py-3">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {products.map(p => (
                      <tr key={p.id} className="border-t border-slate-100">
                        <td className="px-4 py-3 font-semibold text-slate-900">{p.name}</td>
                        <td className="px-4 py-3 text-slate-600">${Number(p.price).toFixed(2)}</td>
                        <td className="px-4 py-3 text-slate-500">{p.category_name || '-'}</td>
                        <td className="px-4 py-3">
                          <div className="flex flex-wrap gap-2">
                            <button
                              type="button"
                              onClick={() => setEditingProduct(p)}
                              className="rounded-xl border border-slate-200 px-3 py-1 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                            >
                              Edit
                            </button>
                            <button
                              type="button"
                              onClick={() => deleteProduct(p.id)}
                              className="rounded-xl border border-rose-200 px-3 py-1 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                            >
                              Delete
                            </button>
                          </div>
                        </td>
                      </tr>
                    ))}
                    {products.length === 0 && (
                      <tr>
                        <td className="px-4 py-4 text-slate-500" colSpan={4}>
                          No products found.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        </section>

        <section className="rounded-[32px] border border-slate-200 bg-white/95 p-5 shadow-[0_20px_60px_rgba(15,23,42,0.08)]">
          <div className="mb-5 flex items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">Review moderation</h2>
              <p className="text-xs text-slate-500">Flag, approve, reject, or delete reviews. Showing latest fetched first.</p>
            </div>
            <div className="rounded-full border border-emerald-200 bg-emerald-50 px-4 py-1 text-xs font-semibold text-emerald-600">
              Flagged: {flaggedCount}
            </div>
          </div>

          <ModerationFilters
            status={filterStatus}
            setStatus={setFilterStatus}
            flaggedOnly={flaggedOnly}
            setFlaggedOnly={setFlaggedOnly}
            reload={loadQueue}
          />

          {queueError && (
            <div className="mt-4 rounded-2xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-600">{queueError}</div>
          )}

          <div className="mt-5">
            {loadingQueue ? (
              <div className="text-sm text-slate-500">Loading moderation queue...</div>
            ) : (
              <div className="space-y-3">
                {queue.map(item => (
                  <div key={item.id} className="rounded-2xl border border-slate-200 bg-slate-50/70 p-4">
                    <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                      <div>
                        <div className="flex flex-wrap items-center gap-2">
                          <span className="font-semibold text-slate-900">{item.title || '(No title)'}</span>
                          {statusBadge(item.moderation_status)}
                          {item.flagged && (
                            <span className="rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-[11px] font-semibold text-amber-700">
                              Flagged
                            </span>
                          )}
                        </div>
                        <p className="mt-1 text-xs text-slate-500">
                          {item.source} • {item.author || 'Anonymous'} • Rating {item.rating} • Product {item.product_id}
                        </p>
                      </div>
                      <p className="text-xs text-slate-500">
                        {item.fetched_at ? new Date(item.fetched_at).toLocaleString() : ''}
                      </p>
                    </div>

                    <p className="mt-3 text-sm text-slate-600">{item.body || '(No content)'}</p>

                    <div className="mt-4 flex flex-wrap gap-2">
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateReview(item.id, { moderationStatus: 'approved', flagged: false })
                            await loadQueue()
                          } catch (err) {
                            setQueueError(err.message)
                          }
                        }}
                        className="rounded-2xl bg-emerald-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-emerald-600"
                      >
                        Approve
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateReview(item.id, { moderationStatus: 'rejected' })
                            await loadQueue()
                          } catch (err) {
                            setQueueError(err.message)
                          }
                        }}
                        className="rounded-2xl bg-rose-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-rose-600"
                      >
                        Reject
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateReview(item.id, { moderationStatus: 'pending', flagged: true })
                            await loadQueue()
                          } catch (err) {
                            setQueueError(err.message)
                          }
                        }}
                        className="rounded-2xl bg-amber-500 px-4 py-1.5 text-xs font-semibold text-white shadow-sm hover:bg-amber-600"
                      >
                        Flag for review
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          try {
                            await updateReview(item.id, { flagged: !item.flagged })
                            await loadQueue()
                          } catch (err) {
                            setQueueError(err.message)
                          }
                        }}
                        className="rounded-2xl border border-slate-200 bg-white px-4 py-1.5 text-xs font-semibold text-slate-600 hover:bg-slate-50"
                      >
                        {item.flagged ? 'Unflag' : 'Toggle flag'}
                      </button>
                      <button
                        type="button"
                        onClick={async () => {
                          if (!window.confirm('Delete this review permanently?')) return
                          try {
                            await deleteReview(item.id)
                            await loadQueue()
                          } catch (err) {
                            setQueueError(err.message)
                          }
                        }}
                        className="rounded-2xl border border-rose-200 bg-white px-4 py-1.5 text-xs font-semibold text-rose-600 hover:bg-rose-50"
                      >
                        Delete
                      </button>
                    </div>
                  </div>
                ))}

                {queue.length === 0 && (
                  <div className="rounded-2xl border border-dashed border-slate-200 bg-white/70 p-4 text-sm text-slate-500">
                    No reviews match the selected filters.
                  </div>
                )}
              </div>
            )}
          </div>
        </section>
      </div>
    </div>
  )
}

AdminPanel.propTypes = {
  backend: PropTypes.string.isRequired,
  backendAvailable: PropTypes.bool,
  categories: PropTypes.array,
}
