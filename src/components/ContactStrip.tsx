import { ArrowUpRight, Check, MapPin, Phone } from 'lucide-react';
import { Link } from 'react-router-dom';
import { company } from '../data';
import { Reveal } from './Primitives';

export function ContactStrip() {
  return (
    <section className="contact-strip">
      <div className="contact-strip__mesh" aria-hidden="true" />
      <div className="shell contact-strip__inner">
        <Reveal className="contact-strip__copy">
          <p className="eyebrow eyebrow--light"><span />Get in touch</p>
          <h2>Tell us the job. We will map the next step.</h2>
          <p>Free site assessment, transparent itemised quotation, and a response within one hour.</p>
          <div className="contact-strip__proof">
            <span><Check size={16} />Free site assessment</span>
            <span><Check size={16} />24/7 response</span>
            <span><Check size={16} />Dubai & UAE</span>
          </div>
        </Reveal>
        <Reveal className="contact-strip__actions" delay={0.08}>
          <Link className="button button--signal" to="/contact">
            Request a quote <ArrowUpRight size={18} />
          </Link>
          <a className="button button--ghost-light" href={`tel:${company.primaryPhoneHref}`}>
            <Phone size={18} /> {company.primaryPhone}
          </a>
          <p><MapPin size={16} />{company.address}</p>
        </Reveal>
      </div>
    </section>
  );
}
