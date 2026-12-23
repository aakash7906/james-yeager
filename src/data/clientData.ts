import type { FaqItem, ProjectItem, ServiceItem } from '@/types'

export const BUSINESS_INFO = {
  name: 'James Yeager DBA',
  shortName: 'JAMES YEAGER',
  tagline: 'Remodeling & Outdoor',
  founded: '1990',
  phoneDisplay: '(205) 907-1749',
  phoneHref: 'tel:2059071749',
  smsHref: 'sms:2059071749',
  email: 'jamesfyeager@gmail.com',
  emailHref: 'mailto:jamesfyeager@gmail.com',
  location: 'Cumming, Georgia 30028',
  serviceAreaSummary: 'Serving Cumming, Alpharetta, & North Atlanta',
  serviceAreas: [
    'Cumming',
    'Alpharetta',
    'Roswell',
    'Johns Creek',
    'Milton',
    'Sandy Springs',
    'Gainesville',
  ],
  mapsUrl: 'https://maps.app.goo.gl/3eaEx5DMPD1BHxBX9',
  logoUrl: 'https://jamesyeagerdba.com/wp-content/uploads/2026/11/logo5.png',
  affiliates: ['Better Business Bureau', 'Home Depot', "Angie's List"],
  hours: [
    { days: 'Mon – Fri', time: '8:00 AM – 5:00 PM' },
    { days: 'Sat', time: '8:00 AM – 12:00 PM' },
    { days: 'Sun', time: 'Closed' },
  ],
  guarantee:
    'We keep the work area as clean as possible while you are living in the home, and we communicate clearly about what is happening each day. We do not leave until the job is done and you are happy with how it turned out.',
} as const

