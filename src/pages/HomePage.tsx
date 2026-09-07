import {
  ArrowRight,
  ArrowUpRight,
  BadgeCheck,
  Check,
  Clock3,
  Phone,
  ShieldCheck,
  Star,
} from 'lucide-react';
import { lazy, Suspense, useEffect, useRef } from 'react';
import { Link } from 'react-router-dom';
import { company, projects, serviceCategories } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { CategoryIcon, Reveal, SectionHeader, SpecHead, TextLink } from '../components/Primitives';

const EngineeringScene = lazy(() =>
  import('../components/EngineeringScene').then((module) => ({ default: module.EngineeringScene })),
);

const values = [
  {
    icon: ShieldCheck,
    title: 'Licensed & insured',
    body: 'Fully licensed in the UAE with comprehensive insurance. Your project is in safe hands.',
  },
  {
    icon: BadgeCheck,
    title: 'Certified engineers',
    body: 'Our team holds recognised certifications across HVAC, MEP and technical services.',
  },
  {
    icon: Clock3,
    title: 'On-time delivery',
    body: 'We respect your schedule. Projects are completed on time and within the agreed scope.',
  },
  {
    icon: Star,
    title: 'Dedicated support',
    body: 'A clear point of contact and a 24/7 emergency line for every client.',
  },
];

