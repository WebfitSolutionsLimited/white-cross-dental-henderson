import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import PageHero from '@/components/PageHero';
import BookingBar from '@/components/BookingBar';
import HoursList from '@/components/HoursList';

const BOOKING_URL = 'https://apac.dentalhub.online/soe/new/%20?pid=NZWCH01';

export const metadata = pageMeta({
  title: 'Emergency Dentist Henderson',
  description: 'Emergency dentist on Lincoln Road, Henderson, open 7 days. Toothache, broken or knocked-out teeth and dental injuries. Call (09) 837-2915 or book online.',
  path: '/emergency-dentist'
});

const faqs = [
  {
    q: 'Are you open for dental emergencies on weekends?',
    a: 'Yes. We are open seven days: Monday to Thursday 8 am to 7 pm, Friday 8 am to 6:30 pm, Saturday 8 am to 5 pm and Sunday 8 am to 4 pm. We are open on public holidays, though times may vary.'
  },
  {
    q: 'Do I need an appointment for an emergency?',
    a: 'In most cases an appointment is necessary unless it is a genuine emergency. Call us on (09) 837-2915 or book online to find the next available appointment.'
  },
  {
    q: 'Is my dental injury covered by ACC?',
    a: 'We are an ACC registered clinic. If your dental injury was caused by an accident, ACC may contribute to your treatment. An ACC surcharge of $75 (GST inclusive) applies to patients over 18; patients 18 and under are free.'
  },
  {
    q: 'Where are you located?',
    a: 'We are at 131 Lincoln Road, Henderson, Auckland 0610, right behind McDonald’s, and next to the Westcare Whitecross Accident and Medical if you also need medical care.'
  }
];

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: faqs.map((f) => ({
    '@type': 'Question',
    name: f.q,
    acceptedAnswer: { '@type': 'Answer', text: f.a }
  }))
};

export default function EmergencyDentistPage() {
  return (
    <>
      <PageHero title="Emergency Dentist in Henderson" eyebrow="Henderson, open 7 days" intro="Toothache, a broken or knocked-out tooth, or a dental injury? Call us and we will find the next available appointment.">
        <a className="button button-lg" href="tel:+6498372915">Call (09) 837-2915</a>
        <a className="button button-outline button-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
      </PageHero>

      <section className="section">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Urgent dental care</span>
            <h2>Urgent dental problem? We can help.</h2>
            <p>White Cross Dental Henderson is a seven-day dental clinic on Lincoln Road. If you have a dental emergency, call us or book online to find the next available appointment.</p>
            <p>We are an ACC registered clinic and are located next to the Westcare Whitecross Accident and Medical if you require medical treatment alongside your dental care.</p>
            <div className="inline-actions">
              <a className="button" href="tel:+6498372915">Call (09) 837-2915</a>
              <a className="text-link" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
            </div>
          </div>
          <div className="about-image">
            <Image src="/images/hero-user.png" alt="Emergency dental treatment at White Cross Dental Henderson" fill sizes="(max-width:900px) 100vw, 48vw" className="cover" />
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container two-column">
          <div className="finance-panel">
            <span className="eyebrow">Common dental emergencies</span>
            <h2>When to contact us</h2>
            <ul className="check-list">
              <li>Severe or ongoing toothache</li>
              <li>A broken, chipped or cracked tooth</li>
              <li>A knocked-out or loosened tooth</li>
              <li>A lost filling or crown</li>
              <li>Swelling or pain in your gums or jaw</li>
              <li>A dental injury from sport, a fall or an accident</li>
            </ul>
            <p className="alert-note">If you have severe facial swelling or difficulty breathing or swallowing, call 111 or go to your nearest emergency department.</p>
          </div>
          <div className="hours-panel">
            <span className="eyebrow">Opening hours</span>
            <h2>Open seven days</h2>
            <HoursList />
            <a className="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Accidents</span>
            <h2>Injured in an accident?</h2>
          </div>
          <p>Dental injuries caused by an accident may be covered by ACC. See our <Link href="/acc-dental-injuries">ACC dental injuries</Link> page for costs and how a claim works.</p>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Questions</span>
            <h2>Emergency dental FAQs</h2>
          </div>
          <div className="faq-list">
            {faqs.map((f) => (
              <details className="faq" key={f.q}>
                <summary>{f.q}</summary>
                <p>{f.a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <BookingBar title="Need to see a dentist urgently?" />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
    </>
  );
}
