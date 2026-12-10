import Link from 'next/link';
import Image from 'next/image';
import FacebookIcon from '@/components/FacebookIcon';
import HoursList from '@/components/HoursList';
import { SERVICES, PHONE_HREF, PHONE_LABEL, EMAIL, FACEBOOK_URL, DIRECTIONS_URL, BOOKING_URL } from '@/lib/site';

export default function SiteFooter() {
  return (
    <footer className="footer">
      <div className="container footer-grid">
        <div className="footer-brand">
          <Image src="/images/logo.png" alt="White Cross Dental Henderson" width={2048} height={441} className="footer-logo" />
          <p className="footer-copy">Seven-day family, emergency and ACC dental care on Lincoln Road, Henderson, for patients across West Auckland.</p>
          <a className="button button-white" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Appointment</a>
        </div>

        <div>
          <h3>Dental services</h3>
          {SERVICES.slice(0, 8).map((s) => (
            <Link key={s.slug} href={s.href}>{s.title}</Link>
          ))}
        </div>

        <div>
          <h3>Practice</h3>
          <Link href="/about-us">About Us</Link>
          <Link href="/our-clinic">Our Clinic</Link>
          <Link href="/emergency-dentist">Emergency Dentist</Link>
          <Link href="/weekend-dentist">Weekend Dentist</Link>
          <Link href="/dentist-west-auckland">Dentist West Auckland</Link>
          <Link href="/winz-dental-quotes">WINZ Quotes</Link>
          <Link href="/acc-dental-injuries">ACC Injuries</Link>
          <Link href="/contact-us">Contact Us</Link>
          <a href="https://www.nzda.org.nz/" target="_blank" rel="noopener noreferrer">NZDA</a>
          <a href="https://www.dcnz.org.nz/" target="_blank" rel="noopener noreferrer">NZ Dental Council</a>
        </div>

        <div>
          <h3>Visit us</h3>
          <address>131 Lincoln Road<br />Henderson, Auckland 0610</address>
          <a href={DIRECTIONS_URL} target="_blank" rel="noopener noreferrer">Get directions →</a>
          <a href={PHONE_HREF}>{PHONE_LABEL}</a>
          <a href={`mailto:${EMAIL}`}>{EMAIL}</a>
          <a href={FACEBOOK_URL} target="_blank" rel="noopener noreferrer" className="facebook-link" aria-label="White Cross Dental Henderson on Facebook">
            <FacebookIcon className="footer-facebook-icon" />
          </a>
        </div>

        <div>
          <h3>Opening hours</h3>
          <HoursList compact />
        </div>
      </div>

      <div className="container footer-bottom">
        © {new Date().getFullYear()} White Cross Dental Henderson. All Rights Reserved.
      </div>
      <a
        href="https://webfitt.co.nz"
        target="_blank"
        rel="noopener noreferrer"
        className="webfit-credit"
        aria-label="Website by Webfit Solutions Limited"
      >
        Webfit Solutions Limited
      </a>
    </footer>
  );
}
