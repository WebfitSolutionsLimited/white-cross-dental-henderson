import MinorBookingNotice from './MinorBookingNotice';
import Icon from './Icon';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL } from '@/lib/site';

export default function BookingBar({ title = 'Need a dental appointment?' }) {
  return (
    <section className="booking-bar">
      <div className="container">
        <div className="booking-panel">
          <div>
            <span className="eyebrow light">Online booking, 24/7</span>
            <h2>{title}</h2>
            <MinorBookingNotice light />
          </div>
          <div className="booking-actions">
            <a className="button button-white button-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book appointment <Icon name="arrow" size={18} /></a>
            <a className="phone-cta" href={PHONE_HREF}><Icon name="phone" size={18} /> {PHONE_LABEL}</a>
          </div>
        </div>
      </div>
    </section>
  );
}
