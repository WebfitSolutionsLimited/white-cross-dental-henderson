// Simple line icons (24px grid, stroke = currentColor).
const paths = {
  search: <><circle cx="11" cy="11" r="6.5" /><path d="m20 20-4.2-4.2" /></>,
  bolt: <path d="M13 2 4.5 13.5H11L10 22l8.5-11.5H12L13 2Z" />,
  root: <><path d="M7 3c-2 0-3.5 1.6-3.5 4 0 2.6 1.4 4 2 6.5L7 21c.3 1 1.7 1 2-.1l1.2-5c.4-1.6 3.2-1.6 3.6 0l1.2 5c.3 1.1 1.7 1.1 2 .1l1.5-7.5c.6-2.5 2-3.9 2-6.5 0-2.4-1.5-4-3.5-4-1.8 0-3 1-5 1S8.8 3 7 3Z" /><path d="M12 8v7" /></>,
  tooth: <path d="M7 3c-2 0-3.5 1.6-3.5 4 0 2.6 1.4 4 2 6.5L7 21c.3 1 1.7 1 2-.1l1.2-5c.4-1.6 3.2-1.6 3.6 0l1.2 5c.3 1.1 1.7 1.1 2 .1l1.5-7.5c.6-2.5 2-3.9 2-6.5 0-2.4-1.5-4-3.5-4-1.8 0-3 1-5 1S8.8 3 7 3Z" />,
  forceps: <><path d="M5 3l7 9 7-9" /><path d="M12 12v9" /><path d="M9 21h6" /></>,
  smile: <><circle cx="12" cy="12" r="9" /><path d="M8 14c1 1.5 2.4 2.2 4 2.2s3-.7 4-2.2" /><path d="M9 9.5h.01M15 9.5h.01" /></>,
  sparkle: <><path d="M12 3v4M12 17v4M3 12h4M17 12h4" /><path d="M12 8.5 13.2 11l2.3 1-2.3 1-1.2 2.5-1.2-2.5-2.3-1 2.3-1L12 8.5Z" /></>,
  calm: <><path d="M4 15c2-2 4-2 6 0s4 2 6 0 3-1.5 4-1" /><path d="M4 10c2-2 4-2 6 0s4 2 6 0 3-1.5 4-1" /></>,
  phone: <path d="M6.6 3h2.6l1.4 4.2-2 1.4a12 12 0 0 0 6 6l1.4-2L20.2 14v2.6c0 1.4-1.2 2.5-2.6 2.4C10 18.4 5.6 14 5 6.4 4.9 5 6 3.8 7.4 3.8" />,
  calendar: <><rect x="3.5" y="5" width="17" height="15" rx="2.5" /><path d="M3.5 10h17M8 3v4M16 3v4" /></>,
  shield: <><path d="M12 3 4.5 6v5.5c0 4.6 3.1 8.2 7.5 9.5 4.4-1.3 7.5-4.9 7.5-9.5V6L12 3Z" /><path d="m9 12 2 2 4-4" /></>,
  clock: <><circle cx="12" cy="12" r="9" /><path d="M12 7v5l3 2" /></>,
  pin: <><path d="M12 21s-7-6.2-7-11.5a7 7 0 0 1 14 0C19 14.8 12 21 12 21Z" /><circle cx="12" cy="9.5" r="2.5" /></>,
  check: <path d="m5 12.5 4.5 4.5L19 7.5" />,
  arrow: <path d="M5 12h14M13 6l6 6-6 6" />,
  heart: <path d="M12 20s-7.5-4.6-7.5-10A4.5 4.5 0 0 1 12 7a4.5 4.5 0 0 1 7.5 3c0 5.4-7.5 10-7.5 10Z" />,
  card: <><rect x="3" y="5.5" width="18" height="13" rx="2.5" /><path d="M3 10h18M7 15h3" /></>,
  user: <><circle cx="12" cy="8" r="4" /><path d="M4.5 20c1.2-3.6 4-5.5 7.5-5.5s6.3 1.9 7.5 5.5" /></>
};

export default function Icon({ name, size = 24, className = '' }) {
  return (
    <svg className={`icon ${className}`} width={size} height={size} viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true" focusable="false">
      {paths[name]}
    </svg>
  );
}