export const SERVICES: ServiceItem[] = [
  {
    slug: 'kitchen',
    title: 'Custom Kitchens',
    shortTitle: 'Kitchen',
    category: 'Kitchen',
    tag: 'Renovations & Millwork',
    headline: 'Kitchen Remodeling in North Atlanta',
    summary:
      'From first measurement to the last cabinet pull—custom or stock cabinets, layout updates, tile, and flooring.',
    description: [
      'A kitchen remodel is one of the biggest projects you will take on in your home, and it deserves a contractor who will see it through from the first measurement to the last cabinet pull.',
      'Some homeowners want new cabinets in the same footprint. Others want a full kitchen remodel with new flooring, tile, and fixtures. Either way, we start with how you use the room every day, then build a plan around your cooking, your storage, and your budget.',
    ],
    highlights: [
      'Full design & kitchen cabinet installation',
      'Hardware layout, plumbing & electrical coordination',
      'Tile backsplashes & durable kitchen flooring',
      'Owner-operated single point of contact',
    ],
    options: [
      {
        id: 'kitchen-cabinets',
        label: 'Cabinet Design & Installation',
        description: 'Custom or stock cabinet lines with soft-close hardware.',
      },
      {
        id: 'kitchen-full',
        label: 'Full Kitchen Remodel',
        description: 'Cabinets, countertops, tile backsplash, flooring & fixtures.',
      },
      {
        id: 'kitchen-backsplash',
        label: 'Backsplash & Tile',
        description: 'Subway, mosaic, or natural stone backsplash installation.',
      },
    ],
    heroImage: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg',
    gallery: [
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/367.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/621.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/655.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/657.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/658.jpg',
    ],
    serviceAreaNote: 'Serving Alpharetta, Cumming & North Atlanta',
  },
  {
    slug: 'bathrooms',
    title: 'Bathrooms & Spa',
    shortTitle: 'Bath',
    category: 'Bath',
    tag: 'Vanities & Tile Showers',
    headline: 'Bathroom Remodeling & Custom Vanities',
    summary:
      'Custom or pre-made vanities, Kohler & Brizo fixtures, moisture-resistant shower surrounds, and heated tile floors.',
    description: [
      'A bathroom gets used every single day, so small problems like a cramped vanity, a dated faucet, or worn tile wear on you quickly. We help homeowners create a room that looks better and works better.',
      'Some bathrooms need a refresh with a new vanity and fixtures. Others need a full remodel with tile, flooring, and lighting. We will tell you honestly which approach makes sense for your space and your budget.',
    ],
    highlights: [
      'Custom & pre-made vanity installations',
      'Moisture-resistant tile backer board framing',
      'Walk-in shower & tub surrounds',
      'Fixture upgrades (Kohler, Brizo, Waterworks & more)',
    ],
    options: [
      {
        id: 'bath-full',
        label: 'Full Bathroom Overhaul',
        description: 'Complete tear-out, waterproofing, tile, vanity & lighting.',
      },
      {
        id: 'bath-vanity',
        label: 'Vanity & Fixture Refresh',
        description: 'New vanity, countertop, sink, mirror & updated plumbing fixtures.',
      },
      {
        id: 'bath-shower',
        label: 'Walk-In Tile Shower',
        description: 'Custom shower pan, niche framing & porcelain or stone tile.',
      },
    ],
    heroImage: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/269.jpg',
    gallery: [
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/269.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/620.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/267.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/265.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/266.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/622.jpg',
    ],
    serviceAreaNote: 'Serving Roswell, Cumming & North Atlanta',
  },
  {
    slug: 'flooring-tile',
    title: 'Flooring & Bespoke Tile',
    shortTitle: 'Flooring & Tile',
    category: 'Flooring & Tile',
    tag: 'Residential & Commercial',
    headline: 'Flooring & Tile Installation Since 1990',
    summary:
      'LVP, hardwood, carpet, porcelain, ceramic, and natural stone tile installed with careful subfloor prep.',
    description: [
      'Flooring is where James Yeager DBA got its start in 1990. Whether you are updating one bedroom, a whole home, or an office or retail space, we bring the same attention to subfloor prep, layout, and finish.',
      'We recommend materials based on the traffic the space actually gets—not just what looks good in a showroom. Good tile and flooring depend on careful preparation and a steady hand.',
    ],
    highlights: [
      'Luxury Vinyl Plank (LVP) & hardwood installation',
      'Commercial & residential carpet installation',
      'Porcelain, ceramic & natural stone (marble, slate, granite)',
      'Kitchen backsplashes, entries & laundry rooms',
    ],
    options: [
      {
        id: 'floor-lvp',
        label: 'Luxury Vinyl Plank (LVP)',
        description: 'Waterproof, durable planks ideal for high-traffic rooms.',
      },
      {
        id: 'floor-tile',
        label: 'Porcelain & Stone Tile',
        description: 'Precision-leveled floor, wall, and backsplash tile.',
      },
      {
        id: 'floor-carpet',
        label: 'Residential & Commercial Carpet',
        description: 'Comfortable, heavy-duty carpet with clean seam work.',
      },
    ],
    heroImage: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/668.jpg',
    gallery: [
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/668.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/572.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/581.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/584.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/271.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/272.jpg',
    ],
    serviceAreaNote: 'Serving Johns Creek, Sandy Springs & North Atlanta',
  },
  {
    slug: 'outdoor-living',
    title: 'Outdoor Spaces & Retaining Walls',
    shortTitle: 'Outdoor Living',
    category: 'Outdoor',
    tag: 'Belgard Pavers & Walls',
    headline: 'Paver Patios, Outdoor Living & Retaining Walls',
    summary:
      'Custom Belgard paver patios, fire pits, outdoor dining layouts, and timber or knee retaining walls.',
    description: [
      'Every outdoor living space starts with a conversation about how you want to use it—a large dining table, a fire feature with lounge seating, or a cooking area that flows to the back door.',
      'We also build timber retaining walls and knee walls to hold sloped North Atlanta soil in place, prevent washouts, and turn uneven yards into usable outdoor living space.',
    ],
    highlights: [
      'Belgard paver patios in classic & contemporary patterns',
      'Fire pit seating areas & outdoor kitchen pads',
      'Timber retaining walls & stone knee walls',
      'Proper base compaction & drainage grading',
    ],
    options: [
      {
        id: 'outdoor-patio',
        label: 'Belgard Paver Patio',
        description: 'Custom patterns, borders, and integrated seating areas.',
      },
      {
        id: 'outdoor-wall',
        label: 'Retaining Wall Construction',
        description: 'Timber or masonry knee walls engineered for sloped yards.',
      },
      {
        id: 'outdoor-fire',
        label: 'Fire Feature & Lounge Area',
        description: 'Built-in fire pit with curved paver or stone seating.',
      },
    ],
    heroImage: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg',
    gallery: [
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/127.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/195.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/561.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/495.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/396.jpg',
    ],
    serviceAreaNote: 'Serving Cumming, Johns Creek & North Atlanta',
  },
  {
    slug: 'masonry-fireplaces',
    title: 'Masonry & Fireplaces',
    shortTitle: 'Stone & Fireplaces',
    category: 'Stone & Masonry',
    tag: 'Stone Steps & Hearths',
    headline: 'Stone Masonry, Steps & Fireplace Makeovers',
    summary:
      'Natural stone steps, walkways, fireplace hearths, and custom mantel makeovers built to last.',
    description: [
      'A well-built set of stone steps makes a sloped yard safer, gives your landscape structure, and adds natural character that only real stone can provide.',
      'Inside the home, our fireplace, hearth, and mantel makeovers transform dated brick or builder-grade surrounds into a warm focal point with stacked stone, tile, or custom woodwork.',
    ],
    highlights: [
      'Natural stone steps & garden walkways',
      'Fireplace surround, hearth & mantel makeovers',
      'Stacked stone & brick veneer finishes',
      'Integrated landscape & hardscape tie-ins',
    ],
    options: [
      {
        id: 'masonry-fireplace',
        label: 'Fireplace & Mantel Makeover',
        description: 'Stone or tile surround, updated hearth & custom mantel.',
      },
      {
        id: 'masonry-steps',
        label: 'Natural Stone Steps',
        description: 'Safe, level stone risers connecting patios and entries.',
      },
      {
        id: 'masonry-concrete',
        label: 'Stone & Concrete Work',
        description: 'Walkways, pads, and custom exterior masonry.',
      },
    ],
    heroImage: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/553.jpg',
    gallery: [
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/553.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/554.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/654.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/163.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/538.jpg',
      'https://jamesyeagerdba.com/wp-content/uploads/2026/10/540.jpg',
    ],
    serviceAreaNote: 'Serving Milton, Alpharetta & North Atlanta',
  },
]

