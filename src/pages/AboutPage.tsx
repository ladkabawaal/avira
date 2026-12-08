import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderBar } from '../components/Header';
import '../styles/about.css';

gsap.registerPlugin(ScrollTrigger);

interface AboutPageProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const APPROACH_PRINCIPLES = [
  {
    num: '01',
    title: 'Creativity',
    summary:
      'Original visual thinking that pushes beyond predictable formulas so every brand stands out with a clear, unmistakable point of view.',
    image: '/images/showcase-branding.jpg',
    accent: '#C42CFF',
  },
  {
    num: '02',
    title: 'Purposeful Design',
    summary:
      'Every layout choice, typographic scale, and interaction is anchored in real user clarity and measurable brand objectives.',
    image: '/images/inset-web.jpg',
    accent: '#123BFF',
  },
  {
    num: '03',
    title: 'Quality',
    summary:
      'Disciplined craft across design systems, frontend motion, and underlying engineering so the final experience holds up everywhere.',
    image: '/images/service-graphic-design.jpg',
    accent: '#6A24FF',
  },
  {
    num: '04',
    title: 'Innovation',
    summary:
      'Modern architecture, responsive motion, and forward-looking workflows used thoughtfully to give brands a decisive digital edge.',
    image: '/images/custom-software.jpg',
    accent: '#123BFF',
  },
  {
    num: '05',
    title: 'Attention to Detail',
    summary:
      'From micro-timing curves and spacing rhythm to clean technical polish, we refine every layer others overlook.',
    image: '/images/showcase-web.jpg',
    accent: '#C42CFF',
  },
] as const;

const WHO_STATEMENT_WORDS = [
  'Avira',
  'World',
  'is',
  'a',
  'creative',
  'digital',
  'studio',
  'focused',
  'on',
  'helping',
  'businesses',
  'establish',
  'and',
  'strengthen',
  'their',
  'digital',
  'presence',
  'through',
  'thoughtful',
  'design',
  'and',
  'technology.',
];

