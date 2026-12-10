import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';
import { pageMeta, SITE_URL } from '@/lib/seo';
import PageHero from '@/components/PageHero';
import BookingBar from '@/components/BookingBar';
import HoursList from '@/components/HoursList';
import Icon from '@/components/Icon';
import { SERVICE_PAGES, getServicePage, EXTRA_LINKS } from '@/lib/service-pages';
import { BOOKING_URL, PHONE_HREF, PHONE_LABEL } from '@/lib/site';

export const dynamicParams = false;

export function generateStaticParams() {
  return SERVICE_PAGES.map((s) => ({ slug: s.slug }));
}

export async function generateMetadata({ params }) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) return {};
  return pageMeta({ title: s.title, description: s.description, path: `/${s.slug}` });
}

function relatedLink(slug) {
  if (EXTRA_LINKS[slug]) return EXTRA_LINKS[slug];
  const r = getServicePage(slug);
  return r ? [`/${r.slug}`, r.h1.replace(/ in Henderson.*$/i, '').replace(/^./, (c) => c.toUpperCase())] : null;
}

export default async function ServicePage({ params }) {
  const { slug } = await params;
  const s = getServicePage(slug);
  if (!s) notFound();

  const faqSchema = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: s.faqs.map(([q, a]) => ({ '@type': 'Question', name: q, acceptedAnswer: { '@type': 'Answer', text: a } }))
  };
  const crumbs = {
    '@context': 'https://schema.org',
    '@type': 'BreadcrumbList',
    itemListElement: [
      { '@type': 'ListItem', position: 1, name: 'Home', item: `${SITE_URL}/` },
      { '@type': 'ListItem', position: 2, name: 'Dental Services', item: `${SITE_URL}/dental-services` },
      { '@type': 'ListItem', position: 3, name: s.title, item: `${SITE_URL}/${s.slug}` }
    ]
  };

  return (
    <>
      <PageHero title={s.h1} eyebrow="White Cross Dental Henderson · Open 7 days" intro={s.intro}>
        <a className="button button-lg" href={BOOKING_URL} target="_blank" rel="noopener noreferrer">Book appointment <Icon name="arrow" size={18} /></a>
        <a className="button button-ghost button-lg" href={PHONE_HREF}><Icon name="phone" size={18} /> {PHONE_LABEL}</a>
      </PageHero>

      <section className="section">
        <div className="container about-grid">
          <div className="service-copy">
            {s.sections.map(([h, p]) => (
              <div key={h}>
                <h2 className="h3-like">{h}</h2>
                <p>{p}</p>
              </div>
            ))}
            {s.prices && (
              <div className="price-card compact">
                {s.prices.map(([n, p]) => (
                  <div className="price-row" key={n}><div><strong>{n}</strong></div><b>{p}</b></div>
                ))}
                {s.priceNote && <p className="price-note">{s.priceNote}</p>}
              </div>
            )}
          </div>
          <div>
            <div className="about-image">
              <Image src={s.image} alt={`${s.h1} at White Cross Dental Henderson`} fill sizes="(max-width:980px) 100vw, 46vw" className="cover" />
            </div>
            <div className="side-card">
              <h3>Opening hours</h3>
              <HoursList compact />
              <p className="muted">131 Lincoln Road, Henderson, Auckland 0610</p>
            </div>
          </div>
        </div>
      </section>

      <section className="section soft">
        <div className="container">
          <div className="section-heading">
            <h2>Frequently asked questions</h2>
          </div>
          <div className="faq-list">
            {s.faqs.map(([q, a]) => (
              <details className="faq" key={q}>
                <summary>{q}</summary>
                <p>{a}</p>
              </details>
            ))}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="section-heading"><h2>Related services</h2></div>
          <div className="chip-nav">
            {s.related.map(relatedLink).filter(Boolean).map(([href, label]) => (
              <Link key={href} href={href}>{label}</Link>
            ))}
            <Link href="/dental-services">All dental services</Link>
          </div>
        </div>
      </section>

      <BookingBar title={`Book your appointment at White Cross Dental Henderson.`} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }} />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(crumbs) }} />
    </>
  );
}