export const FEATURED_PROJECTS: ProjectItem[] = [
  {
    id: 'proj-kitchen-1',
    title: 'Modern Kitchen Remodel',
    category: 'Kitchen',
    badge: 'Remodel',
    location: 'Alpharetta, GA',
    summary: 'Custom cabinetry, island layout & tile backsplash.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg',
    serviceSlug: 'kitchen',
    rating: '4.9',
    reviewLabel: "Angie's List & BBB",
  },
  {
    id: 'proj-patio-1',
    title: 'Belgard Paver Patio',
    category: 'Outdoor',
    badge: 'Hardscape',
    location: 'Cumming, GA',
    summary: 'Curved stone seating wall & custom fire pit.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg',
    serviceSlug: 'outdoor-living',
    rating: '4.9',
    reviewLabel: 'Outdoor Living',
  },
  {
    id: 'proj-bath-1',
    title: 'Spa Bath & Tile Shower',
    category: 'Bath',
    badge: 'Bathroom',
    location: 'Roswell, GA',
    summary: 'Custom vanity, Kohler fixtures & porcelain tile.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/269.jpg',
    serviceSlug: 'bathrooms',
    rating: '5.0',
    reviewLabel: 'Full Overhaul',
  },
  {
    id: 'proj-fireplace-1',
    title: 'Stone Fireplace Makeover',
    category: 'Stone & Masonry',
    badge: 'Masonry',
    location: 'Milton, GA',
    summary: 'Stacked stone surround & custom timber mantel.',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/553.jpg',
    serviceSlug: 'masonry-fireplaces',
    rating: '4.9',
    reviewLabel: 'Interior Masonry',
  },
]

