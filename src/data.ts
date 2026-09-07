export type ServiceItem = {
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  short: string;
  icon:
    | 'wind'
    | 'cog'
    | 'droplet'
    | 'grid'
    | 'hammer'
    | 'shapes'
    | 'roller'
    | 'layers'
    | 'bolt'
    | 'wrench'
    | 'brush'
    | 'spray';
  accent: string;
  services: ServiceItem[];
};

export type ProjectPhoto = {
  src: string;
  alt: string;
  caption: string;
};

export type Project = {
  id: string;
  category: 'Specialist equipment' | 'Fit-out & tiling';
  title: string;
  description: string;
  scope: string[];
  photos: ProjectPhoto[];
  videos?: number;
};

export const company = {
  name: 'ORJ Technical Services L.L.C',
  arabicName: 'أوآرجي للخدمات الفنية ذ.م.م',
  primaryPhone: '+971 50 768 2711',
  primaryPhoneHref: '+971507682711',
  secondaryPhone: '+971 50 819 6366',
  secondaryPhoneHref: '+971508196366',
  email: 'info@orjtech.com',
  address: 'Twin Tower, 12th Floor, Office No. 43, Deira, Dubai, UAE',
  license: '1551741',
  established: '2014',
  hours: 'Open 24 hours, 7 days a week',
  mapUrl: 'https://maps.app.goo.gl/NAo6ZUqevyApTe21A',
  whatsappUrl:
    'https://wa.me/971507682711?text=Hello%20ORJ%20Technical%20Services%2C%20I%20would%20like%20to%20enquire%20about%20',
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'hvac-climate-control',
    name: 'HVAC & Climate Control',
    short: 'Cooling installed, balanced and kept running.',
    icon: 'wind',
    accent: '#14453A',
    services: [
      {
        name: 'Air conditioning installation, retrofitting, and split/VRF commissioning',
        description:
          'New split and VRF systems installed and commissioned, existing plant retrofitted, refrigerant charged and airflow balanced before handover.',
      },
      {
        name: 'Duct fabrication, hygiene sanitization, and HEPA filter replacement',
        description:
          'Ductwork fabricated to drawing, cleaned and sanitised to hygiene standards, with HEPA and primary filters replaced on schedule.',
      },
      {
        name: 'Annual Maintenance Contracts (AMC) and emergency cooling repairs',
        description:
          'Planned preventive visits under contract, plus an emergency line for cooling failures with a response target under one hour.',
      },
    ],
  },
  {
    id: 'electromechanical-mep',
    name: 'Electromechanical (MEP) Engineering',
    short: 'Pumps, plant rooms and control panels.',
    icon: 'cog',
    accent: '#14453A',
    services: [
      {
        name: 'Water booster pump, transfer pump, and motor servicing',
        description:
          'Booster and transfer sets stripped, serviced and re-commissioned. Motors tested for insulation, current draw and alignment.',
      },
      {
        name: 'Central plant room maintenance and equipment overhauls',
        description:
          'Scheduled plant room maintenance and full equipment overhauls, with readings recorded and handed over in writing.',
      },
      {
        name: 'Low-voltage control panel integration and automation wiring',
        description:
          'LV control panels built, integrated and wired for automation, with correct labelling, schedules and functional testing.',
      },
    ],
  },
  {
    id: 'plumbing-drainage',
    name: 'Plumbing & Drainage Systems',
    short: 'Water in, waste out, properly routed.',
    icon: 'droplet',
    accent: '#14453A',
    services: [
      {
        name: 'Water supply network design with PPR/PEX piping',
        description:
          'Supply networks designed and installed in PPR and PEX, pressure tested and flushed before the system is signed off.',
      },
      {
        name: 'Premium sanitaryware and luxury bathroom fixture installation',
        description:
          'High-end sanitaryware and fixtures set out, installed and sealed to the finish level the specification calls for.',
      },
      {
        name: 'Drainage lines, soil stacks, and grease trap connectivity',
        description:
          'Drainage runs, soil stacks and grease trap connections installed to correct falls, with access maintained for cleaning.',
      },
    ],
  },
  {
    id: 'tiling-surface-cladding',
    name: 'Tiling & Surface Cladding',
    short: 'Large-format, stone and waterproofed substrates.',
    icon: 'grid',
    accent: '#14453A',
    services: [
      {
        name: 'Large-format porcelain, ceramic, and mosaic installation',
        description:
          'Large-format porcelain, ceramic and mosaic laid to a set-out drawing, with levelling clips and consistent joint widths.',
      },
      {
        name: 'Natural marble, granite, and terrazzo floor laying',
        description:
          'Natural stone and terrazzo floors laid, shade-matched across batches, then ground and polished as required.',
      },
      {
        name: 'Substrate waterproofing membrane application and epoxy grouting',
        description:
          'Waterproofing membranes applied and flood tested before tiling, finished with epoxy grout in wet and high-traffic areas.',
      },
    ],
  },
  {
    id: 'carpentry-joinery',
    name: 'Carpentry & Architectural Joinery',
    short: 'Flooring, bespoke units and fire-rated doors.',
    icon: 'hammer',
    accent: '#14453A',
    services: [
      {
        name: 'Engineered wood, solid parquet, and exterior WPC decking',
        description:
          'Engineered and solid timber floors laid with correct expansion allowance, plus exterior WPC decking on ventilated subframes.',
      },
      {
        name: 'Custom wardrobe, vanity, and modular kitchen manufacturing',
        description:
          'Wardrobes, vanities and modular kitchens manufactured to site dimensions, then installed, aligned and adjusted.',
      },
      {
        name: 'Fire-rated wooden door, jamb, and architrave fitting',
        description:
          'Fire-rated door sets fitted with the correct jambs, architraves, intumescent seals and certified ironmongery.',
      },
    ],
  },
  {
    id: 'ornamentation-cnc',
    name: 'Architectural Ornamentation & CNC Works',
    short: 'Panels, Mashrabiya screens and precision cutting.',
    icon: 'shapes',
    accent: '#14453A',
    services: [
      {
        name: 'Decorative 3D wall panel and custom Mashrabiya screen fabrication',
        description:
          'Decorative 3D panels and custom Mashrabiya screens fabricated from drawings and fixed to a concealed support system.',
      },
      {
        name: 'GRC, GRP, and gypsum relief molding for classic facades',
        description:
          'GRC, GRP and gypsum relief mouldings produced and installed for classical facades and interior feature work.',
      },
      {
        name: 'Precision laser and CNC engraving on wood, metal, and acrylic',
        description:
          'Laser and CNC cutting and engraving on wood, metal and acrylic, worked from supplied vector artwork.',
      },
    ],
  },
  {
    id: 'wallcoverings-finishes',
    name: 'Wallcoverings & Finishes',
    short: 'Wallpaper, murals and acoustic panelling.',
    icon: 'roller',
    accent: '#14453A',
    services: [
      {
        name: 'High-end vinyl, silk, and textured wallpaper hanging',
        description:
          'Vinyl, silk and textured wallcoverings hung with pattern matched across drops and seams kept tight and flat.',
      },
      {
        name: 'Custom panoramic mural and acoustic wall panel installation',
        description:
          'Panoramic murals printed to wall dimensions and installed, plus acoustic panels fixed for sound control.',
      },
      {
        name: 'Wall substrate preparation, smoothing, and old covering removal',
        description:
          'Old coverings stripped, substrates repaired, filled and smoothed, then primed ready for the new finish.',
      },
    ],
  },
  {
    id: 'ceilings-partitions',
    name: 'False Ceilings & Drywall Partitions',
    short: 'Gypsum ceilings, grids and rated partitions.',
    icon: 'layers',
    accent: '#14453A',
    services: [
      {
        name: 'Decorative gypsum board ceilings with integrated cove lighting',
        description:
          'Gypsum ceilings built with coves, bulkheads and integrated lighting details, set out level and finished ready for paint.',
      },
      {
        name: 'Acoustic grid systems, metal baffles, and ceiling tiles',
        description:
          'Acoustic grid ceilings, metal baffles and tiles installed with services coordinated into the grid.',
      },
      {
        name: 'Fire-rated drywall partitions and demountable commercial dividers',
        description:
          'Fire-rated drywall partitions built to the required rating, plus demountable dividers for commercial layouts.',
      },
    ],
  },
  {
    id: 'electrical-lighting',
    name: 'Electrical Maintenance & Lighting',
    short: 'Boards, lighting and fault finding.',
    icon: 'bolt',
    accent: '#14453A',
    services: [
      {
        name: 'Distribution Board (DB) dressing, breaker upgrades, and load balancing',
        description:
          'Distribution boards dressed and labelled, breakers upgraded and load balanced across phases with schedules issued.',
      },
      {
        name: 'Architectural LED strips, track systems, and smart lighting controls',
        description:
          'Architectural LED strips, track systems and smart controls installed, addressed and scene-set on handover.',
      },
      {
        name: 'Short-circuit diagnostics, cable repairs, and power outlet additions',
        description:
          'Faults traced and cleared, damaged cabling repaired, and additional outlets and circuits added and tested.',
      },
    ],
  },
  {
    id: 'sanitary-pipe-rehabilitation',
    name: 'Sanitary & Pipe Rehabilitation',
    short: 'Leak detection, jetting and valve renewal.',
    icon: 'wrench',
    accent: '#14453A',
    services: [
      {
        name: 'Acoustic leak detection and concealed water line repairs',
        description:
          'Concealed leaks located acoustically to limit opening up, then repaired and the finish made good.',
      },
      {
        name: 'High-pressure drain jetting and root/blockage clearance',
        description:
          'Drains cleared by high-pressure jetting, including root ingress and hard blockages, with lines proven after.',
      },
      {
        name: 'Pressure-reducing valve (PRV), mixer, and flush system replacements',
        description:
          'PRVs, mixers and flush systems replaced and set to the correct working pressure.',
      },
    ],
  },
  {
    id: 'plastering-rendering',
    name: 'Plastering & Rendering',
    short: 'Internal plaster, external render, microcement.',
    icon: 'brush',
    accent: '#14453A',
    services: [
      {
        name: 'Interior cement-sand plastering and multi-coat putty finishing',
        description:
          'Internal cement-sand plaster applied to line and level, then multi-coat putty rubbed down to a paint-ready finish.',
      },
      {
        name: 'Exterior weather-resistant acrylic and monocouche rendering',
        description:
          'External acrylic and monocouche renders applied for weather resistance, with beads and movement joints set out.',
      },
      {
        name: 'Seamless microcement and decorative lime-plaster wall treatments',
        description:
          'Seamless microcement and decorative lime-plaster treatments applied by hand and sealed for durability.',
      },
    ],
  },
  {
    id: 'facilities-deep-cleaning',
    name: 'Facilities & Deep Cleaning',
    short: 'Handover cleaning, facades and stone care.',
    icon: 'spray',
    accent: '#14453A',
    services: [
      {
        name: 'Post-construction handover cleaning and debris clearing',
        description:
          'Full post-construction clean and debris clearance, taking the unit from builders finish to handover condition.',
      },
      {
        name: 'External glass facade and window washing via cradle or rope access',
        description:
          'External glass and facades washed by cradle or rope access, using trained operatives and the correct permits.',
      },
      {
        name: 'Diamond-pad marble crystallization, polishing, and stone sealing',
        description:
          'Marble crystallised and polished with diamond pads, then sealed to hold the finish under traffic.',
      },
    ],
  },
];

