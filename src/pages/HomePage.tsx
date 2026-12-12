import React, { useEffect, useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import {
  AVIRA_SERVICES,
  FOOTER_TILES,
  HERO_MONTAGE_IMAGES,
  NEWS_COLLAGE_ITEMS,
  SHOWCASE_CARDS,
  SHOWREEL_IMAGES,
} from '../data/homeData';
import {
  BrandsUnderlineDoodle,
  CurvedArrowLeft,
  CurvedArrowRight,
  DoubleChevronDoodle,
  ForwardArrowCircleDoodle,
  LearnMoreScribble,
  ManifestoUnderlineDoodle,
  SmallCrossDoodle,
  TurnCircleDoodle,
} from '../components/Doodles';
import { HeaderBar } from '../components/Header';
import { ShowreelModal } from '../components/ShowreelModal';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const MANIFESTO_LINES = [
  'A DESIGN DRIVEN',
  'CREATIVE',
  'AND',
  'DIGITAL STUDIO',
  'BUILT FOR',
  'AMBITIOUS',
  'BRANDS',
];

const HERO_KICKER_WORDS = ['WE', 'TURN', 'BRANDS', 'INTO'];
const HERO_GIANT_LETTERS = ['E', 'X', 'P', 'E', 'R', 'I', 'E', 'N', 'C', 'E', 'S'];
const FOOTER_LETTERS = ['A', 'V', 'I', 'R', 'A', ' ', 'W', 'O', 'R', 'L', 'D'];

export const HomePage: React.FC<HomePageProps> = ({ isMenuOpen, onToggleMenu }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const [heroFrame, setHeroFrame] = useState(0);
  const [reelFrame, setReelFrame] = useState(0);
  const [isReelOpen, setIsReelOpen] = useState(false);
  const [showFixedHeader, setShowFixedHeader] = useState(false);

  // Preload montage & reel frames and cycle active frames
  useEffect(() => {
    [...HERO_MONTAGE_IMAGES, ...SHOWREEL_IMAGES].forEach((src) => {
      const img = new Image();
      img.src = src;
    });

    const heroTimer = window.setInterval(() => {
      setHeroFrame((prev) => (prev + 1) % HERO_MONTAGE_IMAGES.length);
    }, 1500);

    const reelTimer = window.setInterval(() => {
      setReelFrame((prev) => (prev + 1) % SHOWREEL_IMAGES.length);
    }, 950);

    return () => {
      window.clearInterval(heroTimer);
      window.clearInterval(reelTimer);
    };
  }, []);

  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      // Prepare all SVG stroke-dasharray / stroke-dashoffset for clean draw-in animations
      const doodlePaths = gsap.utils.toArray<SVGPathElement>('.doodle-path');
      doodlePaths.forEach((path) => {
        const length = path.getTotalLength();
        gsap.set(path, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      // 1. Page-load Preloader -> Hero Reveal Timeline
      gsap.set('.hero-content', { opacity: 0 });
      gsap.set('.hero-kicker-word', { y: 24, opacity: 0 });
      gsap.set('.hero-giant-letter', { yPercent: 112 });
      gsap.set('.hero-box__header-slot', { opacity: 0 });

      const introTl = gsap.timeline({ delay: 0.15 });
      introTl
        .fromTo(
          '.hero-preloader-word',
          { opacity: 0, scale: 0.94 },
          { opacity: 1, scale: 1, duration: 0.35, ease: 'power2.out' }
        )
        .to('.hero-preloader-word', {
          opacity: 0,
          scale: 1.06,
          duration: 0.35,
          delay: 0.32,
          ease: 'power2.in',
        })
        .set('.hero-content', { opacity: 1 }, '-=0.1')
        .to(
          '.hero-kicker-word',
          {
            y: 0,
            opacity: 1,
            duration: 0.38,
            stagger: 0.11,
            ease: 'power3.out',
          },
          '-=0.05'
        )
        .to(
          '.hero-turn-circle .doodle-path',
          {
            strokeDashoffset: 0,
            duration: 0.45,
            ease: 'power2.inOut',
          },
          '-=0.35'
        )
        .to(
          '.hero-brands-underline .doodle-path',
          {
            strokeDashoffset: 0,
            duration: 0.38,
            stagger: 0.07,
            ease: 'power2.out',
          },
          '-=0.22'
        )
        .to(
          '.hero-giant-letter',
          {
            yPercent: 0,
            duration: 0.65,
            stagger: { amount: 0.34, from: 'center' },
            ease: 'power4.out',
          },
          '-=0.45'
        )
        .to(
          '.hero-box__header-slot',
          {
            opacity: 1,
            duration: 0.35,
            ease: 'power2.out',
          },
          '-=0.25'
        );

      // 2. Scroll-Scrubbed Hero Box Expansion (centered frame -> full viewport)
      gsap.fromTo(
        '.hero-box',
        { '--hero-p': 0 },
        {
          '--hero-p': 1,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-runway',
            start: 'top top',
            end: 'top+=580 top',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      gsap.fromTo(
        '.hero-content',
        { scale: 1 },
        {
          scale: 1.06,
          ease: 'none',
          scrollTrigger: {
            trigger: '.hero-runway',
            start: 'top top',
            end: 'top+=580 top',
            scrub: 0.35,
            invalidateOnRefresh: true,
          },
        }
      );

      ScrollTrigger.create({
        trigger: '.hero-runway',
        start: 'top+=660 top',
        onEnter: () => setShowFixedHeader(true),
        onLeaveBack: () => setShowFixedHeader(false),
      });

      // 3. Manifesto Film-Frame Progressive Reveal & Scribble Parallax
      gsap.fromTo(
        '.manifesto-line',
        { opacity: 0.14, y: 28, filter: 'blur(5px)' },
        {
          opacity: 1,
          y: 0,
          filter: 'blur(0px)',
          stagger: 0.08,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top 85%',
            end: 'center 52%',
            scrub: 0.55,
          },
        }
      );

      gsap.fromTo(
        ['.manifesto-script-line1', '.manifesto-script-line2'],
        { opacity: 0, y: 18 },
        {
          opacity: 1,
          y: 0,
          duration: 0.55,
          stagger: 0.16,
          ease: 'power3.out',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top 62%',
            once: true,
          },
        }
      );

      gsap.fromTo(
        '.manifesto-script-accent__bar',
        { scaleX: 0 },
        {
          scaleX: 1,
          duration: 0.45,
          delay: 0.28,
          ease: 'power2.out',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top 62%',
            once: true,
          },
        }
      );

      gsap.to('.manifesto-doodle-cross-1', {
        y: -55,
        rotation: 24,
        ease: 'none',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.manifesto-doodle-cross-2', {
        y: 65,
        rotation: -20,
        ease: 'none',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.to('.manifesto-doodle-chevron', {
        y: -40,
        ease: 'none',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top bottom',
          end: 'bottom top',
          scrub: 0.5,
        },
      });

      gsap.fromTo(
        '.manifesto-script-overlay',
        { y: 26 },
        {
          y: -28,
          ease: 'none',
          scrollTrigger: {
            trigger: '.manifesto-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.to('.manifesto-section .doodle-path', {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: 0.1,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.manifesto-section',
          start: 'top 65%',
          once: true,
        },
      });

      // 4. PLAY Section letter stack parallax
      gsap.fromTo(
        '.play-letter-stack',
        { y: 24 },
        {
          y: -24,
          ease: 'none',
          scrollTrigger: {
            trigger: '.play-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      // 5. Stacked Full-Bleed Showcase Cards — Multi-Plane Parallax (settles cleanly as each sticky card reaches top: 0)
      const showcaseCards = gsap.utils.toArray<HTMLElement>('.showcase-card');
      showcaseCards.forEach((card) => {
        const bg = card.querySelector('.showcase-card__bg');
        const inset = card.querySelector('.showcase-card__inset-wrap');
        const title = card.querySelector('.showcase-card__title');

        if (bg) {
          gsap.fromTo(
            bg,
            { scale: 1.08 },
            {
              scale: 1,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top top',
                scrub: 0.25,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (title) {
          gsap.fromTo(
            title,
            { y: 28 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top top',
                scrub: 0.25,
                invalidateOnRefresh: true,
              },
            }
          );
        }

        if (inset) {
          gsap.fromTo(
            inset,
            { y: 56 },
            {
              y: 0,
              ease: 'none',
              scrollTrigger: {
                trigger: card,
                start: 'top bottom',
                end: 'top top',
                scrub: 0.25,
                invalidateOnRefresh: true,
              },
            }
          );
        }
      });

      // 6. DIGITAL EDGE Collage Parallax + Curved Blue Arrows Draw-In
      gsap.fromTo(
        '.edge-thumb-left',
        { y: 34, rotation: -10 },
        {
          y: -26,
          rotation: -4,
          ease: 'none',
          scrollTrigger: {
            trigger: '.edge-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '.edge-thumb-right',
        { y: 44, rotation: 9 },
        {
          y: -32,
          rotation: 3,
          ease: 'none',
          scrollTrigger: {
            trigger: '.edge-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.6,
          },
        }
      );

      gsap.fromTo(
        '.edge-center-photo',
        { y: 28, rotation: -6 },
        {
          y: 4,
          rotation: -2,
          ease: 'none',
          scrollTrigger: {
            trigger: '.edge-section',
            start: 'top bottom',
            end: 'bottom top',
            scrub: 0.5,
          },
        }
      );

      gsap.to('.edge-section .doodle-path', {
        strokeDashoffset: 0,
        duration: 0.85,
        stagger: 0.15,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.edge-section',
          start: 'top 65%',
          once: true,
        },
      });

      // 7. NEWS Polaroid Collage Parallax & Doodle Draw-In
      gsap.fromTo(
        '.news-title',
        { y: -12 },
        {
          y: 0,
          ease: 'none',
          scrollTrigger: {
            trigger: '.news-section',
            start: 'top bottom',
            end: 'top 30%',
            scrub: 0.35,
          },
        }
      );

      const polaroidSpeeds = [-16, -34, -28, -46];
      gsap.utils.toArray<HTMLElement>('.news-polaroid-row').forEach((row, idx) => {
        gsap.fromTo(
          row,
          { y: 28 },
          {
            y: polaroidSpeeds[idx] ?? -28,
            ease: 'none',
            scrollTrigger: {
              trigger: '.news-section',
              start: 'top bottom',
              end: 'bottom top',
              scrub: 0.4,
            },
          }
        );
      });

      gsap.to('.news-section .doodle-path', {
        strokeDashoffset: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power2.out',
        scrollTrigger: {
          trigger: '.news-section',
          start: 'top 60%',
          once: true,
        },
      });

      // 8. Footer Giant AVIRA WORLD Letter Stagger Wave Settle (settles cleanly before page bottom)
      const offsets = [10, 18, 26, 34, 42, 42, 34, 26, 18, 10];
      gsap.utils.toArray<HTMLElement>('.footer-letter').forEach((letter, idx) => {
        gsap.fromTo(
          letter,
          { yPercent: offsets[idx] ?? 36 },
          {
            yPercent: 0,
            ease: 'none',
            scrollTrigger: {
              trigger: '.aw-footer',
              start: 'top 95%',
              end: 'top 42%',
              scrub: 0.25,
              invalidateOnRefresh: true,
            },
          }
        );
      });
    }, root);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={rootRef} className="avira-home">
      {/* Subtle Analog Film Grain Overlay */}
      <div className="film-grain" aria-hidden="true" />

      {/* Persistent Header after Hero scrolls past */}
      <HeaderBar
        isMenuOpen={isMenuOpen}
        onToggleMenu={onToggleMenu}
        visible={showFixedHeader || isMenuOpen}
      />

      {/* ==================== SECTION 1: PRELOADER + EXPANDING HERO ==================== */}
      <section className="hero-runway" aria-label="Avira World Introduction">
        <div className="hero-sticky">
          {/* Outer Cultural Video/Image Montage */}
          <div
            className="hero-montage"
            aria-hidden="true"
            style={{
              backgroundImage: `url(${HERO_MONTAGE_IMAGES[(heroFrame + HERO_MONTAGE_IMAGES.length - 1) % HERO_MONTAGE_IMAGES.length]})`,
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          >
            <img
              key={HERO_MONTAGE_IMAGES[heroFrame]}
              src={HERO_MONTAGE_IMAGES[heroFrame]}
              alt="Avira World creative montage"
              className="hero-montage__slide is-active"
            />
            <div className="hero-montage__vignette" />
          </div>

          {/* Centered Dark Stage Box (expands to 100vw x 100vh on scroll) */}
          <div className="hero-box">
            <div className="hero-box__header-slot">
              <HeaderBar
                insideHero
                isMenuOpen={isMenuOpen}
                onToggleMenu={onToggleMenu}
                visible={!showFixedHeader}
              />
            </div>

            <div className="hero-preloader-word" aria-hidden="true">
              AVIRA
            </div>

            <div className="hero-content">
              <h1 className="hero-kicker-row">
                {HERO_KICKER_WORDS.map((word) => {
                  if (word === 'TURN') {
                    return (
                      <span key={word} className="hero-kicker-word hero-turn-wrap">
                        <span>TURN</span>
                        <TurnCircleDoodle className="hero-turn-circle" />
                      </span>
                    );
                  }
                  if (word === 'BRANDS') {
                    return (
                      <span key={word} className="hero-kicker-word hero-brands-wrap">
                        <span>BRANDS</span>
                        <BrandsUnderlineDoodle className="hero-brands-underline" />
                      </span>
                    );
                  }
                  return (
                    <span key={word} className="hero-kicker-word">
                      {word}
                    </span>
                  );
                })}
              </h1>

              <div className="hero-giant-mask">
                <span className="hero-giant-word" aria-label="EXPERIENCES">
                  {HERO_GIANT_LETTERS.map((letter, idx) => (
                    <span key={`${letter}-${idx}`} className="hero-giant-letter">
                      {letter}
                    </span>
                  ))}
                </span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 2: MANIFESTO FILM FRAME ==================== */}
      <section className="manifesto-section" aria-label="Studio Manifesto">
        <div className="light-leak-left" aria-hidden="true" />
        <div className="light-leak-right" aria-hidden="true" />

        <div className="manifesto-inner">
          <div className="manifesto-stack">
            {MANIFESTO_LINES.map((line, index) => (
              <div key={line} className="manifesto-line-wrap">
                <p className="manifesto-line manifesto-line--halation">{line}</p>
                {index === 0 && <ManifestoUnderlineDoodle className="manifesto-underline" />}
              </div>
            ))}

            <SmallCrossDoodle className="manifesto-doodle-cross-1" />
            <SmallCrossDoodle className="manifesto-doodle-cross-2" />
            <DoubleChevronDoodle className="manifesto-doodle-chevron" />

            <div className="manifesto-script-overlay">
              <span className="manifesto-script-line1">AVIRA WORLD</span>
              <span className="manifesto-script-line2">
                TURN BRANDS INTO{' '}
                <span className="manifesto-script-accent">
                  MASTERPIECES
                  <span className="manifesto-script-accent__bar" aria-hidden="true" />
                </span>
              </span>
            </div>
          </div>
        </div>
      </section>

      {/* ==================== SECTION 3: PLAY / SHOWREEL ==================== */}
      <section className="play-section" aria-label="Avira World Showreel">
        <div
          className="play-viewport"
          style={{
            backgroundImage: `url(${SHOWREEL_IMAGES[(reelFrame + SHOWREEL_IMAGES.length - 1) % SHOWREEL_IMAGES.length]})`,
            backgroundSize: 'cover',
            backgroundPosition: 'center',
          }}
        >
          <img
            key={SHOWREEL_IMAGES[reelFrame]}
            src={SHOWREEL_IMAGES[reelFrame]}
            alt="Avira World showreel highlight"
            className="play-bg-frame is-active"
          />
          <div className="play-bg-scrim" aria-hidden="true" />

          <button
            type="button"
            className="play-trigger"
            onClick={() => setIsReelOpen(true)}
            aria-label="Open Why Avira World Showcase"
          >
            <span className="play-letter-stack">
              <span className="play-letter-row">
                <span className="play-letter">W</span>
                <span className="play-letter">H</span>
                <span className="play-letter">Y</span>
              </span>
              <span className="play-letter-row">
                <span className="play-letter">A</span>
                <span className="play-letter">V</span>
                <span className="play-letter">I</span>
                <span className="play-letter">R</span>
                <span className="play-letter">A</span>
              </span>
              <span className="play-letter-row">
                <span className="play-letter">W</span>
                <span className="play-letter">O</span>
                <span className="play-letter">R</span>
                <span className="play-letter">L</span>
                <span className="play-letter">D</span>
              </span>
            </span>

            <span className="play-arrow-wrap">
              <ForwardArrowCircleDoodle className="play-badge-circle" />
            </span>
          </button>
        </div>
      </section>

      {/* ==================== SECTION 4A: LATEST BANNER ==================== */}
      <section className="latest-banner" aria-label="Latest Capabilities">
        <h2 className="latest-banner__title">LATEST</h2>
        <div className="latest-banner__sublist">
          <span>SERVICES</span>
          <span>WORK</span>
          <span>INSIGHTS</span>
        </div>
      </section>

      {/* ==================== SECTION 4B: 4 STACKED SHOWCASE CARDS ==================== */}
      <section className="showcase-stack" aria-label="Core Services Showcase">
        {SHOWCASE_CARDS.map((card) => (
          <article key={card.id} className="showcase-card">
            <img src={card.bgImage} alt={card.title} className="showcase-card__bg" />
            <div className="showcase-card__scrim" aria-hidden="true" />

            <div className="showcase-card__top">
              <h3 className="showcase-card__title">{card.title}</h3>
              <p className="showcase-card__desc">{card.description}</p>
              <div className="showcase-card__pills">
                {card.services.map((svc) => (
                  <span key={svc} className="showcase-card__pill">
                    {svc}
                  </span>
                ))}
              </div>
            </div>

            <div className="showcase-card__inset-wrap">
              <div className="showcase-card__counter">
                <span className="showcase-card__tick" aria-hidden="true" />
                <span>{card.indexLabel}</span>
              </div>

              <Link
                to={card.route}
                className="showcase-card__film-frame"
                aria-label={`Explore ${card.title} services`}
              >
                <img
                  src={card.insetImage}
                  alt={`${card.title} detail preview`}
                  className="showcase-card__inset-img"
                />
                <span className="showcase-card__hover-tag">EXPLORE SERVICES &rarr;</span>
              </Link>
            </div>
          </article>
        ))}
      </section>

      {/* ==================== SECTION 5: DIGITAL EDGE (COLLAGE + DUAL CTA) ==================== */}
      <section className="edge-section" aria-label="Avira Digital Edge">
        <p className="edge-eyebrow">
          EIGHT INTEGRATED DIGITAL SERVICES UNDER ONE ROOF — BUILT TO LAUNCH, ELEVATE, AND SCALE
          YOUR BRAND.
        </p>

        <div className="edge-stage">
          <div className="edge-thumb-left">
            <img src="/images/inset-web.jpg" alt="Website development preview" />
          </div>
          <div className="edge-thumb-right">
            <img src="/images/showcase-social.jpg" alt="Social media management preview" />
          </div>

          <CurvedArrowLeft className="edge-arrow-left" />
          <CurvedArrowRight className="edge-arrow-right" />

          <h2 className="edge-line-top">DIGITAL</h2>

          <div className="edge-line-bottom">
            <span className="edge-split-word">ED</span>
            <div className="edge-center-photo">
              <img src="/images/collage-team.jpg" alt="Avira World creative team" />
            </div>
            <span className="edge-split-word">GE</span>
          </div>
        </div>

        <div className="edge-cta-grid">
          <Link to="/services" className="edge-cta-btn edge-cta-btn--primary">
            EXPLORE ALL {AVIRA_SERVICES.length} SERVICES
          </Link>
          <Link to="/contact" className="edge-cta-btn edge-cta-btn--secondary">
            START YOUR PROJECT
          </Link>
        </div>
      </section>

      {/* ==================== SECTION 6: NEWS / STUDIO POLAROID COLLAGE ==================== */}
      <section className="news-section" aria-label="Studio News and Updates">
        <div className="light-leak-left" aria-hidden="true" />
        <div className="light-leak-right" aria-hidden="true" />

        <h2 className="news-title">BEHIND THE PROCESS</h2>

        <div className="news-collage">
          {NEWS_COLLAGE_ITEMS.map((item, idx) => (
            <div key={item.id} className={`news-polaroid-row news-polaroid-row--${idx + 1}`}>
              <Link
                to={item.route}
                className={`news-polaroid ${idx >= 2 ? 'news-polaroid--small' : ''}`}
              >
                {idx === 0 && (
                  <>
                    <DoubleChevronDoodle className="news-arrow-doodle news-arrow-doodle--left" />
                    <DoubleChevronDoodle className="news-arrow-doodle news-arrow-doodle--right" />
                  </>
                )}
                {idx === 1 && (
                  <>
                    <DoubleChevronDoodle className="news-arrow-doodle news-arrow-doodle--left" />
                    <DoubleChevronDoodle className="news-arrow-doodle news-arrow-doodle--right" />
                  </>
                )}

                <div
                  className="news-polaroid__frame"
                  style={{ transform: `rotate(${item.rotation}deg)` }}
                >
                  <img
                    src={item.image}
                    alt={item.captionTitle}
                    className="news-polaroid__img"
                  />
                </div>

                {idx < 2 && (
                  <p className="news-polaroid__caption">
                    <strong>{item.captionTitle}</strong>
                    <br />
                    {item.captionSubtitle}
                    <span className="news-polaroid__learn">
                      LEARN MORE
                      <LearnMoreScribble className="news-polaroid__learn-svg" />
                    </span>
                  </p>
                )}
              </Link>
            </div>
          ))}
        </div>

        <Link to="/approach" className="news-all-btn">
          DISCOVER OUR APPROACH
        </Link>
      </section>

      {/* ==================== SECTION 7: GIANT FOOTER ==================== */}
      <footer className="aw-footer" aria-label="Site Footer">
        <div className="footer-wordmark" aria-label="AVIRA WORLD">
          {FOOTER_LETTERS.map((letter, idx) =>
            letter === ' ' ? (
              <span key={`space-${idx}`} className="footer-letter--space" aria-hidden="true" />
            ) : (
              <span key={`${letter}-${idx}`} className="footer-letter">
                {letter}
              </span>
            )
          )}
        </div>

        <nav className="footer-tiles" aria-label="Footer Pages">
          {FOOTER_TILES.map((tile) => (
            <Link key={tile.id} to={tile.route} className="footer-tile">
              <img src={tile.image} alt={tile.label} className="footer-tile__img" />
              <div className="footer-tile__tint" aria-hidden="true" />
              <span className="footer-tile__label">{tile.label}</span>
            </Link>
          ))}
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
            CREATIVE &amp; DIGITAL STUDIO — <strong>AVIRA WORLD</strong> &copy; ALL RIGHTS RESERVED
            2026
          </p>
        </div>
      </footer>

      {/* Interactive Showreel Lightbox Modal */}
      {isReelOpen && <ShowreelModal isOpen={isReelOpen} onClose={() => setIsReelOpen(false)} />}
    </div>
  );
};
