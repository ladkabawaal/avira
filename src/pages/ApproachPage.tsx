import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderBar } from '../components/Header';
import '../styles/approach.css';

gsap.registerPlugin(ScrollTrigger);

interface ApproachPageProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const PROCESS_STAGES = [
  {
    number: '01',
    title: 'DISCOVER',
    subtitle: 'Understanding & Context',
    description:
      'We begin by understanding the business, its goals, audience and requirements.',
    image: '/images/collage-team.jpg',
    accent: '#123BFF',
  },
  {
    number: '02',
    title: 'DEFINE',
    subtitle: 'Direction & Strategy',
    description:
      'We establish the direction, identify priorities and create a clear project strategy.',
    image: '/images/inset-web.jpg',
    accent: '#6A24FF',
  },
  {
    number: '03',
    title: 'DESIGN',
    subtitle: 'Visual Concepts & Experience',
    description:
      'We translate ideas into thoughtful visual concepts and meaningful experiences.',
    image: '/images/service-graphic-design.jpg',
    accent: '#C42CFF',
  },
  {
    number: '04',
    title: 'DEVELOP',
    subtitle: 'Execution & Technology',
    description:
      'We bring the approved direction to life through careful execution and technology.',
    image: '/images/custom-software.jpg',
    accent: '#123BFF',
  },
  {
    number: '05',
    title: 'REFINE',
    subtitle: 'Polish, Quality & Consistency',
    description:
      'We review, improve and fine-tune the final outcome to ensure quality and consistency.',
    image: '/images/service-maintenance.jpg',
    accent: '#C42CFF',
  },
] as const;

const GUIDING_PRINCIPLES = [
  {
    num: '01',
    title: 'Purpose Before Decoration',
    note: 'Every visual element exists to clarify, guide, or elevate the message—never as empty visual noise.',
    accent: '#123BFF',
  },
  {
    num: '02',
    title: 'Creativity With Direction',
    note: 'Original expression works hardest when anchored in brand context, audience perception, and intent.',
    accent: '#6A24FF',
  },
  {
    num: '03',
    title: 'Details Matter',
    note: 'Typography, pacing, responsiveness, and interaction nuance quietly separate thoughtful work from ordinary builds.',
    accent: '#C42CFF',
  },
  {
    num: '04',
    title: 'Quality Over Shortcuts',
    note: 'Clean execution and dependable structure take precedence over quick fixes that compromise longevity.',
    accent: '#123BFF',
  },
  {
    num: '05',
    title: 'Continuous Improvement',
    note: 'We test, observe, question, and refine at every milestone so the work keeps getting sharper.',
    accent: '#C42CFF',
  },
] as const;

const PHILOSOPHY_WORDS = [
  'Successful',
  'digital',
  'work',
  'requires',
  'more',
  'than',
  'just',
  'design',
  'or',
  'technology.',
  'Every',
  'decision',
  'should',
  'have',
  'a',
  'purpose,',
  'every',
  'detail',
  'should',
  'have',
  'a',
  'reason,',
  'and',
  'every',
  'solution',
  'should',
  'serve',
  'a',
  'clear',
  'objective.',
];

