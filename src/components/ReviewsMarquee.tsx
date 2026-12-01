import React from 'react';
import { Star } from 'lucide-react';
import { CUSTOMER_REVIEWS } from '../data/reviewsData';
import type { CustomerReview } from '../types';

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/);
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0] ?? ''}${parts[parts.length - 1][0] ?? ''}`.toUpperCase();
}

function ReviewCard({ review }: { review: CustomerReview }) {
  return (
    <article className="reviews-marquee-card">
      <div>
        {/* Top Row: 5-star icons on left + relative date/time string on right */}
        <div className="mb-1.5 flex items-center justify-between gap-2">
          <div
            className="flex items-center gap-0.5"
            aria-label={`${review.rating} out of 5 stars`}
          >
            {Array.from({ length: 5 }).map((_, idx) => (
              <Star
                key={idx}
                className={`h-3 w-3 ${
                  idx < review.rating
                    ? 'fill-[#F59E0B] text-[#F59E0B]'
                    : 'fill-transparent text-[#D6CEC4]'
                }`}
                aria-hidden="true"
              />
            ))}
          </div>
          <span className="whitespace-nowrap text-[10px] font-medium text-[#6B5D51]">
            {review.dateLabel}
          </span>
        </div>

        {/* Middle: Compact quoted review text */}
        <blockquote className="reviews-marquee-quote">
          &ldquo;{review.comment}&rdquo;
        </blockquote>
      </div>

      {/* Bottom Author Bar */}
      <div className="reviews-marquee-author">
        <div
          className="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border border-[#140F0C]/30 bg-[#F4EFEA] text-[9px] font-extrabold text-[#140F0C]"
          aria-hidden="true"
        >
          {getInitials(review.name)}
        </div>
        <div className="min-w-0 flex-1">
          <p className="truncate font-display text-[11.5px] font-extrabold text-[#140F0C]">
            {review.name}
          </p>
          <p className="truncate text-[9.5px] text-[#6B5D51]">
            {review.visitMeta}
          </p>
        </div>
      </div>
    </article>
  );
}

/**
 * Compact seamless customer reviews marquee section with white review cards,
 * black outlines, continuous scrolling, and interactive hover pop-up cards.
 */
export function ReviewsMarquee() {
  return (
    <section
      className="reviews-marquee-section py-5 sm:py-6"
      aria-labelledby="reviews-heading"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <div className="max-w-lg">
          <p className="text-[9.5px] font-extrabold uppercase tracking-[0.16em] text-[#EA580C]">
            Customer Reviews
          </p>
          <h2
            id="reviews-heading"
            className="mt-0.5 font-display text-base font-extrabold tracking-tight text-[#F5EFE8] sm:text-lg"
          >
            What Neighbors Are Saying
          </h2>
        </div>

        <div className="reviews-marquee-viewport mt-3">
          <div className="reviews-marquee-track">
            <div className="reviews-marquee-group">
              {CUSTOMER_REVIEWS.map((review) => (
                <ReviewCard key={review.id} review={review} />
              ))}
            </div>

            <div className="reviews-marquee-group reviews-marquee-group-duplicate" aria-hidden="true">
              {CUSTOMER_REVIEWS.map((review) => (
                <ReviewCard key={`dup-${review.id}`} review={review} />
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
