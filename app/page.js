import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import BookingBar from '@/components/BookingBar';
import HoursList from '@/components/HoursList';
import TeamGrid from '@/components/TeamGrid';
import ClinicGallery from '@/components/ClinicGallery';
import Icon from '@/components/Icon';
import GoogleReviews from '@/components/GoogleReviews';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL, EMAIL, MAP_EMBED, DIRECTIONS_URL, SERVICES, PRICES, TEAM, CLINIC_PHOTOS, SHOW_PLACEHOLDERS } from '@/lib/site';

export const metadata = {
  alternates: pageMeta({ path: '/' }).alternates
};

const tasks = [
  { icon: 'calendar', title: 'Book a check-up', text: 'Check-up with 2 x-rays, $80', href: BOOKING_URL, ext: true },
  { icon: 'bolt', title: 'Dental emergency', text: 'Pain, swelling or a broken tooth', href: '/emergency-dentist', tone: 'alert' },
  { icon: 'shield', title: 'ACC injury', text: 'Under 18s free, adults $75', href: '/acc-dental-injuries' },
  { icon: 'pin', title: 'Find us', text: '131 Lincoln Road, Henderson', href: DIRECTIONS_URL, ext: true },
];

const reasons = [
  ['clock', 'Open seven days', 'Weekday evenings until 7 pm (6:30 pm Friday), plus Saturday and Sunday appointments.'],
  ['heart', 'Gentle by design', 'Techniques that minimise discomfort, and IV sedation for nervous patients.'],
  ['card', 'No surprises on cost', 'A clear treatment plan and written estimate before we start.'],
  ['shield', 'ACC and WINZ', 'ACC registered for dental injuries, and Work and Income quotes available.'],
];

const steps = [
  ['Book online or call', 'Choose a time online, any time of day, or call our reception team.'],
  ['Check-up and clear plan', 'Your dentist examines, takes x-rays if needed and explains every option.'],
  ['Treatment that fits', 'You decide what happens next, with costs agreed before treatment starts.'],
];