export const ApproachPage: React.FC<ApproachPageProps> = ({ isMenuOpen, onToggleMenu }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [activeStage, setActiveStage] = useState(0);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Prepare SVG draw strokes
      const drawPaths = gsap.utils.toArray<SVGPathElement>('.apr-draw-path');
      drawPaths.forEach((p) => {
        const len = p.getTotalLength();
        gsap.set(p, { strokeDasharray: len, strokeDashoffset: len });
      });

      // Global top scroll progress line
      gsap.fromTo(
        '.apr-progress',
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

      // 1. HERO Entrance & Draw Accent
      const heroTl = gsap.timeline({ delay: 0.06 });
      heroTl
        .fromTo(
          '.apr-hero__pill-row',
          { y: 14, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.45, ease: 'power3.out' }
        )
        .fromTo(
          '.apr-hero__line',
          { yPercent: 112 },
          { yPercent: 0, duration: 0.78, stagger: 0.11, ease: 'power4.out' },
          '-=0.26'
        )
        .to(
          '.apr-hero__underline .apr-draw-path',
          { strokeDashoffset: 0, duration: 0.55, stagger: 0.08, ease: 'power2.out' },
          '-=0.34'
        )
        .fromTo(
          '.apr-hero__support',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          '-=0.35'
        )
        .fromTo(
          '.apr-hero__visual',
          { y: 32, opacity: 0, scale: 0.96 },
          { y: 0, opacity: 1, scale: 1, duration: 0.72, ease: 'power3.out' },
          '-=0.48'
        );

      gsap.fromTo(
        '.apr-hero__img',
        { scale: 1.08, y: 14 },
        {
          scale: 1,
          y: -14,
          ease: 'none',
          scrollTrigger: {
            trigger: '.apr-hero',
            start: 'top top',
            end: 'bottom top',
            scrub: 0.45,
          },
        }
      );

      // 2. OUR PHILOSOPHY: Progressive Word Scrub + Trio Pillars
      gsap.fromTo(
        '.apr-phil__line',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.7,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.apr-phil',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.apr-phil__word',
        { opacity: 0.2 },
        {
          opacity: 1,
          stagger: 0.035,
          ease: 'none',
          scrollTrigger: {
            trigger: '.apr-phil__body',
            start: 'top 82%',
            end: 'center 48%',
            scrub: 0.35,
          },
        }
      );

      gsap.fromTo(
        '.apr-phil__tenet',
        { y: 22, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.08,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.apr-phil__tenets',
            start: 'top 86%',
            once: true,
          },
        }
      );

      // 3. OUR PROCESS: Connected 5-Stage Journey + SVG Connector Draw
      gsap.to('.apr-process__connector-path', {
        strokeDashoffset: 0,
        ease: 'none',
        scrollTrigger: {
          trigger: '.apr-process__journey',
          start: 'top 60%',
          end: 'bottom 70%',
          scrub: 0.4,
        },
      });

      gsap.utils.toArray<HTMLElement>('.apr-stage').forEach((stage, idx) => {
        ScrollTrigger.create({
          trigger: stage,
          start: 'top 52%',
          end: 'bottom 48%',
          onEnter: () => setActiveStage(idx),
          onEnterBack: () => setActiveStage(idx),
        });

        gsap.fromTo(
          stage,
          { y: 30, opacity: 0.25 },
          {
            y: 0,
            opacity: 1,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: stage,
              start: 'top 90%',
              end: 'top 56%',
              scrub: 0.35,
            },
          }
        );
      });

      // 4. WHAT GUIDES US: Alternating Horizontal Editorial Reveals
      gsap.fromTo(
        '.apr-guides__title',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.65,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.apr-guides',
            start: 'top 82%',
            once: true,
          },
        }
      );

      gsap.utils.toArray<HTMLElement>('.apr-guide-row').forEach((row, idx) => {
        gsap.fromTo(
          row,
          { x: idx % 2 === 0 ? -24 : 24, opacity: 0 },
          {
            x: 0,
            opacity: 1,
            duration: 0.55,
            ease: 'power3.out',
            scrollTrigger: {
              trigger: row,
              start: 'top 88%',
              once: true,
            },
          }
        );
      });

      // 5. CLOSING SECTION
      gsap.fromTo(
        '.apr-closing__line',
        { yPercent: 112 },
        {
          yPercent: 0,
          duration: 0.72,
          stagger: 0.1,
          ease: 'power4.out',
          scrollTrigger: {
            trigger: '.apr-closing',
            start: 'top 84%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.apr-closing__sub, .apr-closing__cta',
        { y: 18, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          stagger: 0.1,
          duration: 0.5,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.apr-closing',
            start: 'top 80%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.apr-closing__halo',
        { scale: 0.75, opacity: 0.35 },
        {
          scale: 1.12,
          opacity: 0.88,
          ease: 'none',
          scrollTrigger: {
            trigger: '.apr-closing',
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

  const currentStage = PROCESS_STAGES[activeStage] ?? PROCESS_STAGES[0];

  const scrollToStage = (idx: number) => {
    const el = document.getElementById(`approach-stage-${idx}`);
    el?.scrollIntoView({ behavior: 'smooth', block: 'center' });
  };

  return (
    <div ref={rootRef} className="approach-page">
      <div className="apr-progress" aria-hidden="true" />
      <HeaderBar isMenuOpen={isMenuOpen} onToggleMenu={onToggleMenu} visible />

      {/* ==================== 1. HERO SECTION ==================== */}
      <section className="apr-hero" aria-label="Approach Hero">
        <div className="apr-hero__inner">
          <div className="apr-hero__pill-row">
            <span className="apr-eyebrow">THE WAY WE WORK</span>
            <span className="apr-hero__divider" aria-hidden="true" />
          </div>

          <h1 className="apr-hero__headline">
            <span className="apr-mask">
              <span className="apr-hero__line">THOUGHTFUL BY DESIGN.</span>
            </span>
            <span className="apr-mask">
              <span className="apr-hero__line apr-hero__line--accent">
                PURPOSEFUL BY{' '}
                <span className="apr-hero__underline-wrap">
                  NATURE.
                  <svg
                    viewBox="0 0 320 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="apr-hero__underline"
                    aria-hidden="true"
                  >
                    <path
                      className="apr-draw-path"
                      d="M4 14C92 7 218 7 314 13"
                      stroke="#123BFF"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <path
                      className="apr-draw-path"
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

          <div className="apr-hero__bottom">
            <div className="apr-hero__support">
              <p className="apr-hero__lead">
                Every great outcome starts with a clear vision. We combine creative thinking,
                strategic direction and thoughtful execution to turn ideas into meaningful digital
                experiences.
              </p>
              <button
                type="button"
                className="apr-hero__jump"
                onClick={() => scrollToStage(0)}
              >
                <span>EXPLORE OUR PROCESS</span>
                <span aria-hidden="true">&darr;</span>
              </button>
            </div>

            <div className="apr-hero__visual">
              <img
                src="/images/inset-web.jpg"
                alt="Strategic planning and layout direction at Avira World"
                className="apr-hero__img"
              />
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 2. OUR PHILOSOPHY ==================== */}
      <section className="apr-phil" aria-label="Our Philosophy">
        <div className="apr-phil__inner">
          <div className="apr-phil__head">
            <span className="apr-eyebrow">OUR PHILOSOPHY</span>
            <h2 className="apr-phil__headline">
              <span className="apr-mask">
                <span className="apr-phil__line">GOOD WORK STARTS</span>
              </span>
              <span className="apr-mask">
                <span className="apr-phil__line apr-phil__line--violet">WITH GOOD THINKING.</span>
              </span>
            </h2>
          </div>

          <div className="apr-phil__split">
            <div className="apr-phil__media">
              <img
                src="/images/service-graphic-design.jpg"
                alt="Intentional composition and design craft"
              />
            </div>

            <div className="apr-phil__content">
              <p className="apr-phil__body">
                {PHILOSOPHY_WORDS.map((word, idx) => (
                  <React.Fragment key={idx}>
                    <span className="apr-phil__word">{word}</span>{' '}
                  </React.Fragment>
                ))}
              </p>

              <div className="apr-phil__tenets">
                <div className="apr-phil__tenet">
                  <span>01</span>
                  <div>
                    <strong>PURPOSE IN EVERY DECISION</strong>
                    <p>Nothing added without strategic intent behind it.</p>
                  </div>
                </div>
                <div className="apr-phil__tenet">
                  <span>02</span>
                  <div>
                    <strong>REASON BEHIND EVERY DETAIL</strong>
                    <p>Craft that strengthens usability and brand clarity.</p>
                  </div>
                </div>
                <div className="apr-phil__tenet">
                  <span>03</span>
                  <div>
                    <strong>CLARITY AT EVERY OBJECTIVE</strong>
                    <p>Solutions structured to serve real user and business needs.</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 3. OUR PROCESS (5-STAGE CONNECTED VISUAL JOURNEY) ==================== */}
      <section className="apr-process" aria-label="Our Process">
        <div className="apr-process__leak apr-process__leak--left" aria-hidden="true" />
        <div className="apr-process__leak apr-process__leak--right" aria-hidden="true" />

        <div className="apr-process__inner">
          <div className="apr-process__header">
            <div>
              <span className="apr-eyebrow apr-eyebrow--magenta">OUR PROCESS</span>
              <h2 className="apr-process__title">HOW AN IDEA TAKES SHAPE</h2>
            </div>
            <p className="apr-process__counter">
              STAGE {currentStage.number} / 05 &mdash; {currentStage.title}
            </p>
          </div>

          <div className="apr-process__journey">
            {/* Left Pinned Stage Navigator + Living Visual Preview */}
            <aside className="apr-process__sticky" aria-label="Process Journey Navigation">
              <div className="apr-process__compass">
                <svg
                  viewBox="0 0 24 220"
                  fill="none"
                  className="apr-process__svg"
                  aria-hidden="true"
                >
                  <path
                    d="M12 10V210"
                    stroke="rgba(255,255,255,0.16)"
                    strokeWidth="2"
                    strokeLinecap="round"
                  />
                  <path
                    className="apr-draw-path apr-process__connector-path"
                    d="M12 10V210"
                    stroke="url(#aprPathGrad)"
                    strokeWidth="2.5"
                    strokeLinecap="round"
                  />
                  <defs>
                    <linearGradient id="aprPathGrad" x1="12" y1="10" x2="12" y2="210" gradientUnits="userSpaceOnUse">
                      <stop stopColor="#123BFF" />
                      <stop offset="0.5" stopColor="#6A24FF" />
                      <stop offset="1" stopColor="#C42CFF" />
                    </linearGradient>
                  </defs>
                </svg>

                <div className="apr-process__dots">
                  {PROCESS_STAGES.map((stage, idx) => (
                    <button
                      key={stage.number}
                      type="button"
                      className={`apr-process__dot-btn ${idx === activeStage ? 'is-active' : ''}`}
                      onClick={() => scrollToStage(idx)}
                    >
                      <span className="apr-process__dot" />
                      <span className="apr-process__dot-label">
                        {stage.number} &mdash; {stage.title}
                      </span>
                    </button>
                  ))}
                </div>
              </div>

              <div className="apr-process__preview">
                <img
                  key={currentStage.image}
                  src={currentStage.image}
                  alt={currentStage.title}
                  className="apr-process__preview-img"
                />
                <div className="apr-process__preview-bar">
                  <span>{currentStage.number}</span>
                  <strong>{currentStage.subtitle}</strong>
                </div>
              </div>
            </aside>

            {/* Right Connected Five-Stage Editorial Chapters */}
            <div className="apr-process__track">
              {PROCESS_STAGES.map((stage, idx) => (
                <article
                  id={`approach-stage-${idx}`}
                  key={stage.number}
                  className={`apr-stage ${idx === activeStage ? 'is-active' : ''}`}
                  style={{ '--apr-accent': stage.accent } as React.CSSProperties}
                >
                  <div className="apr-stage__meta">
                    <span className="apr-stage__num">{stage.number}</span>
                    <span className="apr-stage__rule" aria-hidden="true" />
                    <span className="apr-stage__sub">{stage.subtitle}</span>
                  </div>

                  <h3 className="apr-stage__title">
                    {stage.number} &mdash; {stage.title}
                  </h3>
                  <p className="apr-stage__desc">{stage.description}</p>

                  {/* Mobile inline image */}
                  <div className="apr-stage__mobile-img">
                    <img src={stage.image} alt={stage.title} />
                  </div>
                </article>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* ==================== 4. WHAT GUIDES US ==================== */}
      <section className="apr-guides" aria-label="What Guides Us">
        <div className="apr-guides__inner">
          <div className="apr-guides__header">
            <span className="apr-eyebrow">WHAT GUIDES US</span>
            <h2 className="apr-guides__title">FIVE STANDARDS BEHIND EVERY BUILD</h2>
          </div>

          <div className="apr-guides__rows">
            {GUIDING_PRINCIPLES.map((item) => (
              <div
                key={item.num}
                className="apr-guide-row"
                style={{ '--apr-accent': item.accent } as React.CSSProperties}
              >
                <span className="apr-guide-row__num">{item.num}</span>
                <h3 className="apr-guide-row__title">{item.title}</h3>
                <p className="apr-guide-row__note">{item.note}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 5. CLOSING SECTION & FOOTER ==================== */}
      <section className="apr-closing" aria-label="Start Together">
        <div className="apr-closing__halo" aria-hidden="true" />

        <div className="apr-closing__inner">
          <span className="apr-eyebrow apr-eyebrow--magenta">NEXT STEP</span>
          <h2 className="apr-closing__headline">
            <span className="apr-mask">
              <span className="apr-closing__line">EVERY GREAT PROJECT</span>
            </span>
            <span className="apr-mask">
              <span className="apr-closing__line apr-closing__line--accent">
                STARTS SOMEWHERE.
              </span>
            </span>
          </h2>

          <p className="apr-closing__sub">
            Have an idea in mind? Let&apos;s turn it into something meaningful.
          </p>

          <Link to="/contact" className="apr-closing__cta">
            LET&apos;S WORK TOGETHER <span aria-hidden="true">&rarr;</span>
          </Link>
        </div>

        <nav className="apr-footer-nav" aria-label="Site Navigation">
          <Link to="/">HOME</Link>
          <Link to="/about">ABOUT</Link>
          <Link to="/services">SERVICES</Link>
          <Link to="/approach" className="is-active">
            APPROACH
          </Link>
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
