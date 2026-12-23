import { useEffect, useState } from 'react';
import { ExternalLink, Star } from 'lucide-react';
import { BUSINESS_INFO, GOOGLE_REVIEWS, type ClientReview } from '../data/studioData';

function FiveStars() {
  return (
    <span className="inline-flex items-center gap-0.5" aria-label="5 out of 5 stars">
      {[1, 2, 3, 4, 5].map((i) => (
        <Star key={i} className="h-4 w-4 fill-[#9A6E38] text-[#9A6E38]" />
      ))}
    </span>
  );
}

function ReviewCard({ review }: { review: ClientReview }) {
  const isTagsOnly = !review.quote && review.tags && review.tags.length > 0;

  return (
    <article className="flex h-[268px] w-[310px] sm:w-[356px] shrink-0 flex-col justify-between rounded-sm border border-[#11161F]/10 bg-white p-6 shadow-xs select-none">
      <div className="min-h-0 flex-1 overflow-hidden">
        <div className="flex items-center justify-between gap-3">
          <FiveStars />
          <span className="text-xs font-medium text-[#555E6D]">Google</span>
        </div>

        {review.quote && (
          <p className="mt-4 whitespace-pre-line text-sm leading-relaxed text-[#2D3748] line-clamp-5">
            “{review.quote}”
          </p>
        )}

        {isTagsOnly && (
          <div className="mt-4 space-y-2">
            <p className="text-xs font-semibold text-[#9A6E38]">Highlighted ratings</p>
            <p className="text-sm leading-relaxed text-[#2D3748]">
              {review.tags!.join(' · ')}
            </p>
            {review.service && (
              <p className="pt-1 text-xs font-medium text-[#555E6D]">
                Service: {review.service}
              </p>
            )}
          </div>
        )}
      </div>

      <div className="mt-4 flex items-center gap-3 border-t border-[#11161F]/10 pt-4 shrink-0">
        <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-[#11161F] text-sm font-semibold text-[#D2A362]">
          {review.author.charAt(0).toUpperCase()}
        </div>
        <div className="min-w-0">
          <p className="truncate text-sm font-semibold text-[#11161F]">{review.author}</p>
          <p className="text-xs text-[#555E6D]">Verified Google Review</p>
        </div>
      </div>
    </article>
  );
}

export function ReviewsSection() {
  const [isPaused, setIsPaused] = useState(false);
  const [prefersReducedMotion, setPrefersReducedMotion] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setPrefersReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  // Duplicate list once for seamless 50% loop translate3d animation
  const loopReviews = [...GOOGLE_REVIEWS, ...GOOGLE_REVIEWS];

  return (
    <section
      id="reviews"
      className="bg-[#F8F7F4] text-[#1A202C] py-20 sm:py-28 border-t border-[#11161F]/10 scroll-mt-16 overflow-hidden"
    >
      <div className="mx-auto max-w-7xl px-5 sm:px-8">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6">
          <div className="max-w-2xl">
            <p className="text-xs font-medium tracking-wide text-[#9A6E38]">
              Testimonials · Google Reviews
            </p>
            <h2
              className="mt-2 font-display text-3xl sm:text-4xl lg:text-5xl font-semibold text-[#11161F] leading-tight"
              style={{ textWrap: 'balance' }}
            >
              Trusted by homeowners across Santacruz East
            </h2>
            <div className="mt-3 flex flex-wrap items-center gap-3 text-sm text-[#555E6D] tabular-nums">
              <FiveStars />
              <span>
                {BUSINESS_INFO.googleRating.toFixed(1)} out of 5 based on{' '}
                {BUSINESS_INFO.googleReviewCount} Google reviews
              </span>
            </div>
          </div>

          <a
            href={BUSINESS_INFO.googleMapsShareUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#9A6E38] hover:text-[#11161F] transition-colors whitespace-nowrap shrink-0"
          >
            <span>See all on Google Maps</span>
            <ExternalLink className="h-4 w-4" />
          </a>
        </div>
      </div>

      {/* Smooth GPU-composited infinite auto-scrolling carousel */}
      <div
        role="region"
        aria-label="Customer testimonials carousel"
        onMouseEnter={() => setIsPaused(true)}
        onMouseLeave={() => setIsPaused(false)}
        onFocus={() => setIsPaused(true)}
        onBlur={() => setIsPaused(false)}
        onTouchStart={() => setIsPaused(true)}
        onTouchEnd={() => setIsPaused(false)}
        className={`mt-10 w-full ${
          prefersReducedMotion ? 'overflow-x-auto px-5 sm:px-8' : 'overflow-hidden'
        }`}
      >
        <div
          className={
            prefersReducedMotion
              ? 'flex gap-5 w-max pb-2'
              : `reviews-marquee-track gap-5 pr-5 ${isPaused ? 'is-paused' : ''}`
          }
        >
          {(prefersReducedMotion ? GOOGLE_REVIEWS : loopReviews).map((rev, idx) => (
            <ReviewCard key={`${rev.id}-${idx}`} review={rev} />
          ))}
        </div>
      </div>

      <div className="mx-auto max-w-7xl px-5 sm:px-8 mt-6">
        <p className="text-xs text-[#555E6D]">
          {prefersReducedMotion
            ? 'Auto-scroll disabled for reduced-motion preference. Swipe horizontally to browse all testimonials.'
            : 'Hover or touch any card to pause.'}
        </p>
      </div>
    </section>
  );
}
