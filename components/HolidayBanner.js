'use client';

import { useEffect, useState } from 'react';
import { HOLIDAY_CLOSURES, BOOKING_URL } from '@/lib/site';

// Shows upcoming holiday closures; each hides itself automatically after the day passes.
export function useActiveClosures() {
  const [active, setActive] = useState([]);
  useEffect(() => {
    const now = Date.now();
    setActive(HOLIDAY_CLOSURES.filter((h) => now < new Date(h.until).getTime()));
  }, []);
  return active;
}

export default function HolidayBanner() {
  const active = useActiveClosures();
  if (!active.length) return null;
  return (
    <div className="holiday-banner" role="status">
      <div className="container holiday-inner">
        {active.map((h) => (
          <span key={h.date}><strong>Holiday hours:</strong> we&apos;re closed on {h.label}, {h.display}.</span>
        ))}
        <a href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Online booking stays open 24/7 →</a>
      </div>
    </div>
  );
}

export function HolidayRows() {
  const active = useActiveClosures();
  return active.map((h) => (
    <div key={h.date} className="hours-holiday"><span>{h.label} ({h.display.replace(/^\w+ /, '')})</span><strong>Closed</strong></div>
  ));
}
