import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import PageHero from '@/components/PageHero';
import BookingBar from '@/components/BookingBar';
import TeamGrid from '@/components/TeamGrid';
import GoogleReviews from '@/components/GoogleReviews';
import { TEAM, SHOW_PLACEHOLDERS } from '@/lib/site';

export const metadata = pageMeta({
  title: 'About Our Henderson Clinic',
  description: 'White Cross Dental Henderson is a seven-day general, emergency and ACC dental clinic at 131 Lincoln Road, Henderson, West Auckland.',
  path: '/about-us'
});

export default function AboutPage() {
  return (
    <>
      <PageHero title="About White Cross Dental Henderson" eyebrow="White Cross Dental Henderson" intro="A seven-day general, emergency and ACC dental clinic on Lincoln Road, Henderson." />
      <section className="section">
        <div className="container about-grid">
          <div>
            <span className="eyebrow">Know about why we are here</span>
            <h2>Seven-day dental care in Henderson</h2>
            <p>White Cross Dental is a seven day Accident &amp; Emergency clinic based on Lincoln Road in Henderson. We also provide a full range of general dental services including hygiene, cosmetic, surgical and endodontic treatments at very affordable prices.</p>
            <p>Please contact us on <strong>(09) 837-2915</strong> or send an email to <a href="mailto:reception@dentisthenderson.co.nz">reception@dentisthenderson.co.nz</a> for more info.</p>
            <div className="inline-actions">
              <a className="button" href="https://apac.dentalhub.online/soe/new/%20?pid=NZWCH01" target="_blank" rel="noopener noreferrer">Book Online 24/7</a>
              <a className="text-link" href="tel:+6498372915">Call reception</a>
            </div>
          </div>
          <div className="about-image">
            <Image src="/images/about-user.png" alt="Dental team with a patient at White Cross Dental Henderson" fill sizes="(max-width:900px) 100vw, 48vw" className="cover" />
          </div>
        </div>
      </section>
      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <span className="eyebrow">Our approach</span>
            <h2>How we care for patients</h2>
          </div>
          <div className="features-grid">
            <article className="feature-tile"><h3>Clear options</h3><p>We explain your treatment choices and give a cost estimate you can take away before treatment starts.</p></article>
            <article className="feature-tile"><h3>Gentle treatment</h3><p>We use techniques that minimise discomfort, with IV sedation available for nervous patients.</p></article>
            <article className="feature-tile"><h3>Here seven days</h3><p>Weekday evening and weekend appointments, plus urgent care for dental emergencies.</p></article>
            <article className="feature-tile"><h3>ACC and WINZ</h3><p>ACC registered for dental injuries, and we provide Work and Income quotes for eligible patients.</p></article>
          </div>
        </div>
      </section>

      {(TEAM.length > 0 || SHOW_PLACEHOLDERS) && (
        <section className="section" id="team">
          <div className="container">
            <div className="section-heading">
              <span className="eyebrow">Our team</span>
              <h2>Meet the people who look after you</h2>
            </div>
            <TeamGrid />
          </div>
        </section>
      )}

      <GoogleReviews limit={3} />

      <BookingBar />
    </>
  );
}
