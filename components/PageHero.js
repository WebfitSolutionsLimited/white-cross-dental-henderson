export default function PageHero({ title, eyebrow, intro, children }) {
  return (
    <section className="page-hero">
      <div className="container page-hero-inner">
        {eyebrow && <div className="eyebrow">{eyebrow}</div>}
        <h1>{title}</h1>
        {intro && <p className="page-hero-intro">{intro}</p>}
        {children && <div className="page-hero-actions">{children}</div>}
      </div>
    </section>
  );
}
