import { Award, CheckCircle2, Clock3, Crosshair, Eye, Handshake, ShieldCheck, Users } from 'lucide-react';
import { company } from '../data';
import { ContactStrip } from '../components/ContactStrip';
import { PageHero, Reveal, SectionHeader, SpecHead } from '../components/Primitives';

const team = [
  {
    name: 'Rakib Mohammed',
    role: 'Chief Executive Officer',
    photo: '/images/team/rakib-mohammed.jpg',
    principle:
      'The key decision-maker, staying visible from the first site discussion through scope confirmation and handover.',
  },
  {
    name: 'Mohammad Ali',
    role: 'Chief Draughtsman',
    photo: '/images/team/mohammad-ali.jpg',
    principle:
      'Turns the site survey into drawings the crew can actually build from, settling dimensions, routes and sequence before the first tool is lifted.',
  },
];

const values = [
  {
    icon: Crosshair,
    title: 'Precision',
    body: 'Every project is executed with accuracy. We follow industry standards on every job.',
  },
  {
    icon: Eye,
    title: 'Transparency',
    body: 'Clear communication from quote to completion. No hidden costs or surprises.',
  },
  {
    icon: Handshake,
    title: 'Client first',
    body: "Your satisfaction is our measure of success. We don't close a job until you are happy.",
  },
];

export function AboutPage() {
  return (
    <>
      <PageHero
        index="03 — The company"
        eyebrow="About us"
        title="Technical Expertise, Deployed on Time."
        body="A Dubai-based technical manpower team delivering skilled people, clear coordination and accountable project support."
        meta={`${company.established} established · Licensed in Dubai · HVAC · MEP · Electromechanical`}
      />
      <section className="section about-story">
        <div className="shell about-story__inner">
          <Reveal className="about-story__copy">
            <p className="eyebrow"><span />Our story</p>
            <p>ORJ Technical Services L.L.C. is a Dubai-based technical manpower supplier supporting air conditioning, ventilation, MEP, interior fit-outs and technical maintenance.</p>
            <p>Founded with a commitment to quality and reliability, ORJ brings certified engineers and skilled technicians into one coordinated workforce for technical project requirements.</p>
            <p>We work with developers, facility managers, contractors and private clients, matching the right technical discipline to each scope, schedule and site.</p>
          </Reveal>
          <Reveal className="about-story__identity" delay={0.08}>
            <div className="about-story__rings" aria-hidden="true" />
            <img src="/brand/emblem.svg" alt="ORJ emblem" />
            <span lang="ar" dir="rtl">{company.arabicName}</span>
            <strong>ORJ Technical Services L.L.C</strong>
            <small>Dubai · UAE · Est. 2014</small>
          </Reveal>
        </div>
        <div className="shell about-stats">
          <div><Award size={20} /><strong>2014</strong><span>Serving Dubai since</span></div>
          <div><CheckCircle2 size={20} /><strong>15+</strong><span>Projects</span></div>
          <div><Users size={20} /><strong>18+</strong><span>Clients</span></div>
          <div><Clock3 size={20} /><strong>24/7</strong><span>Support</span></div>
        </div>
      </section>
      <section className="section team-section">
        <div className="shell">
          <SpecHead id="04 — The team" meta="Accountable people, named" />
          <Reveal>
            <SectionHeader
              eyebrow="Behind ORJ"
              title="The people accountable for your job."
              body="Two names you deal with directly, from the first site discussion through to handover."
            />
          </Reveal>
          <div className="team-grid">
            {team.map((member, index) => (
              <Reveal key={member.name} className="team-card" delay={index * 0.06}>
                <div className="team-card__photo">
                  <img src={member.photo} alt={`${member.name}, ${member.role} at ORJ Technical Services`} loading="lazy" width={794} height={900} />
                </div>
                <div className="team-card__body">
                  <span className="team-card__index">0{index + 1}</span>
                  <h3>{member.name}</h3>
                  <span className="team-card__role">{member.role}</span>
                  <p>{member.principle}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="section values-story grid-surface">
        <div className="shell">
          <Reveal>
            <SectionHeader
              eyebrow="Our values"
              title="What drives us."
              body="A technical service is only complete when the work is correct, the communication is clear and the client understands what happens next."
              align="center"
            />
          </Reveal>
          <div className="values-story__grid">
            {values.map((value, index) => (
              <Reveal key={value.title} className="values-story__item" delay={index * 0.06}>
                <span>0{index + 1}</span>
                <value.icon size={26} strokeWidth={1.7} />
                <h3>{value.title}</h3>
                <p>{value.body}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <section className="credentials-band">
        <div className="shell credentials-band__inner">
          <Reveal>
            <p className="eyebrow eyebrow--light"><span />Operating standard</p>
            <h2>Licensed, insured and accountable.</h2>
          </Reveal>
          <div className="credentials-list">
            <Reveal><ShieldCheck size={22} /><div><strong>Dubai trade licence</strong><span>No. {company.license}</span></div></Reveal>
            <Reveal delay={0.05}><Award size={22} /><div><strong>Certified engineers</strong><span>HVAC and technical services</span></div></Reveal>
            <Reveal delay={0.1}><Clock3 size={22} /><div><strong>24/7 support</strong><span>Response target under one hour</span></div></Reveal>
          </div>
        </div>
      </section>
      <ContactStrip />
    </>
  );
}
