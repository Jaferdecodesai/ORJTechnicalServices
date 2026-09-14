/**
 * ORJ Technical Services — company portfolio brochure.
 *
 * Generates an A4 print-ready PDF from the website's own data (src/data.ts),
 * so disciplines, projects and contact details always match the live site.
 *
 *   npm run brochure
 *
 * Output: public/brochure/ORJ-Technical-Services-Portfolio.pdf
 * Built to ORJ / Brand Guidelines: six colours, Instrument Sans + Geist Mono,
 * flat matte, emblem placed from the vector master.
 */
import { build } from 'esbuild';
import { spawnSync } from 'node:child_process';
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';
import { dirname, resolve } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';

const root = resolve(dirname(fileURLToPath(import.meta.url)), '..');
const work = resolve(root, 'brochure/.build');
const outPdf = resolve(root, 'public/brochure/ORJ-Technical-Services-Portfolio.pdf');
const chrome =
  process.env.CHROME_PATH || '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome';
mkdirSync(work, { recursive: true });
mkdirSync(dirname(outPdf), { recursive: true });

// --- Site data, compiled straight from the source of truth ---------------
await build({
  entryPoints: [resolve(root, 'src/data.ts')],
  outfile: resolve(work, 'data.mjs'),
  format: 'esm',
  platform: 'node',
  logLevel: 'silent',
});
const { company, serviceCategories, projects } = await import(
  pathToFileURL(resolve(work, 'data.mjs')).href + `?t=${Date.now()}`
);

// Copy that lives in page components rather than data.ts.
const story = [
  'ORJ Technical Services L.L.C. is a Dubai-based technical manpower supplier supporting air conditioning, ventilation, MEP, interior fit-outs and technical maintenance.',
  'Founded with a commitment to quality and reliability, ORJ brings certified engineers and skilled technicians into one coordinated workforce for technical project requirements.',
  'We work with developers, facility managers, contractors and private clients, matching the right technical discipline to each scope, schedule and site.',
];
const whyOrj = [
  ['Licensed & insured', 'Fully licensed in the UAE with comprehensive insurance. Your project is in safe hands.'],
  ['Certified engineers', 'Recognised certifications across HVAC, MEP and technical services.'],
  ['On-time delivery', 'We respect your schedule. Work is completed on time and within the agreed scope.'],
  ['Dedicated support', 'A clear point of contact and a 24/7 emergency line for every client.'],
];
const values = [
  ['Precision', 'Every project is executed with accuracy. We follow industry standards on every job.'],
  ['Transparency', 'Clear communication from quote to completion. No hidden costs or surprises.'],
  ['Client first', "Your satisfaction is our measure of success. We don't close a job until you are happy."],
];
const leader = {
  name: 'Rakib Mohammed',
  role: 'Chief Executive Officer',
  photo: '/images/team/rakib-mohammed.jpg',
  principle:
    'The key decision-maker, staying visible from the first site discussion through scope confirmation and handover.',
};

// --- Helpers ----------------------------------------------------------------
const esc = (s) =>
  String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
const asset = (p) => pathToFileURL(resolve(root, 'public' + p)).href;

