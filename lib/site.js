// Single source for clinic details used across the site.
export const BOOKING_URL = 'https://apac.dentalhub.online/soe/new/%20?pid=NZWCH01';
export const PHONE_HREF = 'tel:+6498372915';
export const PHONE_LABEL = '(09) 837-2915';
export const EMAIL = 'reception@dentisthenderson.co.nz';
export const ADDRESS = '131 Lincoln Road, Henderson, Auckland 0610';
export const FACEBOOK_URL = 'https://www.facebook.com/p/White-Cross-Dental-Henderson-100064025121894/';
export const MAP_EMBED = 'https://maps.google.com/maps?q=131%20Lincoln%20Road%2C%20Henderson%2C%20Auckland%2C%200610&t=m&z=15&output=embed&iwloc=near';
export const DIRECTIONS_URL = 'https://www.google.com/maps/dir/?api=1&destination=131+Lincoln+Road+Henderson+Auckland+0610';

// TODO(client): confirm hours (Healthpoint listing differs).
export const HOURS = [
  ['Monday to Thursday', '8 am – 7 pm'],
  ['Friday', '8 am – 6:30 pm'],
  ['Saturday', '8 am – 5 pm'],
  ['Sunday', '8 am – 4 pm'],
  ['Public holidays', 'Open, times may vary']
];

// Temporary holiday closures. Each shows on the site until the day after `until` (NZ time), then hides itself.
export const HOLIDAY_CLOSURES = [
  { date: '2026-12-25', label: 'Christmas Day', display: 'Friday 25 December', until: '2026-12-26T00:00:00+13:00' }
];

// Anchors match ids on /dental-services.
export const SERVICES = [
  { slug: 'consultation-examination', href: '/dental-check-ups', icon: 'search', title: 'Check-ups & Examinations', text: 'Full check-ups, x-rays and cleans, with a written treatment estimate when you need one.', image: '/images/consultation-user.png' },
  { slug: 'emergencies-acc', href: '/acc-dental-injuries', icon: 'bolt', title: 'Emergencies & ACC', text: 'ACC registered clinic for accident-related dental injuries, open seven days.', image: '/images/acc-user.png' },
  { slug: 'endodontic-root-therapy', href: '/root-canal-treatment', icon: 'root', title: 'Root Canal Treatment', text: 'Treatment to save an infected or damaged tooth and avoid extraction.', image: '/images/root-canal-user.png' },
  { slug: 'restorative', href: '/fillings-and-crowns', icon: 'tooth', title: 'Fillings & Crowns', text: 'White and silver fillings, and ceramic, porcelain and gold crowns.', image: '/images/restorative-user.png' },
  { slug: 'surgical', href: '/tooth-extraction', icon: 'forceps', title: 'Extractions & Oral Surgery', text: 'From loose teeth to impacted wisdom teeth, with sedation available.', image: '/images/surgical-user.png' },
  { slug: 'dentures', href: '/dentures', icon: 'smile', title: 'Dentures', text: 'Natural-looking removable dentures to restore your smile and bite.', image: '/images/dentures-user.png' },
  { slug: 'cosmetic', href: '/cosmetic-dentistry', icon: 'sparkle', title: 'Cosmetic Dentistry', text: 'Whitening, veneers and crowns, planned around you at a consultation.', image: '/images/cosmetic-user.png' },
  { slug: 'special-services-interests', href: '/iv-sedation', icon: 'calm', title: 'IV Sedation & Referrals', text: 'IV sedation for nervous patients, implant planning and specialist referrals.', image: '/images/special-user.png' }
];

// Prices as already published on the clinic's Dental Services and ACC pages.
export const PRICES = [
  ['Check-up', 'including 2 x-rays', '$80'],
  ['Check-up & basic clean', 'including 2 x-rays', 'from $150'],
  ['Clean', 'depending on staining and tartar', '$120–$200'],
  ['ACC dental injury', 'adults over 18, surcharge (GST incl.)', '$75'],
  ['ACC dental injury', '18 and under', 'Free']
];

// TODO(client): fill from Inder's team list. Section stays hidden in production while empty.
// Shape: { name, role, qualifications, bio, photo: '/images/team/name.jpg' }
export const TEAM = [];

// TODO(client): genuine clinic photos. Shape: { src, alt, caption }
export const CLINIC_PHOTOS = [];

// Placeholders render on preview/local builds only, never on the live site.
export const SHOW_PLACEHOLDERS = process.env.VERCEL_ENV !== 'production';
