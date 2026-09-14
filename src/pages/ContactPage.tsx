import { useMemo, useState, type FormEvent } from 'react';
import {
  ArrowUpRight,
  CheckCircle2,
  Clock3,
  Mail,
  MapPin,
  MessageCircleMore,
  Phone,
  Send,
} from 'lucide-react';
import { useSearchParams } from 'react-router-dom';
import { buildLeadMailto, submitLead, type LeadPayload } from '../api';
import { allServices, company, serviceCategories } from '../data';
import { BrochureDownload } from '../components/BrochureDownload';
import { PageHero, Reveal, SectionHeader } from '../components/Primitives';

type FormState = {
  name: string;
  phone: string;
  email: string;
  service: string;
  message: string;
};

const initialStatus = { type: 'idle' as 'idle' | 'submitting' | 'success' | 'error', message: '', delivered: false };

export function ContactPage() {
  const [searchParams] = useSearchParams();
  const requestedService = searchParams.get('service') || '';
  const selectedService = allServices.some((item) => item.name === requestedService) ? requestedService : '';
  const [form, setForm] = useState<FormState>({ name: '', phone: '', email: '', service: selectedService, message: '' });
  const [status, setStatus] = useState(initialStatus);
  const [mailFallbackUrl, setMailFallbackUrl] = useState('');

  const whatsappMessage = useMemo(() => {
    const text = form.service ? `Hello ORJ, I would like to enquire about ${form.service}.` : 'Hello ORJ, I would like to request a free quote.';
    return `https://wa.me/${company.primaryPhoneHref.replace('+', '')}?text=${encodeURIComponent(text)}`;
  }, [form.service]);

  function updateField(field: keyof FormState, value: string) {
    setForm((current) => ({ ...current, [field]: value }));
    if (status.type !== 'idle') setStatus(initialStatus);
  }

  async function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setStatus({ type: 'submitting', message: 'Sending your request to ORJ.', delivered: false });
    try {
      const payload: LeadPayload = { ...form, source: 'contact-form' };
      const result = await submitLead(payload);
      setStatus({ type: 'success', message: result.message, delivered: result.delivered });
      setMailFallbackUrl(result.delivered ? '' : buildLeadMailto(payload));
      setForm({ name: '', phone: '', email: '', service: '', message: '' });
    } catch (error) {
      setStatus({ type: 'error', message: error instanceof Error ? error.message : 'Could not send the request.', delivered: false });
    }
  }

  return (
    <>
      <PageHero
        index="04 — Contact"
        eyebrow="Reach us"
        title="Contact us"
        body="Tell us the site, technical discipline, timing and workforce requirement. Call or WhatsApp our direct ORJ contact number."
        meta="Response target under one hour · Open 24 hours · Dubai & UAE"
      />
      <section className="section contact-page grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Get in touch"
              title="One direct number. One clear next step."
              body="WhatsApp is the fastest way to reach us. Share the site, trade, schedule and scope, and the team will map the next step."
            />
          </Reveal>
          <div className="contact-page__layout">
            <Reveal className="contact-details">
              <div className="contact-line contact-line--primary">
                <span><Phone size={20} />Direct contact</span>
                <a href={`tel:${company.primaryPhoneHref}`}>{company.primaryPhone}</a>
                <div>
                  <a href={`tel:${company.primaryPhoneHref}`}>Call</a>
                  <a href={company.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp <ArrowUpRight size={15} /></a>
                </div>
              </div>
              <div className="contact-info-row"><Phone size={20} /><span>Second line</span><a href={`tel:${company.secondaryPhoneHref}`}>{company.secondaryPhone}</a></div>
              <div className="contact-info-row"><Mail size={20} /><span>Email</span><a href={`mailto:${company.email}`}>{company.email}</a></div>
              <div className="contact-info-row"><MapPin size={20} /><span>Office</span><p>{company.address}</p></div>
              <div className="contact-info-row"><Clock3 size={20} /><span>Hours</span><p>{company.hours}</p></div>
              <a className="button button--whatsapp" href={whatsappMessage} target="_blank" rel="noreferrer">
                <MessageCircleMore size={19} />Open WhatsApp
              </a>
              <BrochureDownload />
              <a
                className="contact-map"
                href={company.mapUrl}
                target="_blank"
                rel="noreferrer"
                aria-label="Open the ORJ office location in Deira, Dubai on Google Maps"
              >
                <img
                  className="contact-map__shot"
                  src="/images/contact/office-map.jpg"
                  alt=""
                  loading="lazy"
                  aria-hidden="true"
                  onError={(event) => {
                    // Fall back to the plain panel rather than a broken image.
                    event.currentTarget.style.display = 'none';
                  }}
                />
                <div className="contact-map__grid" aria-hidden="true" />
                <div className="contact-map__label">
                  <strong>Twin Tower · Deira</strong>
                  <span>12th Floor · Office No. 43</span>
                </div>
                <span className="contact-map__cta">
                  Open in Google Maps <ArrowUpRight size={15} />
                </span>
              </a>
            </Reveal>

            <Reveal className="contact-form-wrap" delay={0.08}>
              <div className="contact-form__heading">
                <span>Request 01</span>
                <div><h2>Send us a message</h2><p>Fields marked * are required.</p></div>
              </div>
              <form className="contact-form" onSubmit={onSubmit} noValidate={false}>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-name">Full name *</label>
                    <input id="contact-name" name="name" autoComplete="name" value={form.name} onChange={(event) => updateField('name', event.target.value)} required placeholder="Your name" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-phone">Phone / WhatsApp *</label>
                    <input id="contact-phone" name="phone" type="tel" autoComplete="tel" value={form.phone} onChange={(event) => updateField('phone', event.target.value)} required placeholder="+971 XX XXX XXXX" />
                  </div>
                </div>
                <div className="form-row">
                  <div className="field">
                    <label htmlFor="contact-email">Email (optional)</label>
                    <input id="contact-email" name="email" type="email" autoComplete="email" value={form.email} onChange={(event) => updateField('email', event.target.value)} placeholder="you@example.com" />
                  </div>
                  <div className="field">
                    <label htmlFor="contact-service">What do you need? *</label>
                    <select id="contact-service" name="service" value={form.service} onChange={(event) => updateField('service', event.target.value)} required>
                      <option value="" disabled>Select a service</option>
                      {serviceCategories.map((category) => (
                        <optgroup key={category.id} label={category.name}>
                          {category.services.map((service) => <option key={service.name}>{service.name}</option>)}
                        </optgroup>
                      ))}
                      <option>Something else</option>
                    </select>
                  </div>
                </div>
                <div className="field">
                  <label htmlFor="contact-message">Message *</label>
                  <textarea id="contact-message" name="message" rows={5} value={form.message} onChange={(event) => updateField('message', event.target.value)} required placeholder="Describe the site, trade, timing and workforce requirement." />
                </div>
                <button className="button button--primary form-submit" type="submit" disabled={status.type === 'submitting'}>
                  {status.type === 'submitting' ? 'Sending request' : 'Send message'} <Send size={18} />
                </button>
                {status.type !== 'idle' && (
                  <div className={`form-status form-status--${status.type}`} role="status">
                    {status.type === 'success' && <CheckCircle2 size={19} />}{status.message}
                  </div>
                )}
                {status.type === 'success' && !status.delivered && mailFallbackUrl && (
                  <a className="mailto-fallback" href={mailFallbackUrl}>
                    <Mail size={17} /> Open a prefilled email to ORJ
                  </a>
                )}
                <p className="form-privacy">Your details are used only to respond to this enquiry.</p>
              </form>
            </Reveal>
          </div>
        </div>
      </section>
    </>
  );
}
