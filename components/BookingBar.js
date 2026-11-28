import MinorBookingNotice from './MinorBookingNotice';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL } from '@/lib/site';

export default function BookingBar({ title = 'Need a dental appointment?' }) {
  return (
    <section className="booking-bar">
      <div className="container booking-bar-inner">
        <div>
          <span className="eyebrow light">Online booking available anytime</span>
          <h2>{title}</h2>
        </div>
        <div className="booking-action-wrap">
          <div className="booking-actions">
            <a className="button button-white" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
            <a className="phone-cta" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
          </div>
          <MinorBookingNotice light />
        </div>
      </div>
    </section>
  );
}