// Chrome stores WebP in a PDF as lossless pixels, which balloons the file.
// Photos are re-encoded as print-sized JPEG first; JPEG passes through as-is.
const photo = (p) => {
  if (!/\.webp$/i.test(p)) return asset(p);
  const out = resolve(work, 'img', p.replace(/^\//, '').replace(/[\/]/g, '-').replace(/\.webp$/i, '.jpg'));
  mkdirSync(dirname(out), { recursive: true });
  const r = spawnSync('sips', ['-Z', '1600', '-s', 'format', 'jpeg', '-s', 'formatOptions', '78', resolve(root, 'public' + p), '--out', out], { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(`could not convert ${p}: ${r.stderr}`);
  return pathToFileURL(out).href;
};
const pad = (n) => String(n).padStart(2, '0');
const TOTAL = 8;
const servicesCount = serviceCategories.reduce((n, c) => n + c.services.length, 0);

const head = (id, meta, dark = false) => `
  <header class="ph${dark ? ' ph--dark' : ''}">
    <span class="ph__id">${esc(id)}</span>
    <span class="ph__meta">${esc(meta)}</span>
  </header>`;

const foot = (n, dark = false) => `
  <footer class="pf${dark ? ' pf--dark' : ''}">
    <span>ORJ Technical Services L.L.C · Trade Licence ${esc(company.license)}</span>
    <span>orjtech.com</span>
    <strong>Page ${pad(n)} / ${pad(TOTAL)}</strong>
  </footer>`;

const emblem = (variant = '') => asset(`/brand/emblem${variant ? '-' + variant : ''}.svg`);

// Cover drawing layer: MEP / CAD linework over the blueprint grid, in mm.
// Bone at low opacity so it reads as a drawing sheet without competing with type.
const cadLayer = (() => {
  const L = 'rgba(244,242,238,.2)';
  const M = 'rgba(244,242,238,.1)';
  const F = 'rgba(244,242,238,.055)';
  const T = 'rgba(244,242,238,.3)';
  const txt = (x, y, t, a = 'start', size = 2.1) =>
    `<text x="${x}" y="${y}" fill="${T}" font-size="${size}" text-anchor="${a}" font-family="Geist Mono, monospace" letter-spacing=".35">${t}</text>`;
  const bubble = (x, y, label) =>
    `<circle cx="${x}" cy="${y}" r="3.2" fill="none" stroke="${L}" stroke-width=".3"/>${txt(x, y + 0.8, label, 'middle', 2.4)}`;
  const diffuser = (x, y) =>
    `<line x1="${x}" y1="94" x2="${x}" y2="100" stroke="${L}" stroke-width=".3"/>
     <rect x="${x - 3.5}" y="100" width="7" height="7" fill="none" stroke="${L}" stroke-width=".3"/>
     <path d="M${x - 3.5} 100 L${x + 3.5} 107 M${x + 3.5} 100 L${x - 3.5} 107" stroke="${M}" stroke-width=".25"/>`;
  const lamp = (x, y) =>
    `<circle cx="${x}" cy="${y}" r="2.2" fill="none" stroke="${L}" stroke-width=".28"/>
     <path d="M${x - 1.55} ${y - 1.55} L${x + 1.55} ${y + 1.55} M${x + 1.55} ${y - 1.55} L${x - 1.55} ${y + 1.55}" stroke="${L}" stroke-width=".25"/>`;
  const arrow = (x, y, dir) => {
    const d = dir === 'left' ? `M${x} ${y} l2.2 -1.2 v2.4 z` : dir === 'right' ? `M${x} ${y} l-2.2 -1.2 v2.4 z` : `M${x} ${y} l-1.2 -2.2 h2.4 z`;
    return `<path d="${d}" fill="${L}"/>`;
  };

  return `<svg class="cad" viewBox="0 0 210 297" preserveAspectRatio="none" aria-hidden="true">
  <defs><clipPath id="above-spec"><rect x="0" y="0" width="210" height="248"/></clipPath></defs>

  <!-- structural grid axes -->
  ${[36, 72, 108, 144, 180].map((x, i) => `<line x1="${x}" y1="43.2" x2="${x}" y2="247" stroke="${F}" stroke-width=".25" stroke-dasharray="3 1.5 .6 1.5"/>${bubble(x, 40, i + 1)}`).join('')}
  ${[72, 108, 144, 180].map((y, i) => `<line x1="15" y1="${y}" x2="198.8" y2="${y}" stroke="${F}" stroke-width=".25" stroke-dasharray="3 1.5 .6 1.5"/>${bubble(202, y, 'ABCD'[i])}`).join('')}

  <!-- drawing reference -->
  ${txt(195, 50.5, 'DWG ORJ-M-001 · REV 00 · 1:100', 'end', 2)}
  <circle cx="186" cy="62" r="5" fill="none" stroke="${L}" stroke-width=".3"/>
  <line x1="181" y1="62" x2="191" y2="62" stroke="${L}" stroke-width=".3"/>
  <line x1="168" y1="62" x2="181" y2="62" stroke="${M}" stroke-width=".3"/>
  <path d="M168 62 l2.4 -1.3 v2.6 z" fill="${L}"/>
  ${txt(186, 60.6, 'A', 'middle', 2.5)}${txt(186, 65.7, '04', 'middle', 2.1)}

  <!-- HVAC: supply air duct, turning vane, diffusers -->
  <path d="M199 86 H150 V132 M199 94 H158 V132 M150 132 H158" fill="none" stroke="${L}" stroke-width=".35"/>
  <line x1="150" y1="86" x2="158" y2="94" stroke="${M}" stroke-width=".3"/>
  <path d="M150 120 L158 124 M150 124 L158 120" stroke="${M}" stroke-width=".25"/>
  ${arrow(180, 90, 'left')}${arrow(154, 112, 'down')}
  ${diffuser(172, 0)}${diffuser(190, 0)}
  ${txt(160, 83.6, 'SA DUCT 600×300')}
  ${txt(172, 111.5, 'SAD-01', 'middle', 1.8)}${txt(190, 111.5, 'SAD-02', 'middle', 1.8)}

  <!-- Electrical: lighting conduit to distribution board -->
  <path d="M199 150 H170 V170" fill="none" stroke="${L}" stroke-width=".3" stroke-dasharray="1.6 1.1"/>
  ${lamp(192, 150)}${lamp(180, 150)}
  <rect x="165" y="170" width="10" height="6" fill="none" stroke="${L}" stroke-width=".32"/>
  <line x1="165" y1="176" x2="175" y2="170" stroke="${M}" stroke-width=".25"/>
  ${txt(177, 174.4, 'DB-01')}

  <!-- Plumbing / chilled water: supply and return, isolation valve, pump -->
  <path d="M15 165 H88 V205 H126" fill="none" stroke="${L}" stroke-width=".35"/>
  <path d="M15 171 H82 V211 H126" fill="none" stroke="${M}" stroke-width=".35"/>
  <path d="M37 162 V168 L40 165 Z M43 162 V168 L40 165 Z" fill="none" stroke="${L}" stroke-width=".3"/>
  <circle cx="60" cy="171" r="3.6" fill="none" stroke="${L}" stroke-width=".3"/>
  <path d="M58.2 173 L60 169 L61.8 173 Z" fill="none" stroke="${L}" stroke-width=".25"/>
  ${arrow(68, 165, 'right')}${arrow(108, 205, 'right')}${arrow(104, 211, 'left')}
  ${txt(47, 161.4, 'CHWS / CHWR  Ø80')}
  ${txt(40, 159.6, 'IV', 'middle', 1.8)}${txt(60, 179, 'P-01', 'middle', 1.8)}

  <!-- Construction circle around the emblem, as in the guideline drawing -->
  <g clip-path="url(#above-spec)">
    <circle cx="164" cy="214" r="41" fill="none" stroke="${M}" stroke-width=".3" stroke-dasharray="2 1.4"/>
    <path d="M123 214 H205 M164 173 V255" stroke="${F}" stroke-width=".25"/>
  </g>
  <line x1="135" y1="185" x2="129" y2="179" stroke="${M}" stroke-width=".25"/>
  ${txt(128, 178, 'Ø 82', 'end', 1.9)}

  <!-- Dimension string above the specification strip -->
  <path d="M15 232 V240 M120 232 V240" stroke="${M}" stroke-width=".25"/>
  <line x1="15" y1="236" x2="120" y2="236" stroke="${L}" stroke-width=".3"/>
  <path d="M13.8 237.2 L16.2 234.8 M118.8 237.2 L121.2 234.8" stroke="${L}" stroke-width=".35"/>
  ${txt(67.5, 234.4, '18 000', 'middle', 2.1)}
  <path d="M128 236 l2.2 -3 h-4.4 z" fill="none" stroke="${L}" stroke-width=".28"/>
  ${txt(132, 235.2, '+0.00 FFL', 'start', 1.9)}
</svg>`;
})();

// --- Pages ------------------------------------------------------------------
const cover = `
<section class="page page--graphite cover">
  <div class="rules"></div>
  ${cadLayer}
  <div class="cover__top">
    <div class="lockup lockup--dark">
      <img src="${emblem('bone')}" alt="">
      <div><strong>ORJ</strong><small>Technical Services L.L.C</small></div>
    </div>
    <span class="mono mono--zinc">Company portfolio · ${new Date().getFullYear()}</span>
  </div>

  <div class="cover__body">
    <p class="eyebrow eyebrow--dark"><i></i>Technical manpower supply · Dubai &amp; UAE</p>
    <h1>Reliable Technical Manpower, Right on Time</h1>
    <p class="cover__lead">ORJ supplies fully coordinated, trade-tested technical crews for major construction and fit-out projects across the UAE. From MEP and HVAC to ELV and automation, we deploy specialists who execute from day one.</p>
  </div>

  <img class="cover__emblem" src="${emblem('bone-copper')}" alt="ORJ emblem">

  <dl class="cover__spec">
    <div><dt>Disciplines</dt><dd class="accent">${pad(serviceCategories.length)}</dd></div>
    <div><dt>Services</dt><dd>${servicesCount}</dd></div>
    <div><dt>Response target</dt><dd>&lt; 1 hr</dd></div>
    <div><dt>Coverage</dt><dd>UAE</dd></div>
    <div><dt>Established</dt><dd>${esc(company.established)}</dd></div>
  </dl>
  ${foot(1, true)}
</section>`;

const companyPage = `
<section class="page">
  ${head('01 — The company', 'ORJ / Portfolio')}
  <div class="grid-2 company">
    <div>
      <p class="eyebrow"><i></i>Our story</p>
      <h2>Technical Expertise, Deployed on Time.</h2>
      ${story.map((p, i) => `<p class="${i === 0 ? 'lead' : 'body'}">${esc(p)}</p>`).join('')}
    </div>
    <aside class="identity">
      <img src="${emblem()}" alt="ORJ emblem">
      <span class="arabic" lang="ar" dir="rtl">${esc(company.arabicName)}</span>
      <strong>${esc(company.name)}</strong>
      <small>Dubai · UAE · Est. ${esc(company.established)}</small>
      <dl>
        <div><dt>Trade licence</dt><dd>${esc(company.license)}</dd></div>
        <div><dt>Office</dt><dd>Twin Tower, Deira</dd></div>
      </dl>
    </aside>
  </div>

  <dl class="stats">
    <div><dd>${esc(company.established)}</dd><dt>Serving Dubai since</dt></div>
    <div><dd>${pad(serviceCategories.length)}</dd><dt>Technical disciplines</dt></div>
    <div><dd>24/7</dd><dt>Emergency support</dt></div>
    <div><dd>&lt; 1 hr</dd><dt>Response target</dt></div>
  </dl>

  <div class="subhead"><span class="mono">Why ORJ</span><span class="mono mono--zinc">Workmanship / accountability</span></div>
  <div class="grid-4 why">
    ${whyOrj.map(([t, b], i) => `<article class="${i === 0 ? 'first' : ''}"><span class="idx">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(b)}</p></article>`).join('')}
  </div>
  ${foot(2)}
</section>`;

const discipline = (c, i) => `
  <article class="disc">
    <div class="disc__top"><span class="idx">${pad(i + 1)}</span><span class="disc__count">${c.services.length} services</span></div>
    <h3>${esc(c.name)}</h3>
    <p class="disc__short">${esc(c.short)}</p>
    <ul>${c.services.map((s) => `<li>${esc(s.name)}</li>`).join('')}</ul>
  </article>`;

const servicesA = `
<section class="page">
  ${head('02 — Disciplines', `ORJ / ${serviceCategories.length} disciplines · ${servicesCount} services`)}
  <div class="svc-intro">
    <p class="eyebrow"><i></i>What we do</p>
    <h2>Twelve disciplines. One workforce you can call on.</h2>
    <p class="body">Contractors and builders call ORJ for trades that are ready to work — supplied, supervised and accountable from first site visit to final testing.</p>
  </div>
  <div class="disc-grid">${serviceCategories.slice(0, 6).map((c, i) => discipline(c, i)).join('')}</div>
  ${foot(3)}
</section>`;

const servicesB = `
<section class="page page--white">
  ${head('02 — Disciplines', 'Continued')}
  <div class="disc-grid disc-grid--full">${serviceCategories.slice(6).map((c, i) => discipline(c, i + 6)).join('')}</div>
  <div class="band band--cypress">
    <span class="mono mono--mist">Every discipline, one call</span>
    <strong>Crews supplied, supervised and accountable — from first site visit to final testing.</strong>
  </div>
  ${foot(4, false)}
</section>`;

const projectPage = (p, n, variant) => {
  const [hero, ...rest] = p.photos;
  const thumbs = rest.slice(0, variant === 'chamber' ? 4 : 5);
  return `
<section class="page${n % 2 ? '' : ' page--white'}">
  ${head(`03 — Recent work`, `Project ${pad(projects.indexOf(p) + 1)} / ${pad(projects.length)}`)}
  <div class="proj proj--${variant}">
    <figure class="proj__hero"><img src="${photo(hero.src)}" alt="${esc(hero.alt)}"><figcaption>${esc(hero.caption)}</figcaption></figure>
    <div class="proj__copy">
      <span class="tag">${esc(p.category)}</span>
      <h2>${esc(p.title)}</h2>
      <p class="body">${esc(p.description)}</p>
      <p class="mono mono--zinc scope-label">Scope delivered</p>
      <ul class="checks">${p.scope.map((s) => `<li>${esc(s)}</li>`).join('')}</ul>
    </div>
  </div>
  <div class="thumbs thumbs--${thumbs.length}">
    ${thumbs.map((ph, i) => `<figure><img src="${photo(ph.src)}" alt="${esc(ph.alt)}"><figcaption><b>${pad(i + 2)}</b> ${esc(ph.caption)}</figcaption></figure>`).join('')}
  </div>
  ${foot(n)}
</section>`;
};

const leadershipPage = `
<section class="page">
  ${head('04 — Leadership & standards', 'Accountable, by name')}
  <p class="eyebrow"><i></i>Behind ORJ</p>
  <h2>The person accountable for your job.</h2>
  <article class="leader">
    <img src="${photo(leader.photo)}" alt="${esc(leader.name)}">
    <div>
      <span class="idx">01</span>
      <h3>${esc(leader.name)}</h3>
      <span class="role">${esc(leader.role)}</span>
      <p>${esc(leader.principle)}</p>
    </div>
  </article>

  <div class="subhead"><span class="mono">What drives us</span><span class="mono mono--zinc">Our values</span></div>
  <div class="grid-3 values">
    ${values.map(([t, b], i) => `<article><span class="idx">${pad(i + 1)}</span><h3>${esc(t)}</h3><p>${esc(b)}</p></article>`).join('')}
  </div>

  <div class="standard">
    <div class="standard__head"><span class="mono mono--mist">Operating standard</span><h3>Licensed, insured and accountable.</h3></div>
    <dl>
      <div><dt>Dubai trade licence</dt><dd>No. ${esc(company.license)}</dd></div>
      <div><dt>Certified engineers</dt><dd>HVAC &amp; technical services</dd></div>
      <div><dt>24/7 support</dt><dd>Response under one hour</dd></div>
    </dl>
  </div>
  ${foot(7)}
</section>`;

const contactPage = `
<section class="page page--graphite back">
  <div class="rules"></div>
  ${head('05 — Contact', 'Start a request', true)}
  <p class="eyebrow eyebrow--dark"><i></i>Get in touch</p>
  <h2>Tell us the site, trade and schedule.</h2>

  <ol class="steps">
    <li><span>01</span><strong>Share the scope</strong><p>Site, discipline, timing and crew size — by phone, WhatsApp or email.</p></li>
    <li><span>02</span><strong>Crew confirmed</strong><p>We match trade-tested people to the programme and confirm in writing.</p></li>
    <li><span>03</span><strong>Deployed on site</strong><p>Specialists arrive ready to execute from day one, with one point of contact.</p></li>
  </ol>

  <div class="back__grid">
    <dl class="contact-list">
      <div><dt>Direct line</dt><dd>${esc(company.primaryPhone)}</dd></div>
      <div><dt>Second line</dt><dd>${esc(company.secondaryPhone)}</dd></div>
      <div><dt>Email</dt><dd>${esc(company.email)}</dd></div>
      <div><dt>Website</dt><dd>orjtech.com</dd></div>
      <div><dt>Office</dt><dd>${esc(company.address)}</dd></div>
      <div><dt>Hours</dt><dd>${esc(company.hours)}</dd></div>
    </dl>
    <figure class="map">
      <img src="${asset('/images/contact/office-map.jpg')}" alt="Map showing Deira Twin Towers">
      <figcaption><strong>Twin Tower · Deira</strong><span>12th Floor · Office No. 43</span></figcaption>
    </figure>
  </div>

  <div class="back__sign">
    <div class="lockup lockup--dark lockup--lg">
      <img src="${emblem('bone')}" alt="">
      <div><strong>ORJ</strong><small>Technical Services L.L.C</small></div>
    </div>
    <span class="arabic" lang="ar" dir="rtl">${esc(company.arabicName)}</span>
  </div>
  ${foot(8, true)}
</section>`;

// --- Document ---------------------------------------------------------------
const fonts = ['InstrumentSans-Regular:400', 'InstrumentSans-SemiBold:600', 'InstrumentSans-Bold:700']
  .map((f) => {
    const [file, w] = f.split(':');
    return `@font-face{font-family:"Instrument Sans";src:url("${asset('/fonts/' + file + '.woff2')}") format("woff2");font-weight:${w}}`;
  })
  .concat(
    ['GeistMono-Regular:400', 'GeistMono-Medium:500'].map((f) => {
      const [file, w] = f.split(':');
      return `@font-face{font-family:"Geist Mono";src:url("${asset('/fonts/' + file + '.woff2')}") format("woff2");font-weight:${w}}`;
    }),
  )
  .join('\n');

const css = readFileSync(resolve(root, 'brochure/brochure.css'), 'utf8');
const html = `<!doctype html>
<html lang="en"><head><meta charset="utf-8">
<title>ORJ Technical Services — Company Portfolio</title>
<style>${fonts}\n${css}</style></head>
<body>
${cover}
${companyPage}
${servicesA}
${servicesB}
${projectPage(projects[0], 5, 'chamber')}
${projectPage(projects[1], 6, 'fitout')}
${leadershipPage}
${contactPage}
</body></html>`;

const htmlPath = resolve(work, 'brochure.html');
writeFileSync(htmlPath, html);

const run = (args) => {
  const r = spawnSync(chrome, args, { encoding: 'utf8' });
  if (r.status !== 0) throw new Error(r.stderr || `chrome exited ${r.status}`);
};
const common = ['--headless=new', '--hide-scrollbars', '--allow-file-access-from-files', '--virtual-time-budget=6000'];

run([...common, '--no-pdf-header-footer', `--print-to-pdf=${outPdf}`, pathToFileURL(htmlPath).href]);

if (process.argv.includes('--preview')) {
  run([
    ...common,
    '--force-device-scale-factor=1',
    '--window-size=794,' + 1123 * TOTAL,
    `--screenshot=${resolve(work, 'preview.png')}`,
    pathToFileURL(htmlPath).href,
  ]);
}
console.log('Brochure written:', outPdf);
