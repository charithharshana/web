import React, { useMemo, useState } from 'react';
import { motion } from 'framer-motion';
import * as FiIcons from 'react-icons/fi';
import SafeIcon from '../common/SafeIcon';
import SEOHead from '../components/SEO/SEOHead';
import { getSEOConfig } from '../utils/seoConfig';
import { REVIEW_SOURCES, reviews } from '../data/reviews';

const { FiStar, FiExternalLink, FiChevronDown, FiCheck, FiMessageSquare } = FiIcons;

function RatingStars({ rating, bestRating }) {
  const scaledRating = bestRating === 10 ? rating / 2 : rating;
  return (
    <div className="flex items-center gap-2" aria-label={`Rated ${rating} out of ${bestRating}`}>
      <div className="flex" aria-hidden="true">
        {[1, 2, 3, 4, 5].map(star => (
          <SafeIcon
            key={star}
            icon={FiStar}
            className={`w-4 h-4 ${star <= Math.round(scaledRating) ? 'text-ceylon-gold fill-current' : 'text-gray-300'}`}
          />
        ))}
      </div>
      <span className="text-sm font-semibold text-night-charcoal">{rating}/{bestRating}</span>
    </div>
  );
}

function ReviewCard({ review, index }) {
  const [expanded, setExpanded] = useState(false);
  const source = REVIEW_SOURCES[review.source];
  const content = review.text || review.note;
  const isLong = content.length > 280;
  const visibleContent = expanded || !isLong ? content : `${content.slice(0, 280).trim()}…`;

  return (
    <motion.article
      initial={{ y: 24, opacity: 0 }}
      whileInView={{ y: 0, opacity: 1 }}
      transition={{ delay: Math.min(index * 0.05, 0.25), duration: 0.5 }}
      viewport={{ once: true }}
      className="flex flex-col bg-white rounded-2xl border border-gray-100 shadow-md p-5 sm:p-6"
    >
      <div className="flex items-start justify-between gap-4 mb-4">
        <div className="min-w-0">
          <h3 className="font-semibold text-lg text-night-charcoal break-words">{review.author}</h3>
          <p className="text-sm text-gray-500 mt-1">
            {[review.location, review.date].filter(Boolean).join(' · ')}
            {review.relativeDateAtCapture && <span className="block text-xs mt-1">Approximate date; shown as “{review.relativeDateAtCapture}” when checked on 29 December 2026.</span>}
          </p>
        </div>
        <span className="flex-shrink-0 rounded-full bg-ivory-mist px-3 py-1 text-xs font-semibold text-emerald-canopy">
          {source.name}
        </span>
      </div>

      <div className="mb-4">
        <RatingStars rating={review.rating} bestRating={review.bestRating} />
      </div>

      {review.text ? (
        <blockquote className="text-gray-700 leading-relaxed whitespace-pre-line break-words">
          “{visibleContent}”
        </blockquote>
      ) : (
        <p className="text-gray-600 leading-relaxed italic break-words">{visibleContent}</p>
      )}

      {review.translated && <p className="text-xs text-gray-500 mt-3">Translated by the source platform.</p>}

      <div className="mt-auto pt-5 flex flex-wrap items-center gap-x-5 gap-y-2">
        {isLong && (
          <button
            type="button"
            onClick={() => setExpanded(value => !value)}
            aria-expanded={expanded}
            className="min-h-11 inline-flex items-center gap-1 text-sm font-semibold text-emerald-canopy underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy"
          >
            {expanded ? 'Show less' : 'Read full review'}
            <SafeIcon icon={FiChevronDown} className={`w-4 h-4 transition-transform motion-reduce:transition-none ${expanded ? 'rotate-180' : ''}`} aria-hidden="true" />
          </button>
        )}
        <a
          href={source.url}
          target="_blank"
          rel="noopener noreferrer"
          className="min-h-11 inline-flex items-center gap-1 text-sm font-semibold text-gray-600 hover:text-emerald-canopy underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy"
          aria-label={`View ${source.name} reviews for this property (opens in a new tab)`}
        >
          View on {source.name}
          <SafeIcon icon={FiExternalLink} className="w-4 h-4" aria-hidden="true" />
        </a>
      </div>
    </motion.article>
  );
}