export const projects: Project[] = [
  {
    id: 'red-light-therapy-chamber',
    category: 'Specialist equipment',
    title: 'Red light therapy chamber',
    description:
      'The chamber arrived crated and without an installation team. We assembled it, ran a dedicated supply, connected the control panels and extract fan, then tested and commissioned the unit.',
    scope: [
      'Uncrating, positioning and full mechanical assembly',
      'Dedicated electrical supply, isolator and load check',
      'Control panel and extract fan wiring',
      'Lamp array, LED and touchscreen commissioning',
      'Function testing and client handover',
    ],
    photos: [
      {
        src: '/images/installations/chamber-open-doors.webp',
        alt: 'Assembled therapy chamber with both doors open, showing the internal lamp array and floor plate',
        caption: 'Chamber assembled and levelled, doors hung and aligned, lamp array seated.',
      },
      {
        src: '/images/installations/chamber-front-elevation.webp',
        alt: 'Front elevation of the assembled therapy chamber with the perimeter LED lit',
        caption: 'Perimeter LED and canopy powered up on the dedicated supply.',
      },
      {
        src: '/images/installations/chamber-interior-panel.webp',
        alt: 'Interior of the therapy chamber showing lamp panels, handrails and the ceiling extract fan',
        caption: 'Internal lamp panels, handrails and ceiling extract fan installed and secured.',
      },
      {
        src: '/images/installations/chamber-controls-fan.webp',
        alt: 'Close view of the chamber ceiling with twin touchscreen controllers and extract fan wired in',
        caption: 'Twin touchscreen controllers wired, addressed and reading live; extract fan commissioned.',
      },
      {
        src: '/images/installations/chamber-commissioned.webp',
        alt: 'Therapy chamber running in a darkened room with the red light signature illuminated',
        caption: 'Commissioned and handed over; full red light cycle running on the finished installation.',
      },
    ],
  },
  {
    id: 'apartment-fit-out-tiling',
    category: 'Fit-out & tiling',
    title: 'Apartment fit-out and tiling',
    description:
      'A high-rise apartment taken from bare shell to finished surfaces. Wet areas waterproofed and tiled, services first-fixed, partitions built, then large-format floors laid and protected until handover.',
    scope: [
      'Large-format floor and wall tiling',
      'Wet area waterproofing and tiling',
      'Partition walls, bulkheads and ceiling works',
      'First-fix pipework, conduit and containment',
      'Making good and floor protection until handover',
    ],
    videos: 2,
    photos: [
      {
        src: '/images/fit-out/floor-tiling-in-progress.webp',
        alt: 'Technicians laying large-format floor tiles across a bare apartment living area',
        caption: 'Large-format floor tiling in progress across the living area.',
      },
      {
        src: '/images/fit-out/tiling-large-format-laying.webp',
        alt: 'Technician bedding a large-format floor tile and setting levelling clips',
        caption: 'Tiles set out from a centre line and bedded with levelling clips.',
      },
      {
        src: '/images/fit-out/floor-tiling-levelling-clips.webp',
        alt: 'Floor tiles held flat by levelling clips while the adhesive cures',
        caption: 'Levelling clips holding the tiles flat while the adhesive cures.',
      },
      {
        src: '/images/fit-out/wet-area-tiled-walls.webp',
        alt: 'Wet area with walls fully tiled and the floor waterproofing membrane still exposed',
        caption: 'Wet area walls tiled out over the waterproofing membrane.',
      },
      {
        src: '/images/fit-out/wet-area-first-fix.webp',
        alt: 'Wet area showing first-fix pipework and conduit at high level with tiled walls',
        caption: 'First-fix pipework and conduit terminated ready for second fix.',
      },
      {
        src: '/images/fit-out/wet-area-services-overhead.webp',
        alt: 'Overhead ductwork and pipework run above a tiled wet area before the ceiling closes',
        caption: 'Ductwork and pipework run at high level before the ceiling closes.',
      },
      {
        src: '/images/fit-out/wall-preparation.webp',
        alt: 'Technician preparing and making good a wall surface before finishes',
        caption: 'Walls prepared and made good ahead of finishes.',
      },
      {
        src: '/images/fit-out/corridor-floor-protection.webp',
        alt: 'Corridor with partition walls built and protective sheeting taped over the finished floor',
        caption: 'Partitions built and the finished floor protected while works continue.',
      },
      {
        src: '/images/fit-out/access-tower-ceiling-works.webp',
        alt: 'Mobile access tower set up in a tiled room for high-level ceiling works',
        caption: 'Access tower in position for ceiling and high-level works.',
      },
      {
        src: '/images/fit-out/kitchen-recess-tiled.webp',
        alt: 'Tiled kitchen recess with services capped and left ready for appliance connection',
        caption: 'Kitchen recess tiled, services capped and ready for appliance connection.',
      },
      {
        src: '/images/fit-out/room-floor-complete.webp',
        alt: 'Room with large-format floor tiling complete and grouted',
        caption: 'Floor tiling complete and grouted, ready for handover.',
      },
    ],
  },
];

export const allServices = serviceCategories.flatMap((category) =>
  category.services.map((service) => ({ ...service, category: category.name })),
);
