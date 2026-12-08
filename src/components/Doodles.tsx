import React from 'react';

interface DoodleProps {
  className?: string;
}

/** Hand-drawn circle around "TURN" in the Hero headline */
export const TurnCircleDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 260 165"
    preserveAspectRatio="none"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M196 28C152 10 62 12 26 55C-6 93 15 144 88 152C162 160 242 128 245 77C248 31 182 14 114 23C68 29 36 48 25 68"
      stroke="#FFFFFF"
      strokeWidth="6.5"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Hand-drawn sketchy double underline beneath "BRANDS" */
export const BrandsUnderlineDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 380 34"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M8 18C98 11 268 9 372 15"
      stroke="#FFFFFF"
      strokeWidth="5.5"
      strokeLinecap="round"
    />
    <path
      className="doodle-path"
      d="M32 26C136 20 278 19 348 24"
      stroke="#FFFFFF"
      strokeWidth="3.5"
      strokeLinecap="round"
      opacity="0.82"
    />
  </svg>
);

/** Sketchy small underline under manifesto first line */
export const ManifestoUnderlineDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 240 24"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M6 14C74 9 164 8 232 13"
      stroke="#FFFFFF"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
    <path
      className="doodle-path"
      d="M28 20C95 16 175 16 218 18"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      opacity="0.78"
    />
  </svg>
);

/** Floating hand-drawn X mark */
export const SmallCrossDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 40 40"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M9 11L31 29M30 9L10 31"
      stroke="#FFFFFF"
      strokeWidth="4.5"
      strokeLinecap="round"
    />
  </svg>
);

/** Tiny double-chevron arrow doodle seen in Manifesto & News */
export const DoubleChevronDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 64 56"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M14 12L46 38M46 38L26 42M46 38L42 18"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
    <path
      className="doodle-path"
      d="M28 6L56 29"
      stroke="#FFFFFF"
      strokeWidth="2.8"
      strokeLinecap="round"
      opacity="0.75"
    />
  </svg>
);

/** Hand-drawn circle around forward arrow in WHY section */
export const ForwardArrowCircleDoodle: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 90 90"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      d="M66 15C44 6 15 16 10 42C5 68 27 83 52 80C76 77 84 53 79 34C75 19 59 11 40 14"
      stroke="#FFFFFF"
      strokeWidth="4.2"
      strokeLinecap="round"
    />
    <path
      d="M30 45H59M48 33L60 45L48 57"
      stroke="#FFFFFF"
      strokeWidth="4"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Left curved arrow in DIGITAL EDGE section */
export const CurvedArrowLeft: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 130 160"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M16 14C28 66 56 108 106 142M106 142L84 140M106 142L100 119"
      stroke="#123BFF"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Right curved arrow in DIGITAL EDGE section */
export const CurvedArrowRight: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 160 175"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M142 12C122 68 84 118 22 154M22 154L46 154M22 154L30 131"
      stroke="#123BFF"
      strokeWidth="4.8"
      strokeLinecap="round"
      strokeLinejoin="round"
    />
  </svg>
);

/** Scribble underline under "LEARN MORE" in News section */
export const LearnMoreScribble: React.FC<DoodleProps> = ({ className = '' }) => (
  <svg
    viewBox="0 0 130 22"
    fill="none"
    xmlns="http://www.w3.org/2000/svg"
    className={className}
    aria-hidden="true"
  >
    <path
      className="doodle-path"
      d="M4 13C38 6 88 6 124 11M12 18C52 13 94 13 118 16"
      stroke="#C42CFF"
      strokeWidth="3.2"
      strokeLinecap="round"
    />
  </svg>
);

/** 35mm Analog Film Sprocket Strip (matching Kodak Portra edge in Manifesto & PLAY) */
export const FilmSprocketStrip: React.FC<{ variant?: 'bottom' | 'top'; label?: string }> = ({
  variant = 'bottom',
  label = 'AVIRA FILM 400',
}) => {
  const holes = Array.from({ length: 22 });
  return (
    <div className={`film-strip film-strip--${variant}`} aria-hidden="true">
      <div className="film-strip__meta">
        <span>&#9654; 002</span>
        <span>&#8594; 11A</span>
        <span>{label}</span>
        <span>&#8594; #F4 35</span>
      </div>
      <div className="film-strip__holes">
        {holes.map((_, idx) => (
          <span key={idx} className="film-strip__hole" />
        ))}
      </div>
    </div>
  );
};
