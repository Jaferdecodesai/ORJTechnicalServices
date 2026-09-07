import { useEffect, useState, type ReactNode } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUpRight,
  Clock3,
  Mail,
  MapPin,
  Menu,
  Phone,
  X,
} from 'lucide-react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { company, serviceCategories } from '../data';
import { Chatbot } from './Chatbot';
import { ContactWidgets } from './ContactWidgets';
import { MobileActionBar } from './MobileActionBar';

const navItems = [
  { to: '/', label: 'Home' },
  { to: '/services', label: 'Services' },
  { to: '/portfolio', label: 'Portfolio' },
  { to: '/about', label: 'About' },
  { to: '/contact', label: 'Contact' },
];

function Brand({ reversed = false }: { reversed?: boolean }) {
  // 01 The Emblem: placed from the vector master, never redrawn.
  // On Graphite/Cypress grounds the emblem is set in Bone, one colour.
  return (
    <Link className="brand" to="/" aria-label="ORJ Technical Services home">
      <img
        className="brand__emblem"
        src={reversed ? '/brand/emblem-bone.svg' : '/brand/emblem.svg'}
        alt="ORJ emblem"
      />
      <span className="brand__copy">
        <strong>ORJ</strong>
        <small>Technical Services L.L.C</small>
      </span>
    </Link>
  );
}

export function Layout({ children }: { children: ReactNode }) {
  const [menuOpen, setMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    setMenuOpen(false);
    window.scrollTo({ top: 0, behavior: 'instant' });
  }, [location.pathname]);

  useEffect(() => {
    document.body.classList.toggle('menu-open', menuOpen);
    return () => document.body.classList.remove('menu-open');
  }, [menuOpen]);

  useEffect(() => {
    if (!menuOpen) return;
    const closeOnEscape = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setMenuOpen(false);
    };
    window.addEventListener('keydown', closeOnEscape);
    return () => window.removeEventListener('keydown', closeOnEscape);
  }, [menuOpen]);

  return (
    <div className="site-shell">
      <a className="skip-link" href="#main-content">Skip to content</a>
      <div className="utility-bar">
        <div className="shell utility-bar__inner">
          <span lang="ar" dir="rtl">{company.arabicName}</span>
          <div>
            <a href={`tel:${company.primaryPhoneHref}`}><Phone size={14} />{company.primaryPhone}</a>
            <a href={`tel:${company.secondaryPhoneHref}`}><Phone size={14} />{company.secondaryPhone}</a>
            <a href={`mailto:${company.email}`}><Mail size={14} />{company.email}</a>
            <span><Clock3 size={14} />24/7</span>
          </div>
        </div>
      </div>
      <header className="site-header">
        <div className="shell site-header__inner">
          <Brand />
          <nav className="desktop-nav" aria-label="Primary navigation">
            {navItems.map((item) => (
              <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                {item.label}
              </NavLink>
            ))}
          </nav>
          <div className="header-actions">
            <a className="header-phone" href={`tel:${company.primaryPhoneHref}`} aria-label={`Call ${company.primaryPhone}`}>
              <Phone size={17} />
              <span>{company.primaryPhone}</span>
            </a>
            <Link className="button button--primary button--compact" to="/contact">
              Free quote <ArrowUpRight size={17} />
            </Link>
            <button
              className="menu-toggle"
              type="button"
              onClick={() => setMenuOpen((value) => !value)}
              aria-label={menuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={menuOpen}
              aria-controls="mobile-navigation"
            >
              {menuOpen ? <X size={22} /> : <Menu size={22} />}
            </button>
          </div>
        </div>
      </header>
      <AnimatePresence>
        {menuOpen && (
          <motion.div
            id="mobile-navigation"
            className="mobile-nav"
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            transition={{ duration: 0.2 }}
          >
            <nav className="shell" aria-label="Mobile navigation">
              {navItems.map((item, index) => (
                <NavLink key={item.to} to={item.to} end={item.to === '/'}>
                  <span>0{index + 1}</span>{item.label}<ArrowUpRight size={18} />
                </NavLink>
              ))}
              <div className="mobile-nav__contact">
                <a href={`tel:${company.primaryPhoneHref}`}><Phone size={17} />{company.primaryPhone}</a>
                <a href={`tel:${company.secondaryPhoneHref}`}><Phone size={17} />{company.secondaryPhone}</a>
                <a href={`mailto:${company.email}`}><Mail size={17} />{company.email}</a>
              </div>
              <div className="mobile-nav__actions">
                <a className="button button--signal" href={`tel:${company.primaryPhoneHref}`}><Phone size={18} />Call now</a>
                <a className="button button--ghost-light" href={company.whatsappUrl} target="_blank" rel="noreferrer">WhatsApp</a>
              </div>
            </nav>
          </motion.div>
        )}
      </AnimatePresence>
      <main id="main-content">{children}</main>
      <footer className="site-footer">
        <div className="site-footer__top">
          <div className="shell footer-grid">
            <div className="footer-brand">
              <Brand reversed />
              <p>Skilled technical people for power, water, air, automation, security, fit-out and specialist installation.</p>
              <p className="footer-arabic" lang="ar" dir="rtl">{company.arabicName}</p>
              <span>Licensed in Dubai · Trade Licence No. {company.license}</span>
            </div>
            <div className="footer-column">
              <h2>Navigate</h2>
              {navItems.map((item) => <Link key={item.to} to={item.to}>{item.label}</Link>)}
            </div>
            <div className="footer-column footer-column--services">
              <h2>Services</h2>
              {serviceCategories.map((category) => (
                <Link key={category.id} to={`/services#${category.id}`}>{category.name}</Link>
              ))}
            </div>
            <div className="footer-column footer-contact">
              <h2>Talk to us</h2>
              <a href={`tel:${company.primaryPhoneHref}`}><Phone size={17} />{company.primaryPhone}</a>
              <a href={`tel:${company.secondaryPhoneHref}`}><Phone size={17} />{company.secondaryPhone}</a>
              <a href={`mailto:${company.email}`}><Mail size={17} />{company.email}</a>
              <p><MapPin size={17} />{company.address}</p>
              <a className="footer-wa" href={company.whatsappUrl} target="_blank" rel="noreferrer">Open WhatsApp <ArrowUpRight size={16} /></a>
            </div>
          </div>
        </div>
        <div className="site-footer__bottom">
          <div className="shell">
            <span>© 2026 ORJ Technical Services L.L.C.</span>
            <span>Dubai, United Arab Emirates</span>
          </div>
        </div>
      </footer>
      <ContactWidgets />
      <MobileActionBar />
      <Chatbot />
    </div>
  );
}
