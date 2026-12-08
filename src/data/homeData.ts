export interface ShowcaseItem {
  id: string;
  indexLabel: string;
  title: string;
  services: string[];
  description: string;
  bgImage: string;
  insetImage: string;
  accentColor: string;
  route: string;
}

export interface NewsCollageItem {
  id: string;
  image: string;
  captionTitle: string;
  captionSubtitle: string;
  rotation: number;
  route: string;
}

export interface FooterTile {
  id: string;
  label: string;
  route: string;
  image: string;
}

export interface WhyAviraSlide {
  title: string;
  description: string;
}

export const WHY_AVIRA_SLIDES: WhyAviraSlide[] = [
  {
    title: 'CREATIVE THINKING',
    description:
      'We challenge conventions with original ideas that make your brand instantly unforgettable.',
  },
  {
    title: 'QUALITY FIRST',
    description:
      'Every pixel, line of code, and campaign asset is crafted to uncompromising studio standards.',
  },
  {
    title: 'STRATEGIC APPROACH',
    description:
      'Every creative decision is anchored in market insight, positioning, and clear business goals.',
  },
  {
    title: 'TAILORED SOLUTIONS',
    description:
      "Zero cookie-cutter templates—every digital experience is built around your brand's unique DNA.",
  },
  {
    title: 'ATTENTION TO DETAIL',
    description:
      'From subtle micro-interactions to typographic rhythm, we obsess over the details others overlook.',
  },
  {
    title: 'MODERN TECHNOLOGY',
    description:
      'We build on fast, scalable, future-ready stacks engineered for speed and reliability.',
  },
  {
    title: 'CLIENT-FOCUSED WORK',
    description:
      'Transparent communication, true collaboration, and partnership at every step of the journey.',
  },
  {
    title: 'COMMITMENT TO RESULTS',
    description:
      'Creativity with purpose—focused on measurable growth, stronger recall, and lasting impact.',
  },
];

export const AVIRA_SERVICES = [
  'Website Development',
  'Social Media Management',
  'Brand Identity & Logo Design',
  'Performance Marketing',
  'Graphic Designing',
  'Domain & Hosting',
  'Website Maintenance',
  'Custom Business Email Setup',
] as const;

export const HERO_MONTAGE_IMAGES = [
  '/images/showcase-web.jpg',
  '/images/showcase-social.jpg',
  '/images/service-graphic-design.jpg',
  '/images/service-meta-ads.jpg',
  '/images/collage-team.jpg',
];

export const SHOWREEL_IMAGES = [
  '/images/play-portrait.jpg',
  '/images/showcase-social.jpg',
  '/images/collage-team.jpg',
  '/images/showcase-web.jpg',
];

