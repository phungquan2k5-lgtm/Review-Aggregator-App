import React, { useMemo, useState } from 'react';
import PropTypes from 'prop-types';
import { useProductReviews } from '../hooks/useProductReviews';
import ReviewList from './reviews/ReviewList';
import ReviewStats from './reviews/ReviewStats';
import SourceBreakdown from './SourceBreakdown';

/**
 * ProductPage Component
 * 
 * Displays:
 * - Product name and basic info
 * - "Fetch Reviews" button to trigger review scraping
 * - Overall average rating and total review count
 * - Review statistics (histogram, source breakdown)
 * - List of individual reviews with filtering/pagination
 */
export default function ProductPage({ productId, productName, productImage }) {
  const { reviews, stats, loading, fetchingNew, error, triggerFetch } = useProductReviews(productId);
  const [selectedSource, setSelectedSource] = useState(null);

  const filteredReviews = useMemo(() => {
    if (!selectedSource) return reviews;
    const target = selectedSource.toLowerCase();
    return reviews.filter(r => (r.source || '').toLowerCase() === target);
  }, [reviews, selectedSource]);

  const handleFetchReviews = async () => {
    try {
      await triggerFetch();
    } catch (err) {
      console.error('Failed to fetch reviews:', err);
    }
  };

  const handleSourceFilter = (source) => {
    setSelectedSource(selectedSource === source ? null : source);
  };

  return (
    <div className="space-y-8 text-white">
      <div className="rounded-[32px] border border-white/10 bg-gradient-to-br from-slate-950 via-slate-900 to-indigo-950 p-6 sm:p-8">
        <div className="flex flex-col gap-6 lg:flex-row">
          <div className="flex-1 space-y-6">
            <div>
              <p className="text-xs uppercase tracking-[0.4em] text-white/50">Review stream</p>
              <h1 className="mt-3 text-3xl font-semibold text-white">{productName || `Product ${productId}`}</h1>
              <p className="mt-1 font-mono text-xs text-white/60">ID · {productId}</p>
            </div>
            <div className="grid gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Avg rating</p>
                <p className="mt-2 text-3xl font-semibold text-white">
                  {stats?.overallAverage ? stats.overallAverage.toFixed(1) : '—'}
                </p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Total reviews</p>
                <p className="mt-2 text-3xl font-semibold text-white">{stats?.totalReviews || 0}</p>
              </div>
              <div className="rounded-2xl border border-white/10 bg-white/5 p-4">
                <p className="text-xs uppercase tracking-[0.4em] text-white/50">Active filter</p>
                <p className="mt-2 text-xl font-semibold text-white">{selectedSource || 'All sources'}</p>
              </div>
            </div>
          </div>
          {productImage && (
            <div className="flex-shrink-0 overflow-hidden rounded-3xl border border-white/20 bg-white/5 p-2 lg:w-64">
              <img
                src={productImage}
                alt={productName || `Product ${productId}`}
                className="h-56 w-full rounded-2xl object-cover"
              />
            </div>
          )}
          <div className="flex flex-col gap-4">
            <button
              type="button"
              onClick={handleFetchReviews}
              disabled={fetchingNew || loading}
              className="inline-flex items-center justify-center rounded-2xl border border-fuchsia-300/40 bg-fuchsia-500/20 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-fuchsia-900/30 transition hover:bg-fuchsia-500/30 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-60"
            >
              {fetchingNew ? 'Fetching reviews…' : 'Trigger live fetch'}
            </button>
            {error && (
              <div className="rounded-2xl border border-rose-400/30 bg-rose-500/20 px-4 py-3 text-sm text-rose-50">
                {error}
              </div>
            )}
          </div>
        </div>
      </div>
      <div className="grid gap-6 lg:grid-cols-4">
        <div className="space-y-6 lg:col-span-3">
          <SourceBreakdown
            sourceBreakdown={stats?.sourceBreakdown || []}
            selectedSource={selectedSource}
            onSourceSelect={handleSourceFilter}
          />
          <div className="rounded-[28px] border border-white/10 bg-white/5 p-4 sm:p-6">
            <ReviewList
              reviews={filteredReviews}
              loading={loading}
              onFilterChange={() => {}}
              activeSource={selectedSource || undefined}
            />
          </div>
        </div>
        <div className="lg:col-span-1">
          <ReviewStats stats={stats || {}} loading={loading || fetchingNew} />
        </div>
      </div>
    </div>
  );
}

ProductPage.propTypes = {
  productId: PropTypes.string.isRequired,
  productName: PropTypes.string,
  productImage: PropTypes.string,
};

ProductPage.defaultProps = {
  productName: 'Wireless Headphones',
  productImage: null,
};
