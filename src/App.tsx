import { lazy, Suspense, useEffect } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Route, Routes, useLocation } from 'react-router-dom';
import { Layout } from './components/Layout';

const HomePage = lazy(() => import('./pages/HomePage').then((module) => ({ default: module.HomePage })));
const ServicesPage = lazy(() => import('./pages/ServicesPage').then((module) => ({ default: module.ServicesPage })));
const PortfolioPage = lazy(() => import('./pages/PortfolioPage').then((module) => ({ default: module.PortfolioPage })));
const AboutPage = lazy(() => import('./pages/AboutPage').then((module) => ({ default: module.AboutPage })));
const ContactPage = lazy(() => import('./pages/ContactPage').then((module) => ({ default: module.ContactPage })));

function PageLoader() {
  return (
    <div className="page-loader" role="status">
      <img src="/brand/emblem.svg" alt="" />
      <span>Preparing ORJ workforce</span>
    </div>
  );
}

function NotFoundPage() {
  return (
    <section className="not-found grid-surface">
      <p>404</p>
      <h1>That page is not in the service plan.</h1>
      <a className="button button--primary" href="/">Return home</a>
    </section>
  );
}

export default function App() {
  const location = useLocation();

  useEffect(() => {
    const meta: Record<string, { title: string; description: string }> = {
      '/': {
        title: 'ORJ Technical Services | Skilled Technical Manpower in Dubai & UAE',
        description:
          'ORJ supplies site-ready technical crews for construction and fit-out projects across the UAE — HVAC, MEP, plumbing, tiling, joinery, ceilings, electrical, plastering and facilities.',
      },
      '/services': {
        title: 'Services | 12 Technical Disciplines | ORJ Technical Services Dubai',
        description:
          'Twelve technical disciplines and 36 services: HVAC and climate control, electromechanical MEP, plumbing and drainage, tiling, joinery, CNC ornamentation, wallcoverings, ceilings, electrical, pipe rehabilitation, plastering and deep cleaning.',
      },
      '/portfolio': {
        title: 'Recent Work | ORJ Technical Services Dubai',
        description:
          'Photographs from recent ORJ installations and fit-out jobs across Dubai, each captioned with the work actually carried out.',
      },
      '/about': {
        title: 'About ORJ | Technical Manpower Supplier in Dubai',
        description:
          'ORJ Technical Services L.L.C has supplied skilled technical manpower across Dubai and the UAE since 2014. Meet the team accountable for your job.',
      },
      '/contact': {
        title: 'Contact ORJ Technical Services | Dubai & UAE',
        description:
          'Call, WhatsApp or message ORJ Technical Services in Deira, Dubai. Response target under one hour, open 24 hours.',
      },
    };
    const current = meta[location.pathname] ?? meta['/'];
    document.title = current.title;

    const setTag = (selector: string, create: () => HTMLElement, value: string, attr: string) => {
      let tag = document.head.querySelector(selector);
      if (!tag) {
        tag = create();
        document.head.appendChild(tag);
      }
      tag.setAttribute(attr, value);
    };

    const canonical = `https://orjtech.com${location.pathname === '/' ? '/' : location.pathname}`;
    setTag(
      'link[rel="canonical"]',
      () => Object.assign(document.createElement('link'), { rel: 'canonical' }),
      canonical,
      'href',
    );
    setTag(
      'meta[name="description"]',
      () => Object.assign(document.createElement('meta'), { name: 'description' }),
      current.description,
      'content',
    );
    setTag(
      'meta[property="og:url"]',
      () => {
        const el = document.createElement('meta');
        el.setAttribute('property', 'og:url');
        return el;
      },
      canonical,
      'content',
    );
    setTag(
      'meta[property="og:title"]',
      () => {
        const el = document.createElement('meta');
        el.setAttribute('property', 'og:title');
        return el;
      },
      current.title,
      'content',
    );
  }, [location.pathname]);

  return (
    <Layout>
      <Suspense fallback={<PageLoader />}>
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={location.pathname}
            initial={false}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
          >
            <Routes location={location}>
              <Route path="/" element={<HomePage />} />
              <Route path="/services" element={<ServicesPage />} />
              <Route path="/portfolio" element={<PortfolioPage />} />
              <Route path="/about" element={<AboutPage />} />
              <Route path="/contact" element={<ContactPage />} />
              <Route path="*" element={<NotFoundPage />} />
            </Routes>
          </motion.div>
        </AnimatePresence>
      </Suspense>
    </Layout>
  );
}
