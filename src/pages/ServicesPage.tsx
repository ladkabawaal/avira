import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderBar } from '../components/Header';
import { CORE_SERVICES, CUSTOM_SOLUTIONS } from '../data/servicesData';
import '../styles/services.css';

gsap.registerPlugin(ScrollTrigger);

interface ServicesPageProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const LEFT_OUTER_CARDS = [
  '/images/showcase-web.jpg',
  '/images/service-graphic-design.jpg',
  '/images/showcase-social.jpg',
  '/images/service-domain-hosting.jpg',
  '/images/custom-mobile-app.jpg',
  '/images/service-business-email.jpg',
];

const LEFT_INNER_CARDS = [
  '/images/service-meta-ads.jpg',
  '/images/showcase-branding.jpg',
  '/images/service-maintenance.jpg',
  '/images/custom-software.jpg',
  '/images/inset-web.jpg',
  '/images/growth-inset-analytics.jpg',
];

const RIGHT_OUTER_CARDS = [
  '/images/showcase-social.jpg',
  '/images/custom-software.jpg',
  '/images/service-meta-ads.jpg',
  '/images/service-graphic-design.jpg',
  '/images/service-maintenance.jpg',
  '/images/custom-mobile-app.jpg',
];

const RIGHT_INNER_CARDS = [
  '/images/showcase-branding.jpg',
  '/images/showcase-web.jpg',
  '/images/service-domain-hosting.jpg',
  '/images/service-business-email.jpg',
  '/images/inset-web.jpg',
  '/images/growth-inset-analytics.jpg',
];

const STATEMENT_WORDS = [
  { text: 'We', type: 'plain' },
  { text: 'engineer', type: 'plain' },
  { text: 'complete', type: 'yellow-start' },
  { text: 'digital', type: 'yellow-mid' },
  { text: 'ecosystems', type: 'yellow-end' },
  { text: 'built', type: 'plain' },
  { text: 'to', type: 'plain' },
  { text: 'move', type: 'plain' },
  { text: 'ambitious', type: 'plain' },
  { text: 'brands', type: 'plain' },
  { text: 'forward.', type: 'plain' },
  { text: 'Across', type: 'plain' },
  { text: '8 core services', type: 'pink-oval' },
  { text: 'we', type: 'plain' },
  { text: 'connect', type: 'plain' },
  { text: 'websites,', type: 'plain' },
  { text: 'social', type: 'plain' },
  { text: 'media,', type: 'plain' },
  { text: 'brand', type: 'plain' },
  { text: 'identity,', type: 'plain' },
  { text: 'Meta', type: 'plain' },
  { text: 'ads,', type: 'plain' },
  { text: 'graphic', type: 'plain' },
  { text: 'design,', type: 'plain' },
  { text: 'hosting,', type: 'plain' },
  { text: 'maintenance,', type: 'plain' },
  { text: 'and', type: 'plain' },
  { text: 'custom', type: 'plain' },
  { text: 'business', type: 'plain' },
  { text: 'email—plus', type: 'plain' },
  { text: 'custom builds', type: 'blue-box' },
  { text: 'tailored', type: 'plain' },
  { text: 'when', type: 'plain' },
  { text: 'off-the-shelf', type: 'plain' },
  { text: 'tools', type: 'plain' },
  { text: 'cannot', type: 'plain' },
  { text: 'keep', type: 'plain' },
  { text: 'up.', type: 'plain' },
] as const;

const FAN_STRIP_IMAGES = [
  '/images/custom-mobile-app.jpg',
  '/images/showcase-web.jpg',
  '/images/custom-software.jpg',
  '/images/service-domain-hosting.jpg',
  '/images/service-maintenance.jpg',
];

const PROCESS_STEPS = [
  {
    step: '01',
    title: 'Discovery & Architecture',
    desc: 'We audit your brand, workflow bottlenecks, and technical goals before drawing a single screen or writing code.',
    diagram: 'discovery',
  },
  {
    step: '02',
    title: 'Wireframing & Systems',
    desc: 'Every component, user flow, and data model is mapped in high-clarity wireframes so every screen earns its place.',
    diagram: 'wireframe',
  },
  {
    step: '03',
    title: 'Engineering & Motion',
    desc: 'Custom mobile apps, full-stack portals, and smooth GPU-accelerated interfaces engineered for speed and daily scale.',
    diagram: 'engineering',
  },
  {
    step: '04',
    title: 'QA & Production Launch',
    desc: 'Cross-device testing, security hardening, DNS/SSL rollout, and ongoing support so launch day feels effortless.',
    diagram: 'launch',
  },
] as const;

