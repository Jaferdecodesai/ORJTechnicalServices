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
      <img src="/brand/orj-emblem.svg" alt="" />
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
    const titles: Record<string, string> = {
      '/': 'ORJ Technical Services | Dubai',
      '/services': 'Services | ORJ Technical Services Dubai',
      '/portfolio': 'Recent Work | ORJ Technical Services Dubai',
      '/about': 'About | ORJ Technical Services Dubai',
      '/contact': 'Contact | ORJ Technical Services Dubai',
    };
    document.title = titles[location.pathname] || 'ORJ Technical Services | Dubai';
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
