export type ServiceItem = {
  name: string;
  description: string;
};

export type ServiceCategory = {
  id: string;
  name: string;
  short: string;
  icon: 'bolt' | 'droplet' | 'wind' | 'house' | 'shield' | 'wrench' | 'layers' | 'file';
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
  primaryPhone: '+971 50 574 0814',
  primaryPhoneHref: '+971505740814',
  secondaryPhone: '+971 50 768 2711',
  secondaryPhoneHref: '+971507682711',
  email: 'info@orjtechnicalservices.com',
  address: 'Twin Tower, 12th Floor, Office No. 43, Deira, Dubai, UAE',
  license: '1551741',
  established: '2014',
  hours: 'Open 24 hours, 7 days a week',
  whatsappUrl:
    'https://wa.me/971505740814?text=Hello%20ORJ%20Technical%20Services%2C%20I%20would%20like%20to%20enquire%20about%20',
};

export const serviceCategories: ServiceCategory[] = [
  {
    id: 'electrical-power',
    name: 'Electrical & Power',
    short: 'Power systems engineered, installed and tested.',
    icon: 'bolt',
    accent: '#236a4f',
    services: [
      {
        name: 'Electrical Installation & Wiring',
        description:
          'New circuits, rewiring and dedicated supplies for heavy equipment. Cable sizing and load calculations done properly.',
      },
      {
        name: 'Distribution Board Works',
        description:
          'New boards, upgrades, breaker changes, load balancing across phases, correct labelling and schedules.',
      },
      {
        name: 'Lighting Installation',
        description:
          'Indoor, outdoor and landscape lighting. LED upgrades, dimming and controls.',
      },
      {
        name: 'Testing & Certification',
        description:
          'Insulation resistance, earth continuity, loop impedance and RCD testing, with written results you can keep.',
      },
    ],
  },
  {
    id: 'plumbing-drainage',
    name: 'Plumbing & Drainage',
    short: 'Reliable water, waste and sanitary systems.',
    icon: 'droplet',
    accent: '#4f8867',
    services: [
      {
        name: 'Water Supply Installation',
        description:
          'Cold and hot water pipework, valves, filters and pressure systems using potable-approved materials.',
      },
      {
        name: 'Drainage & Waste Systems',
        description:
          'HDPE and uPVC waste, traps and floor drains, including F&B specification work for commercial kitchens.',
      },
      {
        name: 'Taps, Mixers & Sanitaryware',
        description:
          'Supply and installation of taps, mixers, showers, WCs, basins and water heaters. Replacing worn or leaking fittings and re-piping where needed.',
      },
      {
        name: 'Leak Detection & Repair',
        description:
          'Tracing hidden leaks, repairing the cause, and making the finishes good afterwards.',
      },
    ],
  },
  {
    id: 'air-conditioning-ventilation',
    name: 'Air Conditioning & Ventilation',
    short: 'Cooling, extraction and balanced airflow.',
    icon: 'wind',
    accent: '#7d9a89',
    services: [
      {
        name: 'Air Conditioning',
        description:
          'Supply, installation, servicing and repair of split, ducted and VRF systems.',
      },
      {
        name: 'Kitchen & Extract Ventilation',
        description:
          'Extract hoods, ducting, fans and air balancing for kitchens and plant rooms.',
      },
    ],
  },
  {
    id: 'smart-home-automation',
    name: 'Smart Home & Automation',
    short: 'Connected comfort, access and protection.',
    icon: 'house',
    accent: '#3d7b5b',
    services: [
      {
        name: 'Home Automation',
        description:
          'Lighting, climate, curtains and access controlled from your phone or a wall panel. We can integrate with what you already have.',
      },
      {
        name: 'Automatic Curtains & Blinds',
        description:
          'Motorised tracks with remote, app or scheduled control. Quiet operation, tidy cabling, linked to your automation system.',
      },
      {
        name: 'Automatic Garage Doors',
        description:
          'Motorised doors with safety sensors that stop on obstruction. Remote, keypad and phone access.',
      },
      {
        name: 'Door & Window Sensors',
        description:
          'Magnetic contacts that tell you the moment a door or window opens. Alerts straight to your phone, and can trigger lights or alarms.',
      },
      {
        name: 'House Control Sensors',
        description:
          'Motion, presence, temperature, humidity, water leak and smoke sensors. Lights that come on as you walk in, and a warning before a small problem becomes a big one.',
      },
    ],
  },
  {
    id: 'security-access',
    name: 'Security & Access',
    short: 'Visibility and controlled entry, on site or remote.',
    icon: 'shield',
    accent: '#717776',
    services: [
      {
        name: 'CCTV Cameras',
        description:
          'Indoor and outdoor cameras with night vision and recording. Watch live on your phone from anywhere. We handle cabling, mounting, recorder and setup.',
      },
      {
        name: 'Access Control & Intercom',
        description:
          'Video intercom, keypad and card entry, and gate automation.',
      },
    ],
  },
  {
    id: 'specialist-equipment',
    name: 'Specialist Equipment Installation',
    short: 'Complex equipment taken from crate to commissioned.',
    icon: 'wrench',
    accent: '#0f5b45',
    services: [
      {
        name: 'Imported & Specialist Equipment',
        description:
          'Assembly, hardwiring, testing and commissioning of equipment that arrives without an installation team. Wellness and therapy chambers, saunas, gym plant.',
      },
      {
        name: 'Commercial Kitchen Equipment',
        description:
          'Positioning and connection of water, drainage and power to catering equipment, to F&B specification.',
      },
    ],
  },
  {
    id: 'ceilings-finishes-fitout',
    name: 'Ceilings, Finishes & Fit-Out',
    short: 'Coordinated interiors, finishes and making good.',
    icon: 'layers',
    accent: '#8b918f',
    services: [
      {
        name: 'Gypsum Ceilings & Partitions',
        description:
          'Suspended ceilings, bulkheads, coves and partition walls. We cut in for lights, AC grilles and speakers, then tape, skim and paint to a finished surface.',
      },
      {
        name: 'Epoxy Resin Flooring',
        description:
          'Seamless resin floors for garages, kitchens, plant rooms and terraces. Hard wearing, chemical and slip resistant, easy to clean.',
      },
      {
        name: 'Builders Work & Making Good',
        description:
          'Core drilling, penetrations, fire-stopping, joinery adjustment and reinstatement of finishes.',
      },
    ],
  },
  {
    id: 'documentation-support',
    name: 'Documentation & Support',
    short: 'Drawings, maintenance and qualified manpower.',
    icon: 'file',
    accent: '#59615e',
    services: [
      {
        name: 'Shop Drawings & Submittals',
        description:
          'Installation drawings, material approval requests and method statements prepared for consultant and authority approval.',
      },
      {
        name: 'Maintenance Contracts',
        description:
          'Scheduled preventive maintenance for villas and commercial premises, with call-out cover.',
      },
      {
        name: 'Manpower Supply',
        description:
          'Skilled technicians and helpers supplied daily, monthly or by project.',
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
