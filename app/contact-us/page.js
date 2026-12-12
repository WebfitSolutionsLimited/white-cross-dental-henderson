import { pageMeta } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import HoursList from '@/components/HoursList';
import { DIRECTIONS_URL } from '@/lib/site';
import ContactForm from '@/components/ContactForm';
import FacebookIcon from '@/components/FacebookIcon';
import MinorBookingNotice from '@/components/MinorBookingNotice';

export const metadata = pageMeta({
  title: 'Contact & Opening Hours',
  description: 'Call (09) 837-2915 or visit 131 Lincoln Road, Henderson. Open 7 days: Mon–Thu 8am–7pm, Fri 8am–6:30pm, Sat 8am–5pm, Sun 8am–4pm. Book online anytime.',
  path: '/contact-us'
});

export default function ContactPage() {
  return (
    <>
      <PageHero title="Contact Our Henderson Dental Clinic" eyebrow="We are here seven days a week" intro="131 Lincoln Road, Henderson. Call, email or book online any time." />
      <section className="section">
        <div className="container contact-grid">
          <div className="contact-info">
            <span className="eyebrow">Contact us</span>
            <h2>Visit or contact our Henderson clinic</h2>
            <h3>Opening Hours</h3>
            <HoursList compact />

            <div className="contact-stack">
              <a href="tel:+6498372915"><span>Phone</span><strong>09 837 2915</strong></a>
              <a href="mailto:reception@dentisthenderson.co.nz"><span>Email</span><strong>reception@dentisthenderson.co.nz</strong></a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"><span>Directions</span><strong>131 Lincoln Road, Henderson →</strong></a>
              <a href="https://www.facebook.com/p/White-Cross-Dental-Henderson-100064025121894/" target="_blank" rel="noopener noreferrer" className="contact-facebook" aria-label="White Cross Dental Henderson on Facebook"><span>Social</span><FacebookIcon className="contact-facebook-icon" /></a>
            </div>

            <iframe
              className="map contact-map"
              title="White Cross Dental Henderson map"
              loading="lazy"
              referrerPolicy="no-referrer-when-downgrade"
              src="https://maps.google.com/maps?q=131%20Lincoln%20Road%2C%20Henderson%2C%20Auckland%2C%200610&t=m&z=15&output=embed&iwloc=near"
            />
          </div>

          <div>
            <div className="form-heading">
              <span className="eyebrow">Send an enquiry</span>
              <h2>How can we help?</h2>
              <p>For appointments, the fastest option is our 24/7 online booking service.</p>
              <a className="button" href="https://apac.dentalhub.online/soe/new/%20?pid=NZWCH01" target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
              <MinorBookingNotice />
            </div>
            <ContactForm />
          </div>
        </div>
      </section>
    </>
  );
}
