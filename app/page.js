import { pageMeta } from '@/lib/seo';
import Image from 'next/image';
import Link from 'next/link';
import BookingBar from '@/components/BookingBar';
import MinorBookingNotice from '@/components/MinorBookingNotice';
import HoursList from '@/components/HoursList';
import TeamGrid from '@/components/TeamGrid';
import ClinicGallery from '@/components/ClinicGallery';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL, EMAIL, MAP_EMBED, DIRECTIONS_URL, SERVICES, TEAM, CLINIC_PHOTOS, SHOW_PLACEHOLDERS } from '@/lib/site';

export const metadata = {
  alternates: pageMeta({ path: '/' }).alternates
};

const trust = [
  ['Open 7 days', 'Weekday evenings and weekend appointments'],
  ['ACC registered', 'On-site treatment for accident-related dental injuries'],
  ['Emergency care', 'Call or book online for the next available appointment'],
  ['WINZ quotes', 'We work with Work and Income for eligible patients'],
];

export default function Home() {
  const showTeam = TEAM.length > 0 || SHOW_PLACEHOLDERS;
  const showClinic = CLINIC_PHOTOS.length > 0 || SHOW_PLACEHOLDERS;

  return (
    <>
      <section className="hero">
        <div className="container hero-grid">
          <div className="hero-copy">
            <span className="eyebrow">Dentist in Henderson, West Auckland</span>
            <h1>Professional dental care for you and your family</h1>
            <p>Your local dental practice on Lincoln Road, providing friendly, personalised care for patients across West Auckland, seven days a week.</p>
            <div className="hero-actions">
              <a className="button button-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Appointment</a>
              <a className="button button-outline button-lg" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
            </div>
            <Link href="/emergency-dentist" className="hero-emergency">
              <span className="pulse" aria-hidden="true" />
              <span><strong>Dental emergency?</strong> Toothache, broken or knocked-out tooth. See how we can help →</span>
            </Link>
            <MinorBookingNotice />
          </div>
          <div className="hero-media">
            <div className="hero-image-wrap">
              <Image src="/images/hero-user.png" alt="Dental treatment at White Cross Dental Henderson" fill priority sizes="(max-width: 980px) 100vw, 45vw" className="cover" />
            </div>
            <div className="hero-card">
              <span className="eyebrow">Opening hours</span>
              <HoursList compact />
            </div>
          </div>
        </div>
      </section>

      <section className="trust-strip" aria-label="Why patients choose us">
        <div className="container trust-grid">
          {trust.map(([t, d]) => (
            <div className="trust-item" key={t}>
              <span className="trust-icon" aria-hidden="true">✓</span>
              <div><strong>{t}</strong><span>{d}</span></div>
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading split">
            <div>
              <span className="eyebrow">Our services</span>
              <h2>Complete dental care under one roof</h2>
            </div>
            <p>From routine check-ups to emergencies, root canals and dentures, our team explains your options clearly before any treatment starts.</p>
          </div>
          <div className="services-grid">
            {SERVICES.map((s) => (
              <Link href={`/dental-services#${s.slug}`} className="service-tile" key={s.slug}>
                <div className="service-tile-image">
                  <Image src={s.image} alt="" fill sizes="(max-width:680px) 100vw, (max-width:980px) 50vw, 25vw" className="cover" />
                </div>
                <div className="service-tile-body">
                  <h3>{s.title}</h3>
                  <p>{s.text}</p>
                  <span className="arrow-link">Learn more →</span>
                </div>
              </Link>
            ))}
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container feature-pair">
          <article className="feature-card feature-emergency">
            <span className="eyebrow">Emergency dentist</span>
            <h2>In pain? Call us first.</h2>
            <p>Toothache, a broken or knocked-out tooth, a lost filling or swelling. Call and we will find the next available appointment.</p>
            <div className="inline-actions">
              <a className="button" href={PHONE_HREF}>Call {PHONE_LABEL}</a>
              <Link className="text-link" href="/emergency-dentist">Emergency information →</Link>
            </div>
          </article>
          <article className="feature-card">
            <span className="eyebrow">ACC dental injuries</span>
            <h2>Hurt your teeth in an accident?</h2>
            <p>We are an ACC registered clinic, next to Westcare Whitecross Accident and Medical. Patients 18 and under are free; a $75 surcharge applies for adults.</p>
            <div className="inline-actions">
              <a className="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book ACC visit</a>
              <Link className="text-link" href="/acc-dental-injuries">How ACC works →</Link>
            </div>
          </article>
        </div>
      </section>

      {showTeam && (
        <section className="section">
          <div className="container">
            <div className="section-heading split">
              <div>
                <span className="eyebrow">Meet the team</span>
                <h2>Friendly, experienced dental professionals</h2>
              </div>
              <Link href="/about-us" className="text-link">About our practice →</Link>
            </div>
            <TeamGrid limit={4} />
          </div>
        </section>
      )}

      {showClinic && (
        <section className="section soft">
          <div className="container">
            <div className="section-heading split">
              <div>
                <span className="eyebrow">Our clinic</span>
                <h2>Recently upgraded treatment rooms</h2>
              </div>
              <Link href="/our-clinic" className="text-link">Tour the clinic →</Link>
            </div>
            <ClinicGallery limit={3} />
          </div>
        </section>
      )}

      <section className="section">
        <div className="container visit-grid">
          <div className="visit-card">
            <span className="eyebrow">Visit us</span>
            <h2>131 Lincoln Road, Henderson</h2>
            <p>Right behind McDonald&apos;s, with easy access from Te Atatu, New Lynn, Glen Eden, Massey and across West Auckland.</p>
            <HoursList />
            <div className="contact-links">
              <a href={PHONE_HREF}>{PHONE_LABEL}</a>
              <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
              <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">Get directions →</a>
            </div>
          </div>
          <iframe
            className="map"
            title="White Cross Dental Henderson map"
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            src={MAP_EMBED}
          />
        </div>
      </section>

      <section className="section compact-top">
        <div className="container">
          <div className="finance-strip">
            <div>
              <span className="eyebrow">Payment options</span>
              <h3>Finance may be available</h3>
              <p>Call our reception team to discuss current payment and finance options.</p>
            </div>
            <a href={PHONE_HREF} className="button button-outline">Ask reception</a>
          </div>
        </div>
      </section>

      <BookingBar title="Book your appointment online, any time." />
    </>
  );
}
