import { BOOKING_URL, PHONE_HREF } from '@/lib/site';

// Fixed call / book bar shown on phones only (CSS). Body has bottom padding so it never covers content.
export default function MobileActionBar() {
  return (
    <div className="mobile-actions" role="navigation" aria-label="Quick contact">
      <a href={PHONE_HREF} className="mobile-call">Call now</a>
      <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer" className="mobile-book">Book online</a>
    </div>
  );
}