export const SHOWCASE_CARDS: ShowcaseItem[] = [
  {
    id: 'websites',
    indexLabel: '1 / 04',
    title: 'WEBSITES',
    services: [
      'Website Development',
      'Domain & Hosting',
      'Website Maintenance',
      'Custom Business Email Setup',
    ],
    description:
      'AMBITIOUS BRANDS NEED DIGITAL FLAGSHIPS THAT PERFORM AS BOLDLY AS THEY LOOK. WE DELIVER CUSTOM WEBSITE DEVELOPMENT, MANAGED DOMAIN & HOSTING, PROACTIVE WEBSITE MAINTENANCE, AND CUSTOM BUSINESS EMAIL SETUP BUILT TO SCALE.',
    bgImage: '/images/showcase-web.jpg',
    insetImage: '/images/inset-web.jpg',
    accentColor: '#123BFF',
    route: '/services',
  },
  {
    id: 'branding',
    indexLabel: '2 / 04',
    title: 'BRANDING',
    services: ['Brand Identity & Logo Design', 'Graphic Designing'],
    description:
      'STANDOUT BRANDS COMMAND ATTENTION BEFORE A SINGLE WORD IS READ. WE CRAFT ICONIC BRAND IDENTITY & LOGO DESIGN PAIRED WITH DISTINCTIVE GRAPHIC DESIGNING ACROSS PRINT, CAMPAIGNS, AND DIGITAL TOUCHPOINTS.',
    bgImage: '/images/showcase-branding.jpg',
    insetImage: '/images/service-graphic-design.jpg',
    accentColor: '#6A24FF',
    route: '/services',
  },
  {
    id: 'social',
    indexLabel: '3 / 04',
    title: 'SOCIAL',
    services: ['Social Media Management'],
    description:
      'ATTENTION IS EARNED THROUGH CULTURE-FIRST STORYTELLING, NOT TEMPLATES. OUR SOCIAL MEDIA MANAGEMENT TURNS FEEDS INTO LIVING BRAND WORLDS WITH EDITORIAL ART DIRECTION, MOTION CONTENT, AND COMMUNITY MOMENTUM.',
    bgImage: '/images/showcase-social.jpg',
    insetImage: '/images/collage-social-alt.jpg',
    accentColor: '#C42CFF',
    route: '/services',
  },
  {
    id: 'growth',
    indexLabel: '4 / 04',
    title: 'GROWTH',
    services: ['Performance Marketing'],
    description:
      'TO LEAD THE MARKET, CREATIVITY MUST CONVERT INTO MEASURABLE VELOCITY. OUR PERFORMANCE MARKETING COMBINES SHARP CREATIVE TESTING, PAID ACQUISITION, AND FUNNEL OPTIMIZATION FOR EXPONENTIAL BRAND GROWTH.',
    bgImage: '/images/service-meta-ads.jpg',
    insetImage: '/images/growth-inset-analytics.jpg',
    accentColor: '#123BFF',
    route: '/services',
  },
];

export const NEWS_COLLAGE_ITEMS: NewsCollageItem[] = [
  {
    id: 'news-1',
    image: '/images/service-graphic-design.jpg',
    captionTitle: 'BRAND IDENTITY & GRAPHIC DESIGNING',
    captionSubtitle: 'HOW VISUAL SYSTEMS TURN NEW VENTURES INTO CATEGORY LEADERS',
    rotation: -6,
    route: '/approach',
  },
  {
    id: 'news-2',
    image: '/images/service-domain-hosting.jpg',
    captionTitle: 'WEBSITE DEVELOPMENT & MANAGED INFRASTRUCTURE',
    captionSubtitle: 'DOMAIN & HOSTING, MAINTENANCE & CUSTOM BUSINESS EMAIL SETUP',
    rotation: 4,
    route: '/services',
  },
  {
    id: 'news-3',
    image: '/images/collage-social-alt.jpg',
    captionTitle: 'SOCIAL MEDIA & PERFORMANCE MARKETING',
    captionSubtitle: 'FULL-FUNNEL CREATIVE VELOCITY BUILT FOR THE MODERN WEB',
    rotation: -5,
    route: '/approach',
  },
  {
    id: 'news-4',
    image: '/images/collage-team.jpg',
    captionTitle: 'AVIRA WORLD STUDIO',
    captionSubtitle: 'EIGHT CORE DIGITAL SERVICES UNDER ONE ROOF',
    rotation: 7,
    route: '/about',
  },
];

export const FOOTER_TILES: FooterTile[] = [
  { id: 'tile-home', label: 'HOME', route: '/', image: '/images/inset-web.jpg' },
  { id: 'tile-about', label: 'ABOUT', route: '/about', image: '/images/collage-team.jpg' },
  { id: 'tile-services', label: 'SERVICES', route: '/services', image: '/images/custom-software.jpg' },
  { id: 'tile-approach', label: 'APPROACH', route: '/approach', image: '/images/service-graphic-design.jpg' },
  { id: 'tile-contact', label: 'CONTACT', route: '/contact', image: '/images/service-business-email.jpg' },
];

export const NAV_LINKS = [
  { label: 'HOME', path: '/', tag: '01', subtitle: 'Studio Flagship' },
  { label: 'ABOUT', path: '/about', tag: '02', subtitle: 'Who We Are' },
  { label: 'SERVICES', path: '/services', tag: '03', subtitle: '8 Core Capabilities' },
  { label: 'APPROACH', path: '/approach', tag: '04', subtitle: 'Process & Craft' },
  { label: 'CONTACT', path: '/contact', tag: '05', subtitle: 'Start A Project' },
];
