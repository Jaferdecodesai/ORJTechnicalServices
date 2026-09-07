import type { ReactNode } from 'react';
import { motion, useReducedMotion } from 'framer-motion';
import {
  ArrowRight,
  Bolt,
  Droplets,
  FileCheck2,
  HousePlug,
  Layers3,
  ShieldCheck,
  Wind,
  Wrench,
} from 'lucide-react';
import { Link } from 'react-router-dom';
import type { ServiceCategory } from '../data';

const iconMap = {
  bolt: Bolt,
  droplet: Droplets,
  wind: Wind,
  house: HousePlug,
  shield: ShieldCheck,
  wrench: Wrench,
  layers: Layers3,
  file: FileCheck2,
};

export function CategoryIcon({ category, size = 22 }: { category: ServiceCategory; size?: number }) {
  const Icon = iconMap[category.icon];
  return <Icon size={size} strokeWidth={1.8} aria-hidden="true" />;
}

export function Reveal({ children, className = '', delay = 0 }: { children: ReactNode; className?: string; delay?: number }) {
  const reduceMotion = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={reduceMotion ? false : { opacity: 0, y: 22 }}
      whileInView={reduceMotion ? undefined : { opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{ duration: 0.48, delay, ease: [0.16, 1, 0.3, 1] }}
    >
      {children}
    </motion.div>
  );
}

export function SpecHead({
  id,
  meta,
  light = false,
}: {
  id: string;
  meta: string;
  light?: boolean;
}) {
  // The header rule from the ORJ guideline pages: index left, meta right, rule beneath.
  return (
    <div className={`spec-head${light ? ' spec-head--light' : ''}`} aria-hidden="true">
      <span className="spec-head__id">{id}</span>
      <span className="spec-head__meta">{meta}</span>
    </div>
  );
}

export function SectionHeader({
  eyebrow,
  title,
  body,
  align = 'left',
}: {
  eyebrow: string;
  title: string;
  body?: string;
  align?: 'left' | 'center';
}) {
  return (
    <div className={`section-header section-header--${align}`}>
      <p className="eyebrow"><span />{eyebrow}</p>
      <h2>{title}</h2>
      {body && <p className="section-intro">{body}</p>}
    </div>
  );
}

export function PageHero({
  eyebrow,
  title,
  body,
  meta,
  index,
}: {
  eyebrow: string;
  title: string;
  body: string;
  meta?: string;
  index?: string;
}) {
  return (
    <section className="page-hero grid-surface">
      <div className="page-hero__glow" aria-hidden="true" />
      <div className="shell page-hero__inner">
        <SpecHead id={index ?? eyebrow} meta="ORJ / Technical Services L.L.C" light />
        <Reveal>
          <p className="eyebrow"><span />{eyebrow}</p>
          <h1>{title}</h1>
          <p>{body}</p>
          {meta && <div className="page-hero__meta">{meta}</div>}
        </Reveal>
      </div>
    </section>
  );
}

export function TextLink({ to, children }: { to: string; children: ReactNode }) {
  return (
    <Link className="text-link" to={to}>
      {children}<ArrowRight size={17} aria-hidden="true" />
    </Link>
  );
}