export const AboutPage: React.FC<AboutPageProps> = ({ isMenuOpen, onToggleMenu }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activePrinciple, setActivePrinciple] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Prepare SVG draw paths
      const drawPaths = gsap.utils.toArray<SVGPathElement>('.abt-draw-path');
      drawPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      // Top slim reading line
      gsap.fromTo(
        '.abt-progress',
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

      // 1. ABOUT HERO Entrance
      const heroTl = gsap.timeline({ delay: 0.06 });
      heroTl
        .fromTo(
          '.abt-hero__kicker-row',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.48, ease: 'power3.out' }
        )
        .fromTo(
          '.abt-hero__line',
          { yPercent: 112 },
          { yPercent: 0, duration: 0.8, stagger: 0.11, ease: 'power4.out' },
          '-=0.28'
        )
        .to(
          '.abt-hero__underline .abt-draw-path',
          { strokeDashoffset: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
          '-=0.35'
        )
        .fromTo(
          '.abt-hero__sub',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          '.abt-hero__plate',
          { y: 34, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.72, ease: 'power3.out' },
          '-=0.5'
        );

      // Gentle scroll parallax on Hero visual plate
      gsap.fromTo(
        '.abt-hero__plate-img',
        { scale: 1.08, y: 16 },
        {
          scale: 1,
          y: -16,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      // 2. WHO WE ARE: Progressive Word Scrub + Studio Print Depth
      gsap.fromTo(
        '.abt-who__word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.04,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-who',
            start: 'top 78%',
            end: 'center 46%',
            scrub: 0.38,
          },
        }
      );

      gsap.fromTo(
        '.abt-who__detail',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.55,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.abt-who__detail',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // 3. OUR VISION: Dark Contrast Curtain + Split Parallax
      gsap.fromTo(
        '.abt-vision__title-line',
        { yPercent: 110 },
        {
          yPercent: 0,
          duration: 0.75,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.abt-vision',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.abt-vision__media',
        { y: 38 },
        {
          y: -32,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-vision',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.abt-vision__statement',
        { y: -16 },
        {
          y: 20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-vision',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // 4. OUR MISSION: Masked Reveal + Highlighter Bar + Layered Prints
      gsap.fromTo(
        '.abt-mission__line',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.abt-mission',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.abt-mission__bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.55,
          delay: 0.18,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.abt-mission',
            start: 'top 78%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.abt-mission__print--primary',
        { y: 30 },
        {
          y: -20,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-mission__visuals',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.fromTo(
        '.abt-mission__print--secondary',
        { y: -18 },
        {
          y: 26,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-mission__visuals',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // 5. OUR APPROACH: Interactive Principles List Stagger
      gsap.fromTo(
        '.abt-approach__row',
        { y: 24, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.52,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.abt-approach__list',
            start: 'top 82%',
            once: true,
          },
        }
      );

      // 6. CLOSING SECTION: Headline Unmask & Halo Bloom
      gsap.fromTo(
        '.abt-closing__line',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.abt-closing',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.abt-closing__cta',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.48,
          delay: 0.14,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.abt-closing',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.abt-closing__halo',
        { scale: 0.75, opacity: 0.35 },
        {
          scale: 1.12,
          opacity: 0.85,
          ease: 'none',
          scrollTrigger: {
            trigger: '.abt-closing',
            start: 'top bottom',
            end: 'bottom bottom',
            scrub: 0.6,
          },
        }
      );

      if (document.fonts && document.fonts.ready) {
        document.fonts.ready.then(() => {
          ScrollTrigger.refresh();
        });
      }
    }, root);

    return () => ctx.revert();
  }, []);

  const currentPrinciple = APPROACH_PRINCIPLES[activePrinciple] ?? APPROACH_PRINCIPLES[0];

  return (
    <div ref={rootRef} className="about-page">
      <div className="abt-progress" aria-hidden="true" />
      <HeaderBar isMenuOpen={isMenuOpen} onToggleMenu={onToggleMenu} visible />

      {/* ==================== 1. ABOUT HERO ==================== */}
      <section className="abt-hero" aria-label="About Hero">
        <div className="abt-hero__inner">
          <div className="abt-hero__kicker-row">
            <span className="abt-kicker">ABOUT AVIRA WORLD</span>
            <span className="abt-hero__rule" aria-hidden="true" />
          </div>

          <h1 className="abt-hero__headline">
            <span className="abt-mask">
              <span className="abt-hero__line">MORE THAN A</span>
            </span>
            <span className="abt-mask">
              <span className="abt-hero__line abt-hero__line--accent">
                DIGITAL{' '}
                <span className="abt-hero__underline-wrap">
                  STUDIO.
                  <svg
                    viewBox="0 0 320 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="abt-hero__underline"
                    aria-hidden="true"
                  >
                    <path
                      className="abt-draw-path"
                      d="M4 14C92 7 218 7 314 13"
                      stroke="#123BFF"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <path
                      className="abt-draw-path"
                      d="M28 20C114 15 224 15 296 18"
                      stroke="#C42CFF"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <div className="abt-hero__grid">
            <div className="abt-hero__sub">
              <p className="abt-hero__lead">
                We are Avira World &mdash; a creative digital studio turning ideas into meaningful
                digital experiences.
              </p>
              <span className="abt-hero__script">Design. Technology. Purpose.</span>
            </div>

            <div className="abt-hero__plate">
              <img
                src="/images/collage-team.jpg"
                alt="Avira World creative studio collaboration"
                className="abt-hero__plate-img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. WHO WE ARE ==================== */}
      <section className="abt-who" aria-label="Who We Are">
        <div className="abt-who__inner">
          <div className="abt-who__left">
            <div className="abt-who__sticky">
              <span className="abt-kicker">01 / WHO WE ARE</span>
              <h2 className="abt-who__label">CREATIVE &amp; DIGITAL PRACTICE</h2>

              <div className="abt-who__frame">
                <img
                  src="/images/showcase-web.jpg"
                  alt="Design and digital craftsmanship at Avira World"
                />
              </div>
            </div>
          </div>

          <div className="abt-who__right">
            <p className="abt-who__manifesto">
              {WHO_STATEMENT_WORDS.map((word, idx) => (
                <React.Fragment key={idx}>
                  <span className="abt-who__word">{word}</span>{' '}
                </React.Fragment>
              ))}
            </p>

            <div className="abt-who__detail">
              <p>
                Every brand carries a distinct ambition. Our role is to translate that ambition into
                cohesive digital platforms, visual systems, and interactive touchpoints that feel
                unmistakably yours&mdash;built to hold attention and grow with your business.
              </p>
              <p>
                Instead of treating strategy, design, and engineering as separate steps, we bring
                them together in one focused studio workflow so every decision serves clarity,
                brand depth, and real performance.
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. OUR VISION ==================== */}
      <section className="abt-vision" aria-label="Our Vision">
        <div className="abt-vision__leak abt-vision__leak--left" aria-hidden="true" />
        <div className="abt-vision__leak abt-vision__leak--right" aria-hidden="true" />

        <div className="abt-vision__inner">
          <span className="abt-kicker abt-kicker--magenta">02 / OUR VISION</span>

          <h2 className="abt-vision__headline">
            <span className="abt-mask">
              <span className="abt-vision__title-line">SHAPING</span>
            </span>
            <span className="abt-mask">
              <span className="abt-vision__title-line abt-vision__title-line--accent">
                WHAT&apos;S NEXT.
              </span>
            </span>
          </h2>

          <div className="abt-vision__split">
            <div className="abt-vision__statement">
              <p className="abt-vision__lead">
                Technology moves fast, and digital expectations shift faster. We believe brands
                should not merely keep pace&mdash;they should define how audiences experience their
                category.
              </p>
              <p className="abt-vision__copy">
                Our vision is to build thoughtful, memorable digital experiences that help modern
                businesses stand apart, connect authentically with people, and move forward with
                clarity in a constantly evolving digital landscape.
              </p>
            </div>

            <div className="abt-vision__media">
              <img
                src="/images/showcase-social.jpg"
                alt="Forward-looking creative production at Avira World"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. OUR MISSION ==================== */}
      <section className="abt-mission" aria-label="Our Mission">
        <div className="abt-mission__inner">
          <div className="abt-mission__top">
            <span className="abt-kicker">03 / OUR MISSION</span>
            <h2 className="abt-mission__headline">
              <span className="abt-mask">
                <span className="abt-mission__line">IDEAS INTO</span>
              </span>
              <span className="abt-mask">
                <span className="abt-mission__line">
                  <span className="abt-mission__impact">
                    IMPACT.
                    <span className="abt-mission__bar" aria-hidden="true" />
                  </span>
                </span>
              </span>
            </h2>
          </div>

          <div className="abt-mission__grid">
            <div className="abt-mission__copy-col">
              <p className="abt-mission__lead">
                Great ideas only matter when they work in the real world.
              </p>
              <p className="abt-mission__body">
                Our mission is to pair bold creativity with reliable engineering and practical
                thinking&mdash;turning concepts into clean, purposeful digital solutions that deliver
                lasting value for our partners and the people they serve.
              </p>

              <div className="abt-mission__pillars">
                <div className="abt-mission__pillar">
                  <strong>CREATIVITY</strong>
                  <span>Distinctive direction that gives every project a voice of its own.</span>
                </div>
                <div className="abt-mission__pillar">
                  <strong>TECHNOLOGY</strong>
                  <span>Fast, dependable builds engineered for real-world usability.</span>
                </div>
                <div className="abt-mission__pillar">
                  <strong>PRACTICAL THINKING</strong>
                  <span>Clear solutions focused on usability, reach, and measurable outcomes.</span>
                </div>
              </div>
            </div>

            <div className="abt-mission__visuals">
              <div className="abt-mission__print abt-mission__print--primary">
                <img
                  src="/images/service-graphic-design.jpg"
                  alt="Editorial graphic and visual craft"
                />
              </div>
              <div className="abt-mission__print abt-mission__print--secondary">
                <img
                  src="/images/custom-software.jpg"
                  alt="Digital architecture and engineering"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 5. OUR APPROACH ==================== */}
      <section className="abt-approach" aria-label="Our Approach">
        <div className="abt-approach__inner">
          <div className="abt-approach__header">
            <div>
              <span className="abt-kicker">04 / OUR APPROACH</span>
              <h2 className="abt-approach__title">PRINCIPLES WE BUILD BY</h2>
            </div>
            <p className="abt-approach__lead">
              Five core principles that shape how we think, design, and build every digital
              experience.
            </p>
          </div>

          <div className="abt-approach__split">
            <div className="abt-approach__list" role="list">
              {APPROACH_PRINCIPLES.map((item, idx) => {
                const isActive = idx === activePrinciple;
                return (
                  <button
                    key={item.num}
                    type="button"
                    role="listitem"
                    className={`abt-approach__row ${isActive ? 'is-active' : ''}`}
                    style={{ '--abt-accent': item.accent } as React.CSSProperties}
                    onMouseEnter={() => setActivePrinciple(idx)}
                    onClick={() => setActivePrinciple(idx)}
                  >
                    <div className="abt-approach__row-head">
                      <span className="abt-approach__num">{item.num}</span>
                      <span className="abt-approach__name">{item.title}</span>
                      <span className="abt-approach__arrow" aria-hidden="true">
                        &rarr;
                      </span>
                    </div>
                    <p className="abt-approach__summary">{item.summary}</p>
                  </button>
                );
              })}
            </div>

            <div className="abt-approach__stage">
              <div className="abt-approach__preview">
                <img
                  key={currentPrinciple.image}
                  src={currentPrinciple.image}
                  alt={currentPrinciple.title}
                  className="abt-approach__preview-img"
                />
                <div className="abt-approach__preview-caption">
                  <span>{currentPrinciple.num}</span>
                  <strong>{currentPrinciple.title}</strong>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 6. CLOSING SECTION & FOOTER ==================== */}
      <section className="abt-closing" aria-label="Start a Conversation">
        <div className="abt-closing__halo" aria-hidden="true" />

        <div className="abt-closing__inner">
          <span className="abt-kicker abt-kicker--magenta">AVIRA WORLD</span>
          <h2 className="abt-closing__headline">
            <span className="abt-mask">
              <span className="abt-closing__line">LET&apos;S CREATE</span>
            </span>
            <span className="abt-mask">
              <span className="abt-closing__line abt-closing__line--accent">
                WHAT&apos;S NEXT.
              </span>
            </span>
          </h2>

          <Link to="/contact" className="abt-closing__cta">
            START A CONVERSATION <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <nav className="abt-footer-nav" aria-label="Site Navigation">
          <Link to="/">HOME</Link>
          <Link to="/about" className="is-active">
            ABOUT
          </Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/approach">APPROACH</Link>
          <Link to="/contact">CONTACT</Link>
        </nav>

        <div className="footer-legal">
          <div className="footer-legal__socials">
            <a href="https://linkedin.com" target="_blank" rel="noreferrer">
              LINKEDIN
            </a>
            <a href="https://instagram.com" target="_blank" rel="noreferrer">
              INSTAGRAM
            </a>
            <a href="https://behance.net" target="_blank" rel="noreferrer">
              BEHANCE
            </a>
          </div>
          <p className="footer-legal__copy">
            CREATIVE &amp; DIGITAL STUDIO &mdash; <strong>AVIRA WORLD</strong> &copy; ALL RIGHTS
            RESERVED 2026
          </p>
        </div>
      </section>
    </div>
  );
};
