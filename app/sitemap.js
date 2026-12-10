import { SERVICE_PAGES } from '@/lib/service-pages';

export default function sitemap() {
  const base = 'https://www.dentisthenderson.co.nz';
  return [
    { url: base, changeFrequency: 'weekly', priority: 1 },
    { url: `${base}/about-us`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/dental-services`, changeFrequency: 'monthly', priority: 0.9 },
    { url: `${base}/our-clinic`, changeFrequency: 'monthly', priority: 0.7 },
    { url: `${base}/contact-us`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/acc-dental-injuries`, changeFrequency: 'monthly', priority: 0.8 },
    { url: `${base}/emergency-dentist`, changeFrequency: 'monthly', priority: 0.9 },
    ...SERVICE_PAGES.map((p) => ({ url: `${base}/${p.slug}`, changeFrequency: 'monthly', priority: 0.8 })),
  ];
}
