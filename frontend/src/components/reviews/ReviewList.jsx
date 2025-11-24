import React, { useState, useMemo, useEffect, useRef } from 'react';
import PropTypes from 'prop-types';
import ReviewCard from './ReviewCard';

function SkeletonCard() {
  return (
    <div className="w-full rounded-2xl border border-white/10 bg-white/5 p-4 sm:p-6 text-white/60 animate-pulse">
      <div className="mb-3 h-4 w-1/3 rounded bg-white/15" />
      <div className="mb-2 h-3 w-1/4 rounded bg-white/10" />
      <div className="h-6 w-full rounded bg-white/10" />
    </div>
  );
}

const REVIEWS_PER_PAGE = 10;
const SEARCH_DEBOUNCE_MS = 300;
const RATING_FILTERS = ['All', '5', '4+', '3+', '2+', '1+'];

export default function ReviewList({ reviews, loading, onFilterChange, activeSource }) {
  const [sourceFilter, setSourceFilter] = useState('All');
  const [ratingFilter, setRatingFilter] = useState('All');
  const [sortBy, setSortBy] = useState('date-newest');
  const [currentPage, setCurrentPage] = useState(1);
  const [searchInput, setSearchInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const searchTimeoutRef = useRef(null);
  const externalSourceRef = useRef(activeSource);

  useEffect(() => {
    // Debounce search input
    if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    searchTimeoutRef.current = setTimeout(() => {
      setSearchQuery(searchInput);
      setCurrentPage(1); // reset to page 1 when search changes
    }, SEARCH_DEBOUNCE_MS);
    return () => {
      if (searchTimeoutRef.current) clearTimeout(searchTimeoutRef.current);
    };
  }, [searchInput]);

  useEffect(() => {
    if (typeof onFilterChange === 'function') onFilterChange({ source: sourceFilter, rating: ratingFilter });
    setCurrentPage(1); // reset to page 1 when filters change
  }, [sourceFilter, ratingFilter, onFilterChange]);

  useEffect(() => {
    if (activeSource === externalSourceRef.current) return;
    if (activeSource) {
      setSourceFilter(activeSource);
    } else {
      setSourceFilter('All');
    }
    externalSourceRef.current = activeSource;
  }, [activeSource]);

  const filtered = useMemo(() => {
    let out = Array.isArray(reviews) ? reviews.slice() : [];
    
    // Apply filters
    if (sourceFilter && sourceFilter !== 'All') {
      out = out.filter((r) => (r.source || '').toLowerCase() === sourceFilter.toLowerCase());
    }
    if (ratingFilter && ratingFilter !== 'All') {
      if (ratingFilter === '5') out = out.filter((r) => r.rating === 5);
      else if (ratingFilter.endsWith('+')) {
        const min = parseInt(ratingFilter.replace('+', ''), 10);
        out = out.filter((r) => r.rating >= min);
      }
    }

    // Apply search
    if (searchQuery) {
      const q = searchQuery.toLowerCase();
      out = out.filter((r) => 
        (r.title && r.title.toLowerCase().includes(q)) ||
        (r.content && r.content.toLowerCase().includes(q))
      );
    }

    // Apply sorting
    if (sortBy === 'date-newest') {
      out.sort((a, b) => new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'date-oldest') {
      out.sort((a, b) => new Date(a.date) - new Date(b.date));
    } else if (sortBy === 'rating-highest') {
      out.sort((a, b) => b.rating - a.rating || new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'rating-lowest') {
      out.sort((a, b) => a.rating - b.rating || new Date(b.date) - new Date(a.date));
    } else if (sortBy === 'source-az') {
      out.sort((a, b) => (a.source || '').localeCompare(b.source || '') || new Date(b.date) - new Date(a.date));
    }

    return out;
  }, [reviews, sourceFilter, ratingFilter, sortBy, searchQuery]);

  const totalPages = Math.ceil(filtered.length / REVIEWS_PER_PAGE);
  const startIdx = (currentPage - 1) * REVIEWS_PER_PAGE;
  const endIdx = startIdx + REVIEWS_PER_PAGE;
  const paginatedReviews = filtered.slice(startIdx, endIdx);

  const sourceOptions = useMemo(() => {
    const unique = new Set();
    if (Array.isArray(reviews)) {
      reviews.forEach(r => {
        if (r?.source) unique.add(r.source);
      });
    }
    return ['All', ...Array.from(unique)];
  }, [reviews]);

  return (
    <section aria-label="Product reviews" className="space-y-6 text-white">
      <div className="space-y-4 rounded-2xl border border-white/10 bg-slate-900/40 p-4 sm:p-6">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">Review filters</p>
            <p className="text-sm text-white/70">
              {filtered.length} of {(reviews || []).length} reviews
            </p>
          </div>
          {searchQuery && (
            <span className="text-xs font-mono text-white/50">Query “{searchQuery}”</span>
          )}
        </div>

        <div className="grid gap-4 md:grid-cols-[minmax(0,1fr)_220px]">
          <div>
            <label htmlFor="search-reviews" className="text-xs uppercase tracking-[0.4em] text-white/50">
              Search commentary
            </label>
            <input
              id="search-reviews"
              type="text"
              placeholder="Search by title or content..."
              value={searchInput}
              onChange={e => setSearchInput(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-4 py-2.5 text-sm text-white placeholder:text-white/50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-300/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              aria-label="Search reviews by title or content"
            />
          </div>

          <div>
            <label htmlFor="sort-by" className="text-xs uppercase tracking-[0.4em] text-white/50">
              Sort stream
            </label>
            <select
              id="sort-by"
              value={sortBy}
              onChange={e => setSortBy(e.target.value)}
              className="mt-2 w-full rounded-2xl border border-white/20 bg-white/10 px-3 py-2 text-sm text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-indigo-300/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              aria-label="Sort reviews"
            >
              <option value="date-newest">Newest first</option>
              <option value="date-oldest">Oldest first</option>
              <option value="rating-highest">Highest rating</option>
              <option value="rating-lowest">Lowest rating</option>
              <option value="source-az">Source (A–Z)</option>
            </select>
          </div>
        </div>

        <div className="grid gap-4 lg:grid-cols-2">
          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">Source</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {sourceOptions.map(option => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setSourceFilter(option)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition ${
                    sourceFilter === option
                      ? 'border-fuchsia-300/60 bg-fuchsia-500/30 text-white'
                      : 'border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  {option}
                </button>
              ))}
            </div>
          </div>

          <div>
            <p className="text-xs uppercase tracking-[0.4em] text-white/50">Rating</p>
            <div className="mt-2 flex flex-wrap gap-2">
              {RATING_FILTERS.map(option => (
                <button
                  type="button"
                  key={option}
                  onClick={() => setRatingFilter(option)}
                  className={`rounded-full border px-3 py-1 text-xs font-semibold tracking-wide transition ${
                    ratingFilter === option
                      ? 'border-amber-300/70 bg-amber-500/30 text-white'
                      : 'border-white/15 text-white/70 hover:text-white'
                  }`}
                >
                  {option === 'All' ? 'All ratings' : option.replace('+', '★+')}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      <div>
        {loading ? (
          <div className="space-y-3">
            <SkeletonCard />
            <SkeletonCard />
            <SkeletonCard />
          </div>
        ) : filtered && filtered.length ? (
          <div className="space-y-3">
            {paginatedReviews.map(r => (
              <ReviewCard key={r.id} review={r} />
            ))}
          </div>
        ) : (
          <div className="rounded-2xl border border-dashed border-white/20 bg-white/5 px-6 py-10 text-center text-white/60">
            No reviews match your filters.
          </div>
        )}
      </div>

      {filtered.length > 0 && totalPages > 1 && (
        <nav
          className="flex flex-col gap-3 rounded-2xl border border-white/10 bg-slate-900/60 p-4 sm:flex-row sm:items-center sm:justify-between"
          aria-label="Review pagination"
        >
          <button
            type="button"
            onClick={() => setCurrentPage(Math.max(1, currentPage - 1))}
            disabled={currentPage === 1}
            className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Previous
          </button>
          <div className="text-sm font-medium text-white/70">
            Page {currentPage} of {totalPages}
          </div>
          <button
            type="button"
            onClick={() => setCurrentPage(Math.min(totalPages, currentPage + 1))}
            disabled={currentPage === totalPages}
            className="inline-flex items-center justify-center rounded-2xl border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-white transition hover:bg-white/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-white/40 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-40"
          >
            Next
          </button>
        </nav>
      )}
    </section>
  );
}

ReviewList.propTypes = {
  reviews: PropTypes.arrayOf(PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    source: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
  })),
  loading: PropTypes.bool,
  onFilterChange: PropTypes.func,
  activeSource: PropTypes.string,
};

ReviewList.defaultProps = {
  reviews: [],
  loading: false,
  onFilterChange: () => {},
  activeSource: undefined,
};