const SERVICE_GUIDE_ITEMS = [
  {
    q: 'How are core services delivered — individually or bundled?',
    a: 'You can book any single service (such as Website Development or Brand Identity) or combine multiple capabilities into one unified launch sprint with shared art direction.',
  },
  {
    q: 'What is included in Domain, Hosting & Business Email setup?',
    a: 'Full registrar configuration, DNS routing, SSL certificates, high-uptime cloud hosting, custom domain email inboxes, and SPF/DKIM/DMARC authentication for clean deliverability.',
  },
  {
    q: 'How do Website Maintenance retainers work after launch?',
    a: 'We handle uptime monitoring, automated backups, speed optimization, security patches, and rapid text or media updates so your site stays fast without technical overhead.',
  },
  {
    q: 'When should we choose Mobile App or Custom Software Development?',
    a: 'Choose a custom solution when you need dedicated iOS/Android experiences, client portals, automated workflows, or proprietary software that standard site builders cannot handle.',
  },
  {
    q: 'How quickly do Performance Marketing & Social campaigns go live?',
    a: 'Once creative assets and tracking pixels are aligned, campaigns typically move from strategy and ad creative production to live Meta testing within 7 to 10 business days.',
  },
];

const CONSTELLATION_TILES = [
  { img: '/images/showcase-web.jpg', cls: 'c-tile--1', depth: 1.2 },
  { img: '/images/showcase-social.jpg', cls: 'c-tile--2', depth: 0.75 },
  { img: '/images/service-graphic-design.jpg', cls: 'c-tile--3', depth: 0.85 },
  { img: '/images/service-meta-ads.jpg', cls: 'c-tile--4', depth: 1.15 },
  { img: '/images/custom-mobile-app.jpg', cls: 'c-tile--5', depth: 1.3 },
  { img: '/images/custom-software.jpg', cls: 'c-tile--6', depth: 1.25 },
  { img: '/images/inset-web.jpg', cls: 'c-tile--7', depth: 1.1 },
  { img: '/images/growth-inset-analytics.jpg', cls: 'c-tile--8', depth: 0.8 },
  { img: '/images/service-domain-hosting.jpg', cls: 'c-tile--9', depth: 0.9 },
  { img: '/images/service-maintenance.jpg', cls: 'c-tile--10', depth: 1.2 },
  { img: '/images/service-business-email.jpg', cls: 'c-tile--11', depth: 0.65 },
  { img: '/images/showcase-branding.jpg', cls: 'c-tile--12', depth: 0.7 },
];

const TIMELINE_OPTIONS = ['ASAP (2–4 Weeks)', '1–2 Months', 'Flexible', 'Ongoing Retainer'];
const STAGE_OPTIONS = ['New Brand Launch', 'Website Redesign', 'Growth & Ads Scale', 'Custom Product'];