export default function Home() {
  const showTeam = TEAM.length > 0 || SHOW_PLACEHOLDERS;
  const showClinic = CLINIC_PHOTOS.length > 0 || SHOW_PLACEHOLDERS;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="pill"><span className="dot" aria-hidden="true" />Open 7 days on Lincoln Road, Henderson</span>
            <h1>Your Henderson dentist, <em>for the whole family</em></h1>
            <p className="hero-lead">Friendly, personalised dentistry for West Auckland, from routine check-ups to dental emergencies and ACC injuries.</p>
            <div className="hero-actions">
              <a className="button button-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book appointment <Icon name="arrow" size={18} /></a>
              <a className="button button-ghost button-lg" href={PHONE_HREF}><Icon name="phone" size={18} /> {PHONE_LABEL}</a>
            </div>
            <ul className="hero-facts">
              <li><Icon name="check" size={18} />Book online 24/7</li>
              <li><Icon name="check" size={18} />ACC registered</li>
              <li><Icon name="check" size={18} />WINZ quotes</li>
            </ul>
          </div>
          <div className="hero-media">
            <div className="hero-photo">
              <Image src="/images/hero-user.png" alt="Dentist treating a patient at White Cross Dental Henderson" fill priority sizes="(max-width: 980px) 90vw, 42vw" className="cover" />
            </div>
            <Link href="/emergency-dentist" className="float-card float-emergency">
              <span className="float-icon"><Icon name="bolt" size={20} /></span>
              <span><strong>In pain?</strong><small>Emergency appointments</small></span>
            </Link>
          </div>
        </div>
      </section>

      <section className="tasks" aria-label="Quick links">
        <div className="container tasks-grid">
          {tasks.map((t) => {
            const inner = (
              <>
                <span className="task-icon"><Icon name={t.icon} /></span>
                <span className="task-text"><strong>{t.title}</strong><small>{t.text}</small></span>
                <Icon name="arrow" size={18} className="task-arrow" />
              </>
            );
            const cls = `task-card${t.tone ? ` task-${t.tone}` : ''}`;
            return t.ext
              ? <a key={t.title} className={cls} href={t.href} target="_blank" rel="noopener noreferrer">{inner}</a>
              : <Link key={t.title} className={cls} href={t.href}>{inner}</Link>;
          })}
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container">
          <div className="section-heading split">
            <div>
              <h2>Everything your smile needs, under one roof</h2>
            </div>
            <Link href="/dental-services" className="text-link">All dental services <Icon name="arrow" size={16} /></Link>
          </div>
          <div className="svc-grid">
            {SERVICES.map((s) => (
              <Link href={s.href} className="svc-card" key={s.slug}>
                <div className="svc-image">
                  <Image src={s.image} alt={`${s.title} at White Cross Dental Henderson`} fill sizes="(max-width:680px) 100vw, (max-width:1180px) 50vw, 25vw" className="cover" />
                </div>
                <div className="svc-body">
                  <span className="svc-icon"><Icon name={s.icon} size={24} /></span>
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="svc-more">Learn more <Icon name="arrow" size={16} /></span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section warm" data-reveal>
        <div className="container why-grid">
          <div className="why-media">
            <div className="why-image">
              <Image src="/images/about-user.png" alt="Dental team caring for a patient at White Cross Dental Henderson" fill sizes="(max-width:980px) 100vw, 46vw" className="cover" />
            </div>
          </div>
          <div>
            <h2>A local practice that takes its time with you</h2>
            <p className="muted">We know a dental visit can feel daunting. Our team listens first, explains clearly and makes sure you are comfortable before anything starts.</p>
            <ul className="why-list">
              {reasons.map(([icon, t, d]) => (
                <li key={t}>
                  <span className="why-icon"><Icon name={icon} size={22} /></span>
                  <div><strong>{t}</strong><span>{d}</span></div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container price-wrap">
          <div className="price-intro">
            <h2>Clear prices, before you book</h2>
            <p className="muted">Our most common appointments, so you know where you stand. Your dentist will give you a written estimate for any further treatment.</p>
            <a className="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book a check-up</a>
          </div>
          <div className="price-card">
            {PRICES.map(([name, note, price]) => (
              <div className="price-row" key={name + note}>
                <div><strong>{name}</strong><span>{note}</span></div>
                <b>{price}</b>
              </div>
            ))}
            <p className="price-note">Prices may vary with individual needs. Finance options may be available; ask our reception team.</p>
          </div>
        </div>
      </section>

      {showTeam && (
        <section className="section warm" data-reveal>
          <div className="container">
            <div className="section-heading split">
              <div>
                <h2>The people who look after you</h2>
              </div>
              <Link href="/about-us" className="text-link">About our practice <Icon name="arrow" size={16} /></Link>
            </div>
            <TeamGrid limit={4} />
          </div>
        </section>
      )}

      <GoogleReviews />

      <section className="section" data-reveal>
        <div className="container">
          <div className="section-heading centered">
            <h2>Simple from start to smile</h2>
          </div>
          <ol className="journey">
            {steps.map(([t, d], i) => (
              <li key={t}>
                <span className="journey-num">{String(i + 1).padStart(2, '0')}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {showClinic && (
        <section className="section warm" data-reveal>
          <div className="container">
            <div className="section-heading split">
              <div>
                <h2>Recently upgraded treatment rooms</h2>
              </div>
              <Link href="/our-clinic" className="text-link">Tour the clinic <Icon name="arrow" size={16} /></Link>
            </div>
            <ClinicGallery limit={3} />
          </div>
        </section>
      )}

      <section className="section compact-top" data-reveal>
        <div className="container">
          <div className="emergency-band">
            <div>
              <h2>Toothache or broken tooth? Call us first.</h2>
              <p>Call us and we will find you the next available appointment. ACC registered for accident-related injuries.</p>
            </div>
            <div className="emergency-actions">
              <a className="button button-white button-lg" href={PHONE_HREF}><Icon name="phone" size={18} /> {PHONE_LABEL}</a>
              <Link className="link-light" href="/emergency-dentist">Emergency information <Icon name="arrow" size={16} /></Link>
            </div>
          </div>
        </div>
      </section>

      <section className="section" data-reveal>
        <div className="container visit-grid">
          <div className="visit-card">
            <h2>131 Lincoln Road, Henderson</h2>
            <p className="muted">Right behind McDonald&apos;s and next to Westcare Whitecross Accident &amp; Medical. Easy to reach from Te Atatu, New Lynn, Glen Eden, Massey and across West Auckland.</p>
            <HoursList />
            <div className="visit-links">
              <a href={PHONE_HREF}><Icon name="phone" size={18} />{PHONE_LABEL}</a>
              <a href={`mailto:${EMAIL}`}><Icon name="card" size={18} />{EMAIL}</a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer"><Icon name="pin" size={18} />Get directions</a>
            </div>
          </div>
          <iframe className="map" title="White Cross Dental Henderson map" loading="lazy" referrerPolicy="no-referrer-when-downgrade" src={MAP_EMBED} />
        </div>
      </section>

      <BookingBar title="Ready when you are. Book online any time." />
    </>
  );
}
