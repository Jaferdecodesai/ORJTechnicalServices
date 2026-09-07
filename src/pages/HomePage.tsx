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
import { CategoryIcon, Reveal, SectionHeader, TextLink } from '../components/Primitives';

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
        <div className="home-hero__image" aria-hidden="true" />
        <div className="home-hero__wash" aria-hidden="true" />
        <div className="home-hero__grid" aria-hidden="true" />
        <Suspense fallback={<div className="scene-loader">Loading engineering view</div>}>
          <EngineeringScene />
        </Suspense>
        <div className="shell home-hero__inner">
          <div className="home-hero__content">
            <p className="eyebrow"><span />Technical manpower · Dubai & UAE</p>
            <h1>Skilled technical people, <em>ready for the work.</em></h1>
            <p className="hero-lead">
              ORJ supplies and coordinates technical manpower across electrical, plumbing, HVAC, automation, security, fit-out and specialist installation work.
            </p>
            <div className="hero-mobile-dock" ref={heroDockRef}>
              <div className="hero-actions">
                <Link className="button button--primary" to="/contact">Get a free quote <ArrowUpRight size={18} /></Link>
                <a className="button button--glass" href={`tel:${company.primaryPhoneHref}`}>
                  <Phone size={18} /><span className="hero-call-full">Call {company.primaryPhone}</span><span className="hero-call-short">Call ORJ</span>
                </a>
              </div>
              <div className="hero-proof" aria-label="Company assurances">
                <span><ShieldCheck size={17} />Licensed Dubai company</span>
                <span><BadgeCheck size={17} />Eight technical disciplines</span>
                <span><Clock3 size={17} />24/7 direct contact</span>
                <span className="hero-proof__license"><ShieldCheck size={17} />Licence {company.license}</span>
              </div>
            </div>
          </div>
          <div className="hero-readout" aria-label="ORJ company metrics">
            <div className="hero-readout__signal"><i />Deployment field</div>
            <dl>
              <div><dt>Response target</dt><dd>&lt; 1 hr</dd></div>
              <div><dt>Technical disciplines</dt><dd>8</dd></div>
              <div><dt>Coverage</dt><dd>UAE</dd></div>
            </dl>
            <span className="hero-readout__license">Trade Licence {company.license}</span>
          </div>
        </div>
      </section>

      <section className="promise-band">
        <div className="shell promise-band__inner">
          <div><Clock3 size={19} /><strong>Qualified people. Clear scope. One accountable team.</strong><span>Direct contact, 24 hours a day.</span></div>
          <a href={company.whatsappUrl} target="_blank" rel="noreferrer">Message us now <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="section services-overview grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="What we do"
              title="Eight technical disciplines. One coordinated workforce."
              body="Power, water, air, automation and finishes, supported by skilled people from the first site visit to final testing."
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
        <div className="shell company-band__inner">
          <Reveal className="company-band__copy">
            <p className="eyebrow eyebrow--light"><span />About ORJ</p>
            <h2>A Dubai technical workforce built on workmanship.</h2>
            <p>ORJ Technical Services L.L.C is a Dubai-based technical manpower supplier supporting HVAC, MEP, fit-out and electromechanical work across the UAE since 2014.</p>
            <p>From focused installation requirements to multi-discipline technical scopes, ORJ coordinates the people, communication and workmanship needed on site.</p>
            <Link className="button button--signal" to="/about">Meet ORJ <ArrowUpRight size={18} /></Link>
          </Reveal>
          <Reveal className="company-band__identity" delay={0.08}>
            <img src="/brand/orj-emblem.svg" alt="ORJ emblem" />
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