export const ServicesPage: React.FC<ServicesPageProps> = ({ isMenuOpen, onToggleMenu }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const finaleRef = useRef<HTMLElement>(null);

  const [processIdx, setProcessIdx] = useState(0);
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(0);
  const [activeCoreIdx, setActiveCoreIdx] = useState(0);
  const [briefStep, setBriefStep] = useState(1);
  const [selectedServiceId, setSelectedServiceId] = useState<string>(CORE_SERVICES[0].id);
  const [selectedStage, setSelectedStage] = useState<string>(STAGE_OPTIONS[0]);
  const [selectedTimeline, setSelectedTimeline] = useState<string>(TIMELINE_OPTIONS[0]);

  const allSelectableServices = [
    ...CORE_SERVICES.map((s) => ({
      id: s.id,
      title: s.title,
      summary: s.description,
      tags: s.highlights,
    })),
    ...CUSTOM_SOLUTIONS.map((c) => ({
      id: c.id,
      title: c.title,
      summary: c.description,
      tags: c.deliverables,
    })),
  ];

  const activeScope =
    allSelectableServices.find((item) => item.id === selectedServiceId) ?? allSelectableServices[0];

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Prepare SVG highlight paths
      const paths = gsap.utils.toArray<SVGPathElement>('.svc-v-scribble-path');
      paths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      // Top slim reading progress beam
      gsap.fromTo(
        '.svc-v-progress',
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: root,
            start: 'top top',
            end: 'bottom bottom',
            scrub: true,
          },
        }
      );

      // 1. HERO: 3D Tilt-In Entry + Curved Parabolic Side Wings Continuous Orbit & Scroll Spread (00:00, 00:10-00:14)
      const heroTl = gsap.timeline({ delay: 0.04 });
      heroTl
        .fromTo(
          '.svc-v-hero__canvas',
          { rotateX: 8, scale: 0.94, y: 26, opacity: 0 },
          { rotateX: 0, scale: 1, y: 0, opacity: 1, duration: 0.85, ease: 'power3.out' }
        )
        .fromTo(
          '.svc-v-wing--left',
          { x: -90, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.7'
        )
        .fromTo(
          '.svc-v-wing--right',
          { x: 90, opacity: 0 },
          { x: 0, opacity: 1, duration: 0.8, ease: 'power3.out' },
          '-=0.8'
        );

      // Scroll-linked wing parabolic spread & counter-drift (00:00 -> 00:01)
      gsap.to('.svc-v-wing--left .svc-v-wing__col--outer', {
        x: -120,
        y: -70,
        rotation: -10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.svc-v-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      gsap.to('.svc-v-wing--left .svc-v-wing__col--inner', {
        x: -75,
        y: 55,
        rotation: -6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.svc-v-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      gsap.to('.svc-v-wing--right .svc-v-wing__col--outer', {
        x: 120,
        y: -70,
        rotation: 10,
        ease: 'none',
        scrollTrigger: {
          trigger: '.svc-v-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      gsap.to('.svc-v-wing--right .svc-v-wing__col--inner', {
        x: 75,
        y: 55,
        rotation: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.svc-v-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      gsap.to('.svc-v-hero__center', {
        y: -48,
        scale: 0.92,
        opacity: 0.15,
        ease: 'none',
        scrollTrigger: {
          trigger: '.svc-v-hero',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.4,
        },
      });

      // 2. STATEMENT: Word-by-Word Scrubbed Opacity Reveal + Inline Scribble Draws (00:01)
      gsap.fromTo(
        '.svc-v-word',
        { opacity: 0.18 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.svc-v-statement',
            start: 'top 84%',
            end: 'center 46%',
            scrub: 0.35,
          },
        }
      );

      gsap.to('.svc-v-yellow-bar', {
        scaleX: 1,
        duration: 0.55,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.svc-v-statement',
          start: 'top 74%',
          once: true,
        },
      });

      gsap.to('.svc-v-statement .svc-v-scribble-path', {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: 0.2,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.svc-v-statement',
          start: 'top 66%',
          once: true,
        },
      });

      gsap.fromTo(
        '.svc-v-quickstrip__chip',
        { y: 16, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.04,
          duration: 0.45,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.svc-v-quickstrip',
            start: 'top 88%',
            once: true,
          },
        }
      );

      // 3. CORE SERVICES (CAR VIDEO 00:08-00:11): Pinned Left Crossfade + Right Full-Bleed Sticky Wipe
      gsap.utils.toArray<HTMLElement>('.svc-v-band-slide').forEach((slide, idx) => {
        const img = slide.querySelector('.svc-v-band__img');

        ScrollTrigger.create({
          trigger: slide,
          start: 'top 50%',
          end: 'bottom 50%',
          onEnter: () => setActiveCoreIdx(idx),
          onEnterBack: () => setActiveCoreIdx(idx),
        });

        if (img) {
          gsap.fromTo(
            img,
            { scale: 1.08, y: 22 },
            {
              scale: 1,
              y: -22,
              ease: 'none',
              scrollTrigger: {
                trigger: slide,
                start: 'top bottom',
                end: 'bottom top',
                scrub: 0.45,
              },
            }
          );
        }
      });

      // 4. CUSTOM SOLUTIONS + FANNED STRIP + PROCESS DECK (00:03-00:04)
      gsap.fromTo(
        '.svc-v-fan__item',
        { y: 30, scale: 0.82, opacity: 0 },
        {
          y: 0,
          scale: 1,
          opacity: 1,
          stagger: 0.05,
          duration: 0.55,
          ease: 'back.out(1.4)',
          scrollTrigger: {
            trigger: '.svc-v-custom',
            start: 'top 85%',
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.svc-v-custom-card').forEach((card, idx) => {
        gsap.fromTo(
          card,
          { x: idx === 0 ? -42 : 42, y: 24, scale: 0.94 },
          {
            x: 0,
            y: 0,
            scale: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: '.svc-v-custom__grid',
              start: 'top 94%',
              end: 'top 66%',
              scrub: 0.38,
            },
          }
        );
      });

      gsap.fromTo(
        '.svc-v-faq__row',
        { y: 20, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.06,
          duration: 0.45,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.svc-v-faq',
            start: 'top 84%',
            once: true,
          },
        }
      );

      // 5. MULTI-STEP INTERACTIVE BRIEF WIDGET (00:05-00:06)
      gsap.fromTo(
        '.svc-v-intake__card',
        { y: 34, rotateY: -6, scale: 0.95 },
        {
          y: 0,
          rotateY: 0,
          scale: 1,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.svc-v-intake',
            start: 'top 90%',
            end: 'top 58%',
            scrub: 0.35,
          },
        }
      );

      // 6. DARK FINALE (00:06-00:08): Radial Constellation Fly-Out + Delayed Center Pill Bloom
      const finaleTl = gsap.timeline({
        scrollTrigger: {
          trigger: '.svc-v-finale',
          start: 'top 88%',
          end: 'top 20%',
          scrub: 0.45,
        },
      });

      finaleTl
        .fromTo(
          '.svc-v-finale__tile',
          { scale: 0.65, opacity: 0.15 },
          { scale: 1, opacity: 1, stagger: { amount: 0.25, from: 'center' }, ease: 'power2.out' },
          0
        )
        .fromTo(
          '.svc-v-finale__center',
          { scale: 0.8, opacity: 0, y: 24 },
          { scale: 1, opacity: 1, y: 0, ease: 'power3.out' },
          0.32
        );

      // Ensure accurate trigger coordinates after fonts load
      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const scrollToElement = (id: string) => {
    const target = document.getElementById(id);
    target?.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  const handleFinaleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = finaleRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--fx', `${(nx * 28).toFixed(1)}px`);
    el.style.setProperty('--fy', `${(ny * 20).toFixed(1)}px`);
  };

  const handleHeroMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const el = e.currentTarget;
    const rect = el.getBoundingClientRect();
    const nx = (e.clientX - rect.left) / rect.width - 0.5;
    const ny = (e.clientY - rect.top) / rect.height - 0.5;
    el.style.setProperty('--hx', `${(nx * 18).toFixed(1)}px`);
    el.style.setProperty('--hy', `${(ny * 14).toFixed(1)}px`);
  };

  const renderProcessDiagram = (kind: (typeof PROCESS_STEPS)[number]['diagram']) => {
    if (kind === 'discovery') {
      return (
        <svg viewBox="0 0 260 130" fill="none" className="svc-v-proc__svg" aria-hidden="true">
          <rect x="18" y="18" width="102" height="94" rx="8" stroke="#0d0f18" strokeWidth="1.5" />
          <circle cx="48" cy="48" r="14" stroke="#123BFF" strokeWidth="1.5" />
          <path d="M36 84H98M36 96H82" stroke="#0d0f18" strokeWidth="1.5" strokeLinecap="round" />
          <path d="M126 65H152" stroke="#123BFF" strokeWidth="1.5" strokeDasharray="3 3" />
          <rect x="158" y="28" width="84" height="74" rx="8" stroke="#0d0f18" strokeWidth="1.5" />
          <path d="M174 52H224M174 66H212M174 80H220" stroke="#6A24FF" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    }
    if (kind === 'wireframe') {
      return (
        <svg viewBox="0 0 260 130" fill="none" className="svc-v-proc__svg" aria-hidden="true">
          <rect x="20" y="16" width="94" height="98" rx="8" stroke="#0d0f18" strokeWidth="1.5" />
          <rect x="30" y="28" width="74" height="28" rx="4" stroke="#123BFF" strokeWidth="1.4" />
          <rect x="30" y="64" width="34" height="38" rx="4" stroke="#0d0f18" strokeWidth="1.4" />
          <rect x="70" y="64" width="34" height="38" rx="4" stroke="#0d0f18" strokeWidth="1.4" />
          <rect x="134" y="24" width="106" height="82" rx="8" stroke="#0d0f18" strokeWidth="1.5" />
          <path d="M150 48H222M150 64H205M150 80H194" stroke="#C42CFF" strokeWidth="1.6" strokeLinecap="round" />
        </svg>
      );
    }
    if (kind === 'engineering') {
      return (
        <svg viewBox="0 0 260 130" fill="none" className="svc-v-proc__svg" aria-hidden="true">
          <rect x="22" y="22" width="110" height="86" rx="8" stroke="#0d0f18" strokeWidth="1.5" />
          <path d="M48 56L36 66L48 76M84 56L96 66L84 76M70 50L60 82" stroke="#123BFF" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" />
          <rect x="150" y="18" width="88" height="94" rx="10" stroke="#0d0f18" strokeWidth="1.5" />
          <circle cx="194" cy="54" r="16" stroke="#6A24FF" strokeWidth="1.6" />
          <path d="M170 88H218" stroke="#0d0f18" strokeWidth="1.5" strokeLinecap="round" />
        </svg>
      );
    }
    return (
      <svg viewBox="0 0 260 130" fill="none" className="svc-v-proc__svg" aria-hidden="true">
        <rect x="24" y="20" width="212" height="90" rx="10" stroke="#0d0f18" strokeWidth="1.5" />
        <path d="M48 82L84 52L114 68L154 38L204 54" stroke="#123BFF" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="154" cy="38" r="5" fill="#C42CFF" />
        <circle cx="204" cy="54" r="5" fill="#123BFF" />
      </svg>
    );
  };

  return (
    <div ref={rootRef} className="services-page">
      <div className="svc-v-progress" aria-hidden="true" />
      <HeaderBar isMenuOpen={isMenuOpen} onToggleMenu={onToggleMenu} visible />

      {/* ==================== 1. HERO (CURVED DUAL-TRACK ARCHES + 3D ENTRY) ==================== */}
      <section
        className="svc-v-hero"
        aria-label="Services Hero"
        onMouseMove={handleHeroMouseMove}
      >
        <div className="svc-v-hero__canvas">
          {/* Left Curved Dual-Track Arch */}
          <div className="svc-v-wing svc-v-wing--left" aria-hidden="true">
            <div className="svc-v-wing__col svc-v-wing__col--outer">
              <div className="svc-v-wing__marquee svc-v-wing__marquee--down">
                {[...LEFT_OUTER_CARDS, ...LEFT_OUTER_CARDS].map((src, idx) => (
                  <div key={`lo-${idx}`} className={`svc-v-wing__card svc-v-wing__card--arc${idx % 6}`}>
                    <img src={src} alt="" />
                  </div>
                ))}
              </div>
            </div>
            <div className="svc-v-wing__col svc-v-wing__col--inner">
              <div className="svc-v-wing__marquee svc-v-wing__marquee--up">
                {[...LEFT_INNER_CARDS, ...LEFT_INNER_CARDS].map((src, idx) => (
                  <div key={`li-${idx}`} className={`svc-v-wing__card svc-v-wing__card--arc${idx % 6}`}>
                    <img src={src} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Curved Dual-Track Arch */}
          <div className="svc-v-wing svc-v-wing--right" aria-hidden="true">
            <div className="svc-v-wing__col svc-v-wing__col--inner">
              <div className="svc-v-wing__marquee svc-v-wing__marquee--up">
                {[...RIGHT_INNER_CARDS, ...RIGHT_INNER_CARDS].map((src, idx) => (
                  <div key={`ri-${idx}`} className={`svc-v-wing__card svc-v-wing__card--arc${idx % 6}`}>
                    <img src={src} alt="" />
                  </div>
                ))}
              </div>
            </div>
            <div className="svc-v-wing__col svc-v-wing__col--outer">
              <div className="svc-v-wing__marquee svc-v-wing__marquee--down">
                {[...RIGHT_OUTER_CARDS, ...RIGHT_OUTER_CARDS].map((src, idx) => (
                  <div key={`ro-${idx}`} className={`svc-v-wing__card svc-v-wing__card--arc${idx % 6}`}>
                    <img src={src} alt="" />
                  </div>
                ))}
              </div>
            </div>
          </div>

          {/* Center Hero Stack */}
          <div className="svc-v-hero__stage">
            <div className="svc-v-hero__center">
              <div className="svc-v-hero__brand-row">
                <span className="svc-v-hero__avatar">AW</span>
                <span className="svc-v-hero__brand-label">Avira World &middot; Digital Studio</span>
              </div>

              <h1 className="svc-v-hero__headline">
                DIGITAL SOLUTIONS.
                <br />
                BUILT FOR <span className="svc-v-hero__accent">AMBITION.</span>
              </h1>

              <p className="svc-v-hero__subcopy">
                From building your digital presence to growing your brand, we create solutions that
                help businesses move forward.
              </p>

              <div className="svc-v-hero__actions">
                <a
                  href="#services-catalogue"
                  className="svc-v-btn svc-v-btn--dark"
                  onClick={(e) => {
                    e.preventDefault();
                    scrollToElement('services-catalogue');
                  }}
                >
                  <span>EXPLORE OUR SERVICES</span>
                  <span aria-hidden="true">&darr;</span>
                </a>
                <Link to="/contact" className="svc-v-btn svc-v-btn--light">
                  <span>LET&apos;S TALK</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>

              <p className="svc-v-hero__meta">8 Core Services &middot; Bespoke Mobile &amp; Software</p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. STATEMENT: WORD REVEAL + ANIMATED SCRIBBLES ==================== */}
      <section className="svc-v-statement" aria-label="Studio Service Philosophy">
        <p className="svc-v-statement__text">
          {STATEMENT_WORDS.map((word, idx) => {
            if (word.type === 'pink-oval') {
              return (
                <React.Fragment key={idx}>
                  <span className="svc-v-word svc-v-hl svc-v-hl--pink">
                    {word.text}
                    <svg viewBox="0 0 180 54" fill="none" className="svc-v-hl__oval" aria-hidden="true">
                      <path
                        className="svc-v-scribble-path"
                        d="M14 28C10 12 46 6 92 7C142 8 172 18 168 32C164 46 122 49 78 48C32 47 16 39 18 26"
                        stroke="#C42CFF"
                        strokeWidth="2.8"
                        strokeLinecap="round"
                      />
                    </svg>
                  </span>{' '}
                </React.Fragment>
              );
            }
            if (word.type === 'blue-box') {
              return (
                <React.Fragment key={idx}>
                  <span className="svc-v-word svc-v-hl svc-v-hl--blue">
                    {word.text}
                    <svg viewBox="0 0 175 48" fill="none" className="svc-v-hl__box" aria-hidden="true">
                      <path
                        className="svc-v-scribble-path"
                        d="M6 10L168 8L165 40L9 42Z"
                        stroke="#123BFF"
                        strokeWidth="2.5"
                        strokeLinecap="round"
                        strokeLinejoin="round"
                      />
                    </svg>
                  </span>{' '}
                </React.Fragment>
              );
            }
            if (word.type === 'yellow-start') {
              return (
                <React.Fragment key={idx}>
                  <span className="svc-v-word svc-v-hl-yellow-wrap">
                    <span className="svc-v-yellow-bar" aria-hidden="true" />
                    complete digital ecosystems
                  </span>{' '}
                </React.Fragment>
              );
            }
            if (word.type === 'yellow-mid' || word.type === 'yellow-end') {
              return null;
            }
            return (
              <React.Fragment key={idx}>
                <span className="svc-v-word">{word.text}</span>{' '}
              </React.Fragment>
            );
          })}
        </p>

        <div className="svc-v-quickstrip" aria-label="Jump to service">
          {CORE_SERVICES.map((svc) => (
            <button
              key={svc.id}
              type="button"
              className="svc-v-quickstrip__chip"
              onClick={() => scrollToElement(`service-${svc.id}`)}
            >
              {svc.number} &middot; {svc.title}
            </button>
          ))}
        </div>
      </section>

      {/* ==================== 3. CORE SERVICES (CAR VIDEO 50/50 SPLIT CURTAINS) ==================== */}
      <section
        id="services-catalogue"
        className="svc-v-catalogue"
        aria-label="Core Digital Services"
      >
        <div className="svc-v-catalogue__header">
          <div>
            <p className="svc-v-kicker">OUR SERVICES</p>
            <h2 className="svc-v-section-title">CORE SERVICES</h2>
          </div>
          <p className="svc-v-catalogue__sub">
            Eight integrated capabilities crafted to launch, elevate, and scale modern brands.
          </p>
        </div>

        <div className="svc-v-bands">
          {/* Desktop Pinned Left Stage */}
          <div className="svc-v-bands__sticky">
            {CORE_SERVICES.map((service, idx) => (
              <div
                key={service.id}
                className={`svc-v-band-copy ${idx === activeCoreIdx ? 'is-active' : ''}`}
                style={{ '--svc-accent': service.accent } as React.CSSProperties}
              >
                <span className="svc-v-band__cat">
                  {service.number} &mdash; {service.category}
                </span>
                <h3 className="svc-v-band__title">{service.title}</h3>
                <p className="svc-v-band__desc">{service.description}</p>
                <p className="svc-v-band__specs">{service.highlights.join(' · ')}</p>
                <Link to="/contact" className="svc-v-band__btn">
                  <span>START YOUR PROJECT</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              </div>
            ))}
          </div>

          {/* Right Full-Bleed Sticky Image Stack */}
          <div className="svc-v-bands__media-col">
            {CORE_SERVICES.map((service, idx) => (
              <article
                id={`service-${service.id}`}
                key={service.id}
                className="svc-v-band-slide"
                style={
                  {
                    '--svc-accent': service.accent,
                    zIndex: idx + 1,
                  } as React.CSSProperties
                }
              >
                <div className="svc-v-band__media">
                  <img src={service.image} alt={service.title} className="svc-v-band__img" />
                </div>

                {/* Mobile copy below image */}
                <div className="svc-v-band__mobile-copy">
                  <span className="svc-v-band__cat">
                    {service.number} &mdash; {service.category}
                  </span>
                  <h3 className="svc-v-band__title">{service.title}</h3>
                  <p className="svc-v-band__desc">{service.description}</p>
                  <p className="svc-v-band__specs">{service.highlights.join(' · ')}</p>
                  <Link to="/contact" className="svc-v-band__btn">
                    <span>START YOUR PROJECT</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. CUSTOM SOLUTIONS + PROCESS CAROUSEL + ACCORDION (00:03-00:05) ==================== */}
      <section className="svc-v-custom" aria-label="Custom Solutions">
        <div className="svc-v-custom__inner">
          <div className="svc-v-fan" aria-hidden="true">
            {FAN_STRIP_IMAGES.map((src, idx) => (
              <div key={src} className={`svc-v-fan__item svc-v-fan__item--${idx}`}>
                <img src={src} alt="" />
              </div>
            ))}
          </div>

          <div className="svc-v-custom__header">
            <p className="svc-v-kicker">CUSTOM PROJECTS</p>
            <h2 className="svc-v-custom__title">CUSTOM SOLUTIONS</h2>
            <p className="svc-v-custom__lead">
              Dedicated mobile and software engineering built separately from templates—architected
              around your product, operations, and long-term scale.
            </p>
          </div>

          <div className="svc-v-custom__grid">
            {CUSTOM_SOLUTIONS.map((item, idx) => (
              <article key={item.id} className="svc-v-custom-card">
                <div className="svc-v-custom-card__media">
                  <img src={item.image} alt={item.title} className="svc-v-custom-card__img" />
                </div>

                <div className="svc-v-custom-card__body">
                  <span className="svc-v-custom-card__num">CUSTOM PROJECT 0{idx + 1}</span>
                  <h3 className="svc-v-custom-card__title">{item.title}</h3>
                  <p className="svc-v-custom-card__desc">{item.description}</p>

                  <div className="svc-v-custom-card__specs">
                    {item.deliverables.map((del) => (
                      <span key={del} className="svc-v-custom-card__spec">
                        {del}
                      </span>
                    ))}
                  </div>

                  <Link to="/contact" className="svc-v-custom-card__link">
                    <span>DISCUSS CUSTOM PROJECT</span>
                    <span aria-hidden="true">&rarr;</span>
                  </Link>
                </div>
              </article>
            ))}
          </div>

          {/* Interactive Step Deck matching 00:03 */}
          <div className="svc-v-proc">
            <div className="svc-v-proc__head">
              <p className="svc-v-proc__title">4 steps from first conversation to live launch</p>
              <div className="svc-v-proc__controls">
                <button
                  type="button"
                  className="svc-v-proc__arrow"
                  onClick={() =>
                    setProcessIdx((prev) => (prev - 1 + PROCESS_STEPS.length) % PROCESS_STEPS.length)
                  }
                  aria-label="Previous step"
                >
                  &larr;
                </button>
                <span className="svc-v-proc__counter">
                  0{processIdx + 1} / 0{PROCESS_STEPS.length}
                </span>
                <button
                  type="button"
                  className="svc-v-proc__arrow"
                  onClick={() => setProcessIdx((prev) => (prev + 1) % PROCESS_STEPS.length)}
                  aria-label="Next step"
                >
                  &rarr;
                </button>
              </div>
            </div>

            <div className="svc-v-proc__track">
              {PROCESS_STEPS.map((item, idx) => (
                <button
                  key={item.step}
                  type="button"
                  onClick={() => setProcessIdx(idx)}
                  className={`svc-v-proc__card ${idx === processIdx ? 'is-active' : ''}`}
                >
                  <div className="svc-v-proc__diagram">{renderProcessDiagram(item.diagram)}</div>
                  <div className="svc-v-proc__text">
                    <span>
                      {item.step}. {item.title}
                    </span>
                    <p>{item.desc}</p>
                  </div>
                </button>
              ))}
            </div>
          </div>

          {/* Horizontal-Ruled Expandable Service Guide matching 00:04-00:05 */}
          <div className="svc-v-faq" aria-label="Service Delivery Questions">
            {SERVICE_GUIDE_ITEMS.map((row, idx) => {
              const isOpen = openFaqIdx === idx;
              return (
                <div key={row.q} className={`svc-v-faq__row ${isOpen ? 'is-open' : ''}`}>
                  <button
                    type="button"
                    className="svc-v-faq__trigger"
                    aria-expanded={isOpen}
                    onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                  >
                    <span>{row.q}</span>
                    <span className="svc-v-faq__plus" aria-hidden="true">
                      +
                    </span>
                  </button>
                  <div className="svc-v-faq__panel">
                    <p>{row.a}</p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* ==================== 5. 4-STEP INTERACTIVE BRIEF SELECTOR (00:05-00:06) ==================== */}
      <section className="svc-v-intake" aria-label="Project Scope Selector">
        <div className="svc-v-intake__inner">
          <div className="svc-v-intake__left">
            <h2 className="svc-v-intake__heading">
              Have a project in mind?
              <br />
              Scope it in 3 quick steps.
            </h2>
            <p className="svc-v-intake__sub">No commitment required — pick what fits best.</p>

            <div className="svc-v-intake__bubble">
              <div className="svc-v-intake__bubble-head">
                <span className="svc-v-intake__bubble-badge">AW</span>
                <div>
                  <strong>{activeScope.title}</strong>
                  <span>
                    {selectedStage} &middot; {selectedTimeline}
                  </span>
                </div>
              </div>
              <p className="svc-v-intake__bubble-copy">{activeScope.summary}</p>
            </div>
          </div>

          <div className="svc-v-intake__card">
            {briefStep === 1 && (
              <>
                <p className="svc-v-intake__card-title">What can we help you with?</p>
                <div className="svc-v-intake__options">
                  {allSelectableServices.map((item) => (
                    <button
                      key={item.id}
                      type="button"
                      className={`svc-v-intake__opt ${selectedServiceId === item.id ? 'is-selected' : ''}`}
                      onClick={() => setSelectedServiceId(item.id)}
                    >
                      {item.title}
                    </button>
                  ))}
                </div>
              </>
            )}

            {briefStep === 2 && (
              <>
                <p className="svc-v-intake__card-title">What best describes your stage?</p>
                <div className="svc-v-intake__options">
                  {STAGE_OPTIONS.map((stage) => (
                    <button
                      key={stage}
                      type="button"
                      className={`svc-v-intake__opt ${selectedStage === stage ? 'is-selected' : ''}`}
                      onClick={() => setSelectedStage(stage)}
                    >
                      {stage}
                    </button>
                  ))}
                </div>
              </>
            )}

            {briefStep === 3 && (
              <>
                <p className="svc-v-intake__card-title">Preferred timeline?</p>
                <div className="svc-v-intake__options">
                  {TIMELINE_OPTIONS.map((tl) => (
                    <button
                      key={tl}
                      type="button"
                      className={`svc-v-intake__opt ${selectedTimeline === tl ? 'is-selected' : ''}`}
                      onClick={() => setSelectedTimeline(tl)}
                    >
                      {tl}
                    </button>
                  ))}
                </div>
              </>
            )}

            <div className="svc-v-intake__pager">
              <button
                type="button"
                className="svc-v-proc__arrow"
                disabled={briefStep === 1}
                onClick={() => setBriefStep((s) => Math.max(1, s - 1))}
                aria-label="Previous brief step"
              >
                &larr;
              </button>

              <div className="svc-v-intake__dots">
                <span>{briefStep} of 3</span>
                <div className="svc-v-intake__bars" aria-hidden="true">
                  {[1, 2, 3].map((stepNum) => (
                    <span key={stepNum} className={briefStep === stepNum ? 'is-active' : ''} />
                  ))}
                </div>
              </div>

              {briefStep < 3 ? (
                <button
                  type="button"
                  className="svc-v-proc__arrow"
                  onClick={() => setBriefStep((s) => Math.min(3, s + 1))}
                  aria-label="Next brief step"
                >
                  &rarr;
                </button>
              ) : (
                <Link to="/contact" className="svc-v-btn svc-v-btn--dark svc-v-btn--sm">
                  <span>SEND BRIEF</span>
                  <span aria-hidden="true">&rarr;</span>
                </Link>
              )}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. DARK 3D CONSTELLATION FINALE (00:06-00:08) ==================== */}
      <section
        ref={finaleRef}
        className="svc-v-finale"
        aria-label="Final Call to Action"
        onMouseMove={handleFinaleMouseMove}
      >
        <div className="svc-v-finale__constellation" aria-hidden="true">
          {CONSTELLATION_TILES.map((tile) => (
            <div key={tile.cls} className={`svc-v-finale__tile ${tile.cls}`}>
              <div
                className="svc-v-finale__tile-inner"
                style={{ '--d': tile.depth } as React.CSSProperties}
              >
                <img src={tile.img} alt="" />
              </div>
            </div>
          ))}
        </div>

        <div className="svc-v-finale__center">
          <h2 className="svc-v-finale__headline">READY TO TAKE YOUR BRAND FORWARD?</h2>
          <Link to="/contact" className="svc-v-finale__pill">
            <span className="svc-v-finale__pill-badge">AW</span>
            <span className="svc-v-finale__pill-text">
              <strong>LET&apos;S TALK</strong>
              <small>One call, a clear next step</small>
            </span>
            <span className="svc-v-finale__pill-arrow" aria-hidden="true">
              &rarr;
            </span>
          </Link>
        </div>

        <div className="svc-v-finale__bottom">
          <div className="svc-v-finale__socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LinkedIn
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              Instagram
            </a>
            <a href="https://behance.net" target="_blank" rel="noreferrer">
              Behance
            </a>
          </div>

          <nav className="svc-v-finale__nav" aria-label="Site Navigation">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/services" className="is-active">
              Services
            </Link>
            <Link to="/approach">Approach</Link>
            <Link to="/contact">Contact</Link>
          </nav>

          <p className="svc-v-finale__copy">
            CREATIVE &amp; DIGITAL STUDIO &mdash; <strong>AVIRA WORLD</strong> &copy; 2026
          </p>
        </div>
      </section>
    </div>
  );
};
