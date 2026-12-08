import React, { useEffect, useRef } from 'react';
import { Link, useLocation } from 'react-router-dom';
import gsap from 'gsap';
import { AVIRA_SERVICES, NAV_LINKS } from '../data/homeData';

interface HeaderBarProps {
  insideHero?: boolean;
  isMenuOpen: boolean;
  onToggleMenu: () => void;
  visible?: boolean;
}

export const HeaderBar: React.FC<HeaderBarProps> = ({
  insideHero = false,
  isMenuOpen,
  onToggleMenu,
  visible = true,
}) => {
  return (
    <header
      className={`aw-header ${insideHero ? 'aw-header--inside-hero' : ''}`}
      style={{
        opacity: visible ? 1 : 0,
        pointerEvents: visible ? undefined : 'none',
      }}
    >
      <Link to="/" className="aw-header__brand" aria-label="Avira World Home">
        <img
          src="/images/avira-logo.png"
          alt="Avira World"
          className="aw-header__logo"
        />
      </Link>

      <button
        type="button"
        className={`aw-header__menu-btn ${isMenuOpen ? 'is-open' : ''}`}
        onClick={onToggleMenu}
        aria-label={isMenuOpen ? 'Close navigation menu' : 'Open navigation menu'}
        aria-expanded={isMenuOpen}
      >
        <span className="aw-header__bar" />
        <span className="aw-header__bar" />
      </button>
    </header>
  );
};

interface NavOverlayProps {
  isOpen: boolean;
  onClose: () => void;
}

export const NavOverlay: React.FC<NavOverlayProps> = ({ isOpen, onClose }) => {
  const overlayRef = useRef<HTMLDivElement>(null);
  const location = useLocation();

  useEffect(() => {
    onClose();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [location.pathname]);

  useEffect(() => {
    const el = overlayRef.current;
    if (!el) return;

    const ctx = gsap.context(() => {
      if (isOpen) {
        gsap.to(el, {
          clipPath: 'inset(0 0 0% 0)',
          duration: 0.55,
          ease: 'power4.inOut',
        });
        gsap.fromTo(
          '.aw-nav-overlay__item',
          { y: 36, opacity: 0 },
          {
            y: 0,
            opacity: 1,
            duration: 0.45,
            stagger: 0.06,
            delay: 0.16,
            ease: 'power3.out',
          }
        );
      } else {
        gsap.to(el, {
          clipPath: 'inset(0 0 100% 0)',
          duration: 0.45,
          ease: 'power3.inOut',
        });
      }
    }, el);

    return () => ctx.revert();
  }, [isOpen]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose]);

  return (
    <nav
      ref={overlayRef}
      className={`aw-nav-overlay ${isOpen ? 'is-open' : ''}`}
      aria-label="Primary Navigation"
      aria-hidden={!isOpen}
    >
      <ul className="aw-nav-overlay__list">
        {NAV_LINKS.map((item) => (
          <li key={item.path} className="aw-nav-overlay__item">
            <Link to={item.path} className="aw-nav-overlay__link" onClick={onClose}>
              <span className="aw-nav-overlay__label">{item.label}</span>
              <span className="aw-nav-overlay__meta">
                <span>{item.subtitle}</span>
                <span className="aw-nav-overlay__tag">{item.tag}</span>
              </span>
            </Link>
          </li>
        ))}
      </ul>

      <div className="aw-nav-overlay__footer">
        <div className="aw-nav-overlay__services">
          {AVIRA_SERVICES.map((service) => (
            <span key={service} className="aw-nav-overlay__pill">
              {service}
            </span>
          ))}
        </div>

        <div className="aw-nav-overlay__socials">
          <a href="https://linkedin.com" target="_blank" rel="noreferrer">
            LINKEDIN
          </a>
          <a href="https://instagram.com" target="_blank" rel="noreferrer">
            INSTAGRAM
          </a>
        </div>
      </div>
    </nav>
  );
};