function Reviews() {
  const [filter, setFilter] = useState('all');
  const seoConfig = getSEOConfig('reviews');
  const visibleReviews = useMemo(
    () => filter === 'all' ? reviews : reviews.filter(review => review.source === filter),
    [filter]
  );

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      transition={{ duration: 0.5 }}
    >
      <SEOHead
        title={seoConfig.title}
        description={seoConfig.description}
        keywords={seoConfig.keywords}
        canonicalUrl={seoConfig.canonicalUrl}
        ogImage={seoConfig.ogImage}
      />

      <section className="relative py-16 sm:py-20 bg-gradient-to-br from-emerald-canopy to-ocean-teal text-white">
        <div className="absolute inset-0 opacity-20" aria-hidden="true">
          <img src="/images/hero/mountain-breeze-galle-scenic-mountain-garden-views.jpg" alt="" className="w-full h-full object-cover" />
        </div>
        <div className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <h1 className="text-4xl sm:text-5xl md:text-6xl font-playfair font-bold mb-5">Guest Reviews</h1>
          <p className="text-lg sm:text-xl max-w-3xl mx-auto text-white/90">
            Recent experiences shared publicly on Google and Booking.com, including both praise and practical feedback.
          </p>
          <p className="text-sm mt-4 text-white/75">Review summaries checked {REVIEW_SOURCES.google.checkedAt}. Ratings can change as new reviews are published.</p>
        </div>
      </section>

      <section aria-label="Review platform summaries" className="py-12 sm:py-16 bg-ivory-mist">
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {Object.entries(REVIEW_SOURCES).map(([id, source]) => (
              <article key={id} className="bg-white rounded-2xl shadow-lg p-6 sm:p-8">
                <div className="flex items-start justify-between gap-4 mb-5">
                  <div>
                    <h2 className="text-2xl font-playfair font-bold text-night-charcoal">{source.name}</h2>
                    <p className="text-gray-600 mt-1">{source.summary}</p>
                  </div>
                  <SafeIcon icon={FiMessageSquare} className="w-7 h-7 text-emerald-canopy flex-shrink-0" aria-hidden="true" />
                </div>
                <p className="text-4xl font-bold text-night-charcoal">{source.ratingLabel}</p>
                <p className="text-gray-600 mt-2">Based on {source.reviewCount} public reviews</p>

                {source.distribution && (
                  <div className="mt-5 space-y-2" aria-label="Google rating distribution">
                    {source.distribution.map(item => (
                      <div key={item.stars} className="grid grid-cols-[3rem_minmax(0,1fr)_2rem] items-center gap-3 text-sm text-gray-600">
                        <span>{item.stars} star{item.stars === 1 ? '' : 's'}</span>
                        <div className="h-2 rounded-full bg-gray-100 overflow-hidden" aria-hidden="true">
                          <div className="h-full bg-ceylon-gold rounded-full" style={{ width: `${(item.count / source.reviewCount) * 100}%` }} />
                        </div>
                        <span className="text-right">{item.count}</span>
                      </div>
                    ))}
                  </div>
                )}

                <a
                  href={source.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="mt-6 min-h-11 inline-flex items-center gap-2 text-emerald-canopy font-semibold underline underline-offset-4 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy"
                >
                  View all reviews on {source.name}
                  <SafeIcon icon={FiExternalLink} className="w-4 h-4" aria-hidden="true" />
                </a>
              </article>
            ))}
          </div>
        </div>
      </section>

      <section aria-labelledby="recent-reviews-heading" className="py-16 sm:py-20 bg-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-6 mb-8">
            <div>
              <h2 id="recent-reviews-heading" className="text-3xl sm:text-4xl font-playfair font-bold text-night-charcoal mb-3">Recent guest experiences</h2>
              <p className="text-gray-600 max-w-2xl">A curated selection of publicly visible reviews. Select a source to filter the list.</p>
            </div>
            <div className="flex flex-wrap gap-2" role="group" aria-label="Filter reviews by source">
              {[
                { id: 'all', label: `All (${reviews.length})` },
                { id: 'google', label: `Google (${reviews.filter(review => review.source === 'google').length})` },
                { id: 'booking', label: `Booking.com (${reviews.filter(review => review.source === 'booking').length})` }
              ].map(option => (
                <button
                  key={option.id}
                  type="button"
                  onClick={() => setFilter(option.id)}
                  aria-pressed={filter === option.id}
                  className={`min-h-11 px-4 py-2 rounded-lg border-2 font-semibold transition-colors focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy ${
                    filter === option.id
                      ? 'bg-emerald-canopy border-emerald-canopy text-white'
                      : 'bg-white border-gray-200 text-night-charcoal hover:border-emerald-canopy'
                  }`}
                >
                  {filter === option.id && <SafeIcon icon={FiCheck} className="inline w-4 h-4 mr-1" aria-hidden="true" />}
                  {option.label}
                </button>
              ))}
            </div>
          </div>

          <p className="sr-only" role="status">Showing {visibleReviews.length} reviews from {filter === 'all' ? 'all sources' : REVIEW_SOURCES[filter].name}.</p>
          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6 items-start">
            {visibleReviews.map((review, index) => <ReviewCard key={review.id} review={review} index={index} />)}
          </div>
        </div>
      </section>

      <section className="py-12 bg-ivory-mist">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <SafeIcon icon={FiStar} className="w-8 h-8 text-ceylon-gold fill-current mx-auto mb-4" aria-hidden="true" />
          <h2 className="text-2xl sm:text-3xl font-playfair font-bold text-night-charcoal mb-4">Plan your own Mountain Breeze stay</h2>
          <p className="text-gray-600 mb-6">Read the latest reviews on the source platforms before booking. We’re happy to answer questions about the cabanas, location, and facilities.</p>
          <a
            href="https://wa.me/94775145131?text=Hello! I read the guest reviews and would like to ask about availability at The Mountain Breeze Galle Cabanas."
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex min-h-12 items-center justify-center px-6 py-3 bg-emerald-canopy text-white font-semibold rounded-lg hover:bg-[#0d6f4b] focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-emerald-canopy transition-colors"
          >
            Ask about availability
          </a>
        </div>
      </section>
    </motion.div>
  );
}

export default Reviews;
