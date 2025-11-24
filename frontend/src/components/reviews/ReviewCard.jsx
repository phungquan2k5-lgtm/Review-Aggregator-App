import React, { useState, useMemo } from 'react';
import PropTypes from 'prop-types';

const renderStars = rating => {
  const clamped = Math.max(0, Math.min(5, Math.round(rating || 0)));
  return Array.from({ length: 5 }, (_, idx) => idx < clamped);
};

/**
 * Utility: relative time (very small implementation)
 * @param {string} isoDate
 * @returns {string}
 */
const relativeDate = (isoDate) => {
  try {
    const now = new Date();
    const d = new Date(isoDate);
    const diff = Math.floor((now - d) / 1000); // seconds
    if (diff < 60) return `${diff} second${diff === 1 ? '' : 's'} ago`;
    const mins = Math.floor(diff / 60);
    if (mins < 60) return `${mins} minute${mins === 1 ? '' : 's'} ago`;
    const hours = Math.floor(mins / 60);
    if (hours < 24) return `${hours} hour${hours === 1 ? '' : 's'} ago`;
    const days = Math.floor(hours / 24);
    if (days < 30) return `${days} day${days === 1 ? '' : 's'} ago`;
    const months = Math.floor(days / 30);
    if (months < 12) return `${months} month${months === 1 ? '' : 's'} ago`;
    const years = Math.floor(months / 12);
    return `${years} year${years === 1 ? '' : 's'} ago`;
  } catch (e) {
    return isoDate;
  }
};

/**
 * Map source to Tailwind badge color classes
 */
const sourceBadgeClass = (source) => {
  switch ((source || '').toLowerCase()) {
    case 'amazon':
      return 'border-orange-400/40 bg-orange-500/20 text-orange-100';
    case 'bestbuy':
      return 'border-blue-400/40 bg-blue-500/20 text-blue-100';
    case 'walmart':
      return 'border-green-400/40 bg-green-500/20 text-green-100';
    default:
      return 'border-white/20 bg-white/10 text-white/80';
  }
};

/**
 * ReviewCard
 * @param {{review: {id:string|number, source:string, author:string, rating:number, title:string, content:string, date:string}}} props
 */
export default function ReviewCard({ review }) {
  const [expanded, setExpanded] = useState(false);

  const { id, source, author, rating, title, content, date } = review;

  const shortContent = useMemo(() => {
    if (!content) return '';
    const max = 220; // characters before truncation
    return content.length > max ? content.slice(0, max).trim() + '…' : content;
  }, [content]);

  const needsTruncate = content && content.length > 220;

  return (
    <article
      aria-labelledby={`review-title-${id}`}
      className="rounded-[30px] border border-white/10 bg-gradient-to-br from-slate-900/40 via-slate-900/20 to-slate-800/40 p-4 sm:p-6 text-white/80 shadow-lg shadow-black/30"
    >
      <header className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex flex-wrap items-center gap-2">
            <span
              className={`inline-flex items-center rounded-full border px-3 py-1 text-xs font-semibold ${sourceBadgeClass(source)}`}
              aria-label={`Source: ${source}`}
            >
              {source}
            </span>
            <div className="flex items-center gap-1 text-amber-300" aria-hidden="true">
              {renderStars(rating).map((filled, idx) => (
                <svg
                  key={idx}
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox="0 0 24 24"
                  fill={filled ? 'currentColor' : 'none'}
                  stroke="currentColor"
                  className="h-4 w-4"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth="1.5"
                    d="M12 3.5l2.31 4.68 5.17.75-3.74 3.64.88 5.19L12 15.9l-4.62 2.46.88-5.19L4.5 8.93l5.19-.75L12 3.5z"
                  />
                </svg>
              ))}
            </div>
          </div>
          <div className="mt-2 text-sm text-white/60">
            <span className="font-semibold text-white">{author}</span>
            <span className="mx-2 text-white/30">•</span>
            <time dateTime={date}>{relativeDate(date)}</time>
          </div>
        </div>
        <div className="text-right text-xs uppercase tracking-[0.4em] text-white/50">
          Score {rating?.toFixed ? rating.toFixed(1) : rating}/5
          {review?.verifiedPurchase && (
            <span className="mt-2 block rounded-full border border-emerald-300/40 bg-emerald-500/20 px-3 py-1 text-[10px] font-semibold text-emerald-100">
              Verified
            </span>
          )}
        </div>
      </header>

      <section className="mt-4">
        <h3 id={`review-title-${id}`} className="text-lg font-semibold text-white">
          {title}
        </h3>

        <div className="mt-3 text-sm leading-relaxed text-white/80">
          <p aria-label={`Review content for ${author}`}>
            {expanded || !needsTruncate ? content : shortContent}
          </p>

          {needsTruncate && (
            <button
              type="button"
              onClick={() => setExpanded(v => !v)}
              className="mt-3 text-xs uppercase tracking-[0.3em] text-fuchsia-200 transition hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-fuchsia-200/60 focus-visible:ring-offset-2 focus-visible:ring-offset-slate-900"
              aria-expanded={expanded}
              aria-controls={`review-content-${id}`}
            >
              {expanded ? 'Collapse' : 'Expand'}
            </button>
          )}
        </div>
      </section>
    </article>
  );
}

ReviewCard.propTypes = {
  review: PropTypes.shape({
    id: PropTypes.oneOfType([PropTypes.string, PropTypes.number]).isRequired,
    source: PropTypes.string.isRequired,
    author: PropTypes.string.isRequired,
    rating: PropTypes.number.isRequired,
    title: PropTypes.string.isRequired,
    content: PropTypes.string.isRequired,
    date: PropTypes.string.isRequired,
    verifiedPurchase: PropTypes.bool,
  }).isRequired,
};
