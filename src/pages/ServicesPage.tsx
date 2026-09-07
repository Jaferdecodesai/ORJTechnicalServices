import { ArrowUpRight, Check, MessageCircleMore } from 'lucide-react';
import { useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { company, projects, serviceCategories } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { CategoryIcon, PageHero, Reveal, SectionHeader } from '../components/Primitives';

export function ServicesPage() {
  const location = useLocation();

  useEffect(() => {
    if (!location.hash) return;
    requestAnimationFrame(() => document.querySelector(location.hash)?.scrollIntoView({ behavior: 'smooth', block: 'start' }));
  }, [location.hash]);

  return (
    <>
      <PageHero
        index="01 — Services"
        eyebrow="What we offer"
        title="Our services"
        body="Skilled technical manpower across 36 services and twelve disciplines for villas, offices, retail, hospitality and industrial sites across Dubai and the UAE."
        meta="Licensed Dubai team · Response target under one hour · Open 24/7"
      />
      <section className="section service-directory">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Service network"
              title="Twelve disciplines. One coordinated workforce."
              body="Skilled people, clear scope and accountable delivery. Jump to a discipline below or explore every service."
            />
          </Reveal>
          <nav className="service-jump" aria-label="Jump to service category">
            {serviceCategories.map((category, index) => (
              <a key={category.id} href={`#${category.id}`}><span>0{index + 1}</span>{category.name}</a>
            ))}
          </nav>
        </div>
      </section>
      <section className="services-detail">
        {serviceCategories.map((category, categoryIndex) => (
          <article className="service-category" id={category.id} key={category.id}>
            <div className="shell service-category__inner">
              <Reveal className="service-category__intro">
                <span className="service-category__index">0{categoryIndex + 1}</span>
                <div className="service-category__icon" style={{ '--service-color': category.accent } as React.CSSProperties}>
                  <CategoryIcon category={category} size={26} />
                </div>
                <h2>{category.name}</h2>
                <p>{category.short}</p>
                <span className="tag">{category.services.length} services</span>
              </Reveal>
              <div className="service-category__list">
                {category.services.map((service, serviceIndex) => (
                  <Reveal key={service.name} delay={serviceIndex * 0.045} className="service-row">
                    <span className="service-row__number">{String(serviceIndex + 1).padStart(2, '0')}</span>
                    <div>
                      <h3>{service.name}</h3>
                      <p>{service.description}</p>
                    </div>
                    <Link to={`/contact?service=${encodeURIComponent(service.name)}`} aria-label={`Request a quote for ${service.name}`}>
                      <ArrowUpRight size={20} />
                    </Link>
                  </Reveal>
                ))}
              </div>
            </div>
          </article>
        ))}
      </section>
      <section className="section ask-band grid-surface">
        <div className="shell ask-band__inner">
          <Reveal>
            <p className="eyebrow"><span />Not on the list?</p>
            <h2>Ask us.</h2>
            <p>If it involves power, water, air or machinery, we will either do it ourselves or tell you honestly who should.</p>
            <a className="button button--primary" href={company.whatsappUrl} target="_blank" rel="noreferrer">
              <MessageCircleMore size={18} />Ask on WhatsApp
            </a>
          </Reveal>
          <Reveal className="ask-band__image" delay={0.08}>
            <img src={projects[0].photos[4].src} alt={projects[0].photos[4].alt} loading="lazy" />
            <div>
              <span>Recent specialist installation</span>
              <strong>Commissioned & handed over</strong>
              <ul>
                <li><Check size={15} />Mechanical assembly</li>
                <li><Check size={15} />Dedicated power</li>
                <li><Check size={15} />Controls & testing</li>
              </ul>
            </div>
          </Reveal>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