export function HomePage() {
  const featuredProject = projects[0];
  const heroRef = useRef<HTMLElement>(null);
  const heroDockRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const hero = heroRef.current;
    const dock = heroDockRef.current;
    if (!hero || !dock) return;

    document.body.classList.add('home-hero-in-view');
    const heroObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('home-hero-in-view', entry.isIntersecting),
      { threshold: 0.05 },
    );
    const dockObserver = new IntersectionObserver(
      ([entry]) => document.body.classList.toggle('hero-dock-in-view', entry.isIntersecting),
      { threshold: 0.08 },
    );

    heroObserver.observe(hero);
    dockObserver.observe(dock);
    return () => {
      heroObserver.disconnect();
      dockObserver.disconnect();
      document.body.classList.remove('home-hero-in-view');
      document.body.classList.remove('hero-dock-in-view');
    };
  }, []);

  return (
    <>
      <section className="home-hero" ref={heroRef}>
        <div className="hero-rules" aria-hidden="true" />
        <Suspense fallback={null}>
          <EngineeringScene />
        </Suspense>
        <div className="shell home-hero__inner">
          <div className="hero-index">
            <span><strong>ORJ</strong> — Technical manpower supply</span>
            <span>Dubai · United Arab Emirates</span>
          </div>

          <div className="home-hero__content">
            <h1>Skilled trades, <em>supplied to programme.</em></h1>
            <div className="hero-body">
              <p className="hero-lead">
                ORJ supplies and coordinates skilled technical manpower for construction companies
                and builders across the UAE — electrical, plumbing, HVAC, automation, security,
                fit-out and specialist installation, carried out by people who have done the work before.
              </p>
              <div className="hero-actions" ref={heroDockRef}>
                <Link className="button button--signal" to="/contact">
                  Request manpower <ArrowUpRight size={18} />
                </Link>
                <a className="button button--ghost-light" href={`tel:${company.primaryPhoneHref}`}>
                  <Phone size={18} />
                  <span className="hero-call-full">Call {company.primaryPhone}</span>
                  <span className="hero-call-short">Call ORJ</span>
                </a>
              </div>
            </div>
          </div>

          <dl className="hero-spec" aria-label="ORJ deployment specification">
            <div><dt>Trades supplied</dt><dd>08</dd></div>
            <div><dt>Response target</dt><dd>&lt; 1 hr</dd></div>
            <div><dt>Coverage</dt><dd>UAE</dd></div>
            <div><dt>Trade licence</dt><dd>{company.license}</dd></div>
          </dl>
        </div>
      </section>

      <section className="promise-band">
        <div className="shell promise-band__inner">
          <div><Clock3 size={19} /><strong>Qualified people, on site, to your programme.</strong><span>Direct contact · 24 hours</span></div>
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer">Message us now <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section services-overview grid-surface">
        <div className="shell">
          <SpecHead id="01 — Disciplines" meta="ORJ / Technical manpower" />
          <Reveal>
            <SectionHeader
              eyebrow="What we do"
              title="Eight disciplines. One workforce you can call on."
              body="Contractors and builders call ORJ for trades that are ready to work — supplied, supervised and accountable from first site visit to final testing."
            />
          </Reveal>
          <div className="service-card-grid">
            {serviceCategories.map((category, index) => (
              <Reveal key={category.id} delay={index * 0.035}>
                <Link className="service-card" to={`/services#${category.id}`}>
                  <div className="service-card__top">
                    <span className="service-card__icon" style={{ '--service-color': category.accent } as React.CSSProperties}>
                      <CategoryIcon category={category} />
                    </span>
                    <span className="service-card__number">0{index + 1}</span>
                  </div>
                  <h3>{category.name}</h3>
                  <p>{category.short}</p>
                  <div className="service-card__footer">
                    <span>{category.services.length} services</span>
                    <ArrowRight size={18} />
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
          <div className="section-end-link"><TextLink to="/services">See all 25 services</TextLink></div>
        </div>
      </section>

      <section className="section featured-project">
        <div className="shell">
          <SpecHead id="02 — Installation" meta="Crate to commissioned" />
          <div className="featured-project__header">
            <Reveal>
              <SectionHeader
                eyebrow="Engineering & installation"
                title="Specialist equipment, installed properly."
                body="Imported equipment often lands on site without an installation team. ORJ takes it from crate to commissioned: assembly, power, controls, testing and handover."
              />
            </Reveal>
            <Reveal delay={0.08}><TextLink to="/portfolio">Explore recent work</TextLink></Reveal>
          </div>
          <div className="featured-project__layout">
            <Reveal className="featured-project__main">
              <img src={featuredProject.photos[0].src} alt={featuredProject.photos[0].alt} loading="lazy" />
              <div className="image-index">01 / 05</div>
            </Reveal>
            <div className="featured-project__details">
              <Reveal>
                <span className="tag">Specialist equipment</span>
                <h3>{featuredProject.title}</h3>
                <p>{featuredProject.description}</p>
                <ul className="check-list">
                  {featuredProject.scope.map((item) => <li key={item}><Check size={17} />{item}</li>)}
                </ul>
              </Reveal>
              <div className="featured-project__thumbs">
                {featuredProject.photos.slice(1, 4).map((photo, index) => (
                  <Reveal key={photo.src} delay={index * 0.05}>
                    <img src={photo.src} alt={photo.alt} loading="lazy" />
                  </Reveal>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      <section className="company-band">
        <div className="shell">
          <SpecHead id="03 — The company" meta="Dubai · since 2014" light />
        </div>
        <div className="shell company-band__inner">
          <Reveal className="company-band__copy">
            <p className="eyebrow eyebrow--light"><span />About ORJ</p>
            <h2>A Dubai technical workforce built on workmanship.</h2>
            <p>ORJ Technical Services L.L.C is a Dubai-based technical manpower supplier supporting HVAC, MEP, fit-out and electromechanical work across the UAE since 2014.</p>
            <p>From focused installation requirements to multi-discipline technical scopes, ORJ coordinates the people, communication and workmanship needed on site.</p>
            <Link className="button button--signal" to="/about">Meet ORJ <ArrowUpRight size={18} /></Link>
          </Reveal>
          <Reveal className="company-band__identity" delay={0.08}>
            <img src="/brand/emblem-bone.svg" alt="ORJ emblem" />
            <strong>{company.arabicName}</strong>
            <span>ORJ Technical Services L.L.C</span>
            <small>Technical manpower · HVAC · MEP · Fit-out</small>
            <p>{company.address}</p>
          </Reveal>
        </div>
        <div className="shell company-stats">
          <div><strong>2014</strong><span>Serving Dubai since</span></div>
          <div><strong>24/7</strong><span>Emergency support</span></div>
          <div><strong>&lt; 1 hr</strong><span>Response target</span></div>
          <div><strong>DEWA</strong><span>Approved works</span></div>
        </div>
      </section>

      <section className="section values-section grid-surface">
        <div className="shell">
          <SpecHead id="04 — Why ORJ" meta="Workmanship / accountability" />
          <Reveal>
            <SectionHeader
              eyebrow="Why ORJ"
              title="Built on trust and technical clarity."
              body="Developers, facilities teams and property owners across Dubai choose ORJ for professionalism, expertise and reliability."
              align="center"
            />
          </Reveal>
          <div className="values-grid">
            {values.map((value, index) => (
              <Reveal key={value.title} delay={index * 0.05} className="value-item">
                <value.icon size={24} strokeWidth={1.7} />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <ContactStrip />
    </>
  );
}
