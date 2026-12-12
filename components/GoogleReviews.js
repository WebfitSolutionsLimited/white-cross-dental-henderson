import { REVIEWS, GOOGLE_RATING, GOOGLE_REVIEWS_URL } from '@/lib/reviews';

const Stars = ({ n = 5 }) => (
  <span className="stars" aria-label={`${n} out of 5 stars`}>{'★★★★★'.slice(0, Math.round(n))}</span>
);

export default function GoogleReviews({ limit = 6 }) {
  return (
    <section className="section soft" data-reveal>
      <div className="container">
        <div className="section-heading split">
          <div>
            <h2>What our patients say</h2>
            <p className="review-summary">
              <strong>{GOOGLE_RATING.rating}</strong> <span className="stars" aria-hidden="true">★</span> average from {GOOGLE_RATING.count} Google reviews
            </p>
          </div>
          <a className="text-link" href={GOOGLE_REVIEWS_URL} target="_blank" rel="noopener noreferrer">Read all reviews on Google →</a>
        </div>
        <div className="reviews-grid">
          {REVIEWS.slice(0, limit).map((r) => (
            <figure className="review-card" key={r.name}>
              <Stars />
              <blockquote>{r.text}</blockquote>
              <figcaption>{r.name} · Google review</figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}
