import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import BookingBar from '@/components/BookingBar';
import ClinicGallery from '@/components/ClinicGallery';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL, CLINIC_PHOTOS, SHOW_PLACEHOLDERS } from '@/lib/site';

export const metadata = pageMeta({
  title: 'Our Dental Clinic in Henderson',
  description: 'Take a look inside White Cross Dental Henderson on Lincoln Road: upgraded treatment rooms, panoramic x-ray and a seven-day clinic next to Westcare Accident and Medical.',
  path: '/our-clinic'
});

const features = [
  ['Upgraded treatment rooms', 'Two surgeries recently refurbished with new ceilings and lighting, with more improvements under way.'],
  ['Panoramic x-ray on site', 'Full-jaw x-rays taken in the clinic, for our patients or on referral from another practice.'],
  ['IV sedation available', 'Intravenous sedation for nervous patients and more complex wisdom tooth removal.'],
  ['Next to Accident & Medical', 'Located beside Westcare Whitecross Accident and Medical for combined medical and dental care.'],
];

export default function OurClinicPage() {
  return (
    <>
      <PageHero
        title="Our Dental Clinic in Henderson"
        eyebrow="131 Lincoln Road, Henderson"
        intro="A modern, comfortable seven-day dental clinic in the heart of Henderson."
      >
        <a className="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Appointment</a>
        <a className="button button-outline" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
      </PageHero>

      <section className="section">
        <div className="container">
          <div className="features-grid">
            {features.map(([t, d]) => (
              <article className="feature-tile" key={t}>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </div>
      </section>

      {(CLINIC_PHOTOS.length > 0 || SHOW_PLACEHOLDERS) && (
      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Inside the clinic</span>
            <h2>Take a look around</h2>
          </div>
          <ClinicGallery />
        </div>
      </section>
      )}

      <BookingBar title="Come and see us on Lincoln Road." />
    </>
  );
}