export const GALLERY_ITEMS = [
  {
    id: 'gal-1',
    title: 'Custom Kitchen Cabinetry',
    category: 'Kitchen' as const,
    location: 'Alpharetta, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/268-2.jpg',
  },
  {
    id: 'gal-2',
    title: 'Island & Backsplash Finish',
    category: 'Kitchen' as const,
    location: 'Cumming, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/367.jpg',
  },
  {
    id: 'gal-3',
    title: 'Walk-In Tile Shower & Vanity',
    category: 'Bath' as const,
    location: 'Roswell, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/269.jpg',
  },
  {
    id: 'gal-4',
    title: 'Double Vanity Remodel',
    category: 'Bath' as const,
    location: 'Johns Creek, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/620.jpg',
  },
  {
    id: 'gal-5',
    title: 'Hardwood & LVP Flooring',
    category: 'Flooring & Tile' as const,
    location: 'Johns Creek, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/668.jpg',
  },
  {
    id: 'gal-6',
    title: 'Custom Porcelain Tile',
    category: 'Flooring & Tile' as const,
    location: 'Sandy Springs, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/584.jpg',
  },
  {
    id: 'gal-7',
    title: 'Belgard Paver Patio & Fire Pit',
    category: 'Outdoor' as const,
    location: 'Cumming, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/129.jpg',
  },
  {
    id: 'gal-8',
    title: 'Outdoor Seating & Hardscape',
    category: 'Outdoor' as const,
    location: 'Cumming, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/561.jpg',
  },
  {
    id: 'gal-9',
    title: 'Timber Retaining Wall',
    category: 'Outdoor' as const,
    location: 'Johns Creek, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/495.jpg',
  },
  {
    id: 'gal-10',
    title: 'Stacked Stone Fireplace',
    category: 'Stone & Masonry' as const,
    location: 'Milton, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/553.jpg',
  },
  {
    id: 'gal-11',
    title: 'Natural Stone Steps',
    category: 'Stone & Masonry' as const,
    location: 'Alpharetta, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/163.jpg',
  },
  {
    id: 'gal-12',
    title: 'Stone Hearth & Mantel',
    category: 'Stone & Masonry' as const,
    location: 'Milton, GA',
    image: 'https://jamesyeagerdba.com/wp-content/uploads/2026/10/554.jpg',
  },
]

export const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'faq-1',
    group: 'Free Estimates & Getting Started',
    question: 'What services does James Yeager DBA offer?',
    answer:
      'James Yeager DBA handles projects inside and outside the home. Indoor work includes kitchen remodeling, bathroom remodeling, flooring, tile, and fireplace makeovers. Outdoor work includes paver patios, stone steps, retaining walls, and roofing.',
  },
  {
    id: 'faq-2',
    group: 'Free Estimates & Getting Started',
    question: 'What areas do you serve?',
    answer:
      'We are based in Cumming and serve homeowners throughout North Atlanta—including Alpharetta, Roswell, Johns Creek, Milton, Sandy Springs, and Gainesville. If you are not sure whether your neighborhood is in our area, ask when you reach out.',
  },
  {
    id: 'faq-3',
    group: 'Free Estimates & Getting Started',
    question: 'Are your estimates really free?',
    answer:
      'Yes. Every estimate is free. James visits your home, looks at the space, and explains what the project involves before you commit to anything.',
  },
  {
    id: 'faq-4',
    group: 'Free Estimates & Getting Started',
    question: 'What happens during the first consultation?',
    answer:
      'James walks the space with you, takes measurements, and asks how you use the room or yard today and what you want to change. From there, he explains your options and what the project would include, so you can make a decision with real information.',
  },
  {
    id: 'faq-5',
    group: 'About Our Work',
    question: 'Who will actually do the work on my project?',
    answer:
      'James Yeager DBA is owner operated. The person who meets with you and quotes your project is the person responsible for getting it done right, so you are never passed between salespeople and crews.',
  },
  {
    id: 'faq-6',
    group: 'About Our Work',
    question: 'How long has James Yeager DBA been in business?',
    answer:
      'James Yeager DBA has served North Atlanta homeowners since 1990. That experience covers everything from single room flooring jobs to full kitchen remodels and outdoor hardscape projects.',
  },
  {
    id: 'faq-7',
    group: 'About Our Work',
    question: 'Do you work on commercial properties?',
    answer:
      'Yes, for flooring. We install carpet and luxury vinyl plank in commercial and industrial spaces as well as homes. For other commercial projects, call to talk through the details.',
  },
  {
    id: 'faq-8',
    group: 'Planning Your Project',
    question: 'Can you handle more than one project at the same time?',
    answer:
      'Yes. Because one contractor handles cabinets, flooring, tile, and outdoor work, related projects can be planned together. A kitchen remodel with new flooring and a tile backsplash stays on one schedule with one point of contact.',
  },
  {
    id: 'faq-9',
    group: 'Planning Your Project',
    question: 'How should I prepare my home before work begins?',
    answer:
      'Clear the work area of furniture, decor, and valuables where you can, and plan for pets to stay away from the space during work hours. We will tell you anything specific to your project ahead of time and keep the work area as tidy as possible.',
  },
]
