import React, { useEffect, useState } from 'react';
import { SHOWREEL_IMAGES, WHY_AVIRA_SLIDES } from '../data/homeData';

interface ShowreelModalProps {
  isOpen: boolean;
  onClose: () => void;
}

const REEL_FRAMES = [
  ...SHOWREEL_IMAGES,
  '/images/showcase-branding.jpg',
  '/images/showcase-growth.jpg',
  '/images/hero-city.jpg',
  '/images/inset-web.jpg',
];

export const ShowreelModal: React.FC<ShowreelModalProps> = ({ isOpen, onClose }) => {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (!isOpen) return;
    const interval = window.setInterval(() => {
      setStep((prev) => (prev + 1) % WHY_AVIRA_SLIDES.length);
    }, 2800);

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') {
        setStep((prev) => (prev + 1) % WHY_AVIRA_SLIDES.length);
      }
      if (e.key === 'ArrowLeft') {
        setStep((prev) => (prev - 1 + WHY_AVIRA_SLIDES.length) % WHY_AVIRA_SLIDES.length);
      }
    };
    window.addEventListener('keydown', onKeyDown);

    return () => {
      window.clearInterval(interval);
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const currentSlide = WHY_AVIRA_SLIDES[step];

  return (
    <div
      className="reel-modal"
      role="dialog"
      aria-modal="true"
      aria-label="Why Avira World Showcase"
      onClick={onClose}
    >
      <div className="reel-modal__frame" onClick={(e) => e.stopPropagation()}>
        <img
          key={REEL_FRAMES[step % REEL_FRAMES.length]}
          src={REEL_FRAMES[step % REEL_FRAMES.length]}
          alt={currentSlide.title}
          className="reel-modal__img"
        />
        <div className="reel-modal__overlay">
          <div className="reel-modal__top">
            <span className="aw-header__badge">AVIRA WORLD — WHY US</span>
            <button type="button" className="reel-modal__close" onClick={onClose}>
              CLOSE [ESC]
            </button>
          </div>

          <div key={step} className="reel-modal__center">
            <p className="reel-modal__counter">
              REASON {String(step + 1).padStart(2, '0')} /{' '}
              {String(WHY_AVIRA_SLIDES.length).padStart(2, '0')}
            </p>
            <h2 className="reel-modal__service-title">{currentSlide.title}</h2>
            <p className="reel-modal__subtitle">{currentSlide.description}</p>
          </div>

          <div className="reel-modal__progress">
            {WHY_AVIRA_SLIDES.map((slide, idx) => (
              <button
                key={slide.title}
                type="button"
                aria-label={`Jump to ${slide.title}`}
                className={`reel-modal__bar ${idx === step ? 'is-active' : ''}`}
                onClick={() => setStep(idx)}
              />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};
