'use client';

import Link from 'next/link';
import Image from 'next/image';
import { usePathname } from 'next/navigation';
import { useEffect, useState } from 'react';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL } from '@/lib/site';

const links = [
  ['/', 'Home'],
  ['/about-us', 'About Us'],
  ['/dental-services', 'Dental Services'],
  ['/our-clinic', 'Our Clinic'],
  ['/acc-dental-injuries', 'ACC Injuries'],
  ['/emergency-dentist', 'Emergency'],
  ['/contact-us', 'Contact Us'],
];

export default function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const fn = () => setScrolled(window.scrollY > 8);
    fn();
    window.addEventListener('scroll', fn, { passive: true });
    return () => window.removeEventListener('scroll', fn);
  }, []);

  useEffect(() => setOpen(false), [pathname]);

  return (
    <>
      <div className="topbar">
        <div className="container topbar-inner">
          <span className="topbar-note"><span className="dot" aria-hidden="true" />Open 7 days · ACC registered</span>
          <div className="topbar-links">
            <Link href="/emergency-dentist" className="topbar-emergency">Dental emergency?</Link>
            <a href={PHONE_HREF}>Call {PHONE_LABEL}</a>
            <span>131 Lincoln Rd, Henderson</span>
          </div>
        </div>
      </div>

      <header className={`header${scrolled ? ' scrolled' : ''}`}>
        <div className="container nav-shell">
          <Link href="/" className="brand" aria-label="White Cross Dental Henderson home">
            <Image src="/images/logo.png" alt="White Cross Dental Henderson" width={2048} height={441} priority className="brand-logo" />
          </Link>

          <nav id="primary-navigation" className={`nav ${open ? 'open' : ''}`} aria-label="Main">
            {links.map(([href, label]) => (
              <Link
                key={href}
                href={href}
                className={`${pathname === href ? 'active' : ''}${href === '/emergency-dentist' ? ' nav-emergency' : ''}`}
                aria-current={pathname === href ? 'page' : undefined}
              >
                {label}
              </Link>
            ))}
            <a className="button nav-book-mobile" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Appointment</a>
          </nav>

          <div className="nav-actions">
            <a className="nav-phone" href={PHONE_HREF}>
              <span>Call us</span>
              <strong>{PHONE_LABEL}</strong>
            </a>
            <a className="button" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book Appointment</a>
          </div>

          <button
            className={`menu-toggle ${open ? 'open' : ''}`}
            onClick={() => setOpen(!open)}
            aria-label={open ? 'Close navigation' : 'Open navigation'}
            aria-expanded={open}
            aria-controls="primary-navigation"
          >
            <span />
            <span />
            <span />
          </button>
        </div>
      </header>
    </>
  );
}
