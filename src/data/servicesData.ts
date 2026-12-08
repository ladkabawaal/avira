export interface ServiceItem {
  id: string;
  number: string;
  category: string;
  title: string;
  description: string;
  highlights: string[];
  image: string;
  accent: string;
}

export interface CustomSolutionItem {
  id: string;
  tag: string;
  title: string;
  description: string;
  deliverables: string[];
  image: string;
  accent: string;
}

export const CORE_SERVICES: ServiceItem[] = [
  {
    id: 'website-development',
    number: '01',
    category: 'DIGITAL FLAGSHIPS',
    title: 'Website Development',
    description:
      'Custom-engineered, responsive websites built for speed, storytelling, and conversion—combining bold frontend motion with clean, scalable architecture.',
    highlights: ['Custom Frontend & UI', 'Responsive Motion Systems', 'Conversion-Focused UX'],
    image: '/images/showcase-web.jpg',
    accent: '#123BFF',
  },
  {
    id: 'social-media-management',
    number: '02',
    category: 'CULTURE & COMMUNITY',
    title: 'Social Media Management',
    description:
      'End-to-end editorial content calendars, short-form visual direction, and active community management designed to turn attention into loyal brand advocacy.',
    highlights: ['Content Strategy', 'Reels & Visual Direction', 'Consistent Brand Voice'],
    image: '/images/showcase-social.jpg',
    accent: '#C42CFF',
  },
  {
    id: 'brand-identity-logo-design',
    number: '03',
    category: 'VISUAL SYSTEMS',
    title: 'Brand Identity & Logo Design',
    description:
      'Distinctive logos, typography systems, colour palettes, and comprehensive brand guidelines that make ambitious businesses unmistakable at first glance.',
    highlights: ['Signature Logo Marks', 'Brand Guidelines', 'Typography & Colour'],
    image: '/images/showcase-branding.jpg',
    accent: '#6A24FF',
  },
  {
    id: 'performance-marketing',
    number: '04',
    category: 'PAID ACQUISITION',
    title: 'Performance Marketing (Meta Ads)',
    description:
      'Data-backed Meta Ads campaigns engineered for measurable ROI—pairing high-stopping ad creatives with sharp audience targeting, testing, and funnel scaling.',
    highlights: ['Meta Ads Strategy', 'Creative A/B Testing', 'ROAS & Lead Scaling'],
    image: '/images/service-meta-ads.jpg',
    accent: '#123BFF',
  },
  {
    id: 'graphic-designing',
    number: '05',
    category: 'VISUAL CRAFT',
    title: 'Graphic Designing',
    description:
      'High-impact campaign visuals, pitch decks, packaging graphics, and digital collateral crafted with editorial precision and unmistakable visual hierarchy.',
    highlights: ['Campaign Key Visuals', 'Print & Packaging', 'Digital Ad Creatives'],
    image: '/images/service-graphic-design.jpg',
    accent: '#C42CFF',
  },
  {
    id: 'domain-hosting-services',
    number: '06',
    category: 'CLOUD FOUNDATION',
    title: 'Domain & Hosting Services',
    description:
      'Fast, secure, and reliably configured domain registration, DNS routing, SSL certificates, and high-uptime cloud hosting managed end-to-end for your business.',
    highlights: ['Domain & DNS Setup', 'High-Uptime Cloud Hosting', 'SSL & Security Hardening'],
    image: '/images/service-domain-hosting.jpg',
    accent: '#6A24FF',
  },
  {
    id: 'website-maintenance',
    number: '07',
    category: 'ONGOING CARE',
    title: 'Website Maintenance',
    description:
      'Proactive uptime monitoring, scheduled backups, performance optimization, security patches, and rapid content updates so your website stays fast and dependable.',
    highlights: ['Speed & Core Web Vitals', 'Backups & Security Updates', 'Priority Support'],
    image: '/images/service-maintenance.jpg',
    accent: '#123BFF',
  },
  {
    id: 'custom-business-email-setup',
    number: '08',
    category: 'BRAND CREDIBILITY',
    title: 'Custom Business Email Setup',
    description:
      'Professional domain-matched business email addresses configured with SPF, DKIM, and DMARC authentication for reliable inbox deliverability and team trust.',
    highlights: ['Domain-Matched Inboxes', 'SPF / DKIM / DMARC', 'Team Account Migration'],
    image: '/images/service-business-email.jpg',
    accent: '#C42CFF',
  },
];

export const CUSTOM_SOLUTIONS: CustomSolutionItem[] = [
  {
    id: 'mobile-app-development',
    tag: 'CUSTOM PROJECT // 01',
    title: 'Mobile App Development',
    description:
      'Bespoke iOS and Android applications engineered from scratch around your exact product workflow—delivering fluid native-grade interactions, offline resilience, and scalable cloud backends.',
    deliverables: ['iOS & Android Builds', 'Custom Product UI/UX', 'API & Cloud Sync'],
    image: '/images/custom-mobile-app.jpg',
    accent: '#123BFF',
  },
  {
    id: 'custom-software-development',
    tag: 'CUSTOM PROJECT // 02',
    title: 'Custom Software Development',
    description:
      'Tailored internal platforms, SaaS dashboards, automation pipelines, and full-stack web applications architected specifically to solve complex operational challenges and accelerate growth.',
    deliverables: ['Full-Stack Architecture', 'Internal Portals & SaaS', 'Workflow Automation'],
    image: '/images/custom-software.jpg',
    accent: '#6A24FF',
  },
];
