import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { HeaderBar } from '../components/Header';
import { AVIRA_SERVICES } from '../data/homeData';
import '../styles/contact.css';

gsap.registerPlugin(ScrollTrigger);

interface ContactPageProps {
  isMenuOpen: boolean;
  onToggleMenu: () => void;
}

const STUDIO_EMAIL = 'team@aviraworld.co.in';
const STUDIO_PHONES = ['+91 8210963671', '+91 7903155836'];

const TIMELINE_OPTIONS = [
  'Exploring / Early Idea',
  'Ready to Start Soon',
  'Ongoing Partnership',
];

const NEXT_STEPS = [
  {
    num: '01',
    title: 'REVIEW',
    desc: 'We read your inquiry carefully to understand your brand, objectives, and project requirements.',
  },
  {
    num: '02',
    title: 'ALIGN',
    desc: 'We connect to clarify priorities, creative direction, and the right technical scope.',
  },
  {
    num: '03',
    title: 'CREATE',
    desc: 'We outline a clear approach and start shaping a thoughtful, purposeful digital experience.',
  },
];

export const ContactPage: React.FC<ContactPageProps> = ({ isMenuOpen, onToggleMenu }) => {
  const rootRef = useRef<HTMLDivElement>(null);
  const startedAtRef = useRef<number>(0);
  const [selectedServices, setSelectedServices] = useState<string[]>(['Website Development']);
  const [stage, setStage] = useState<string>('Ready to Start Soon');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [phone, setPhone] = useState('');
  const [company, setCompany] = useState('');
  const [details, setDetails] = useState('');
  const [honeypot, setHoneypot] = useState('');
  const [error, setError] = useState('');
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submitted, setSubmitted] = useState(false);
  const [submittedSnapshot, setSubmittedSnapshot] = useState<{
    name: string;
    email: string;
    phone: string;
    company: string;
    services: string[];
    stage: string;
    details: string;
  } | null>(null);
  const [copied, setCopied] = useState(false);

  useLayoutEffect(() => {
    startedAtRef.current = Date.now();
    const root = rootRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      gsap.to('.cnt-progress', {
        scaleX: 1,
        ease: 'none',
        scrollTrigger: {
          trigger: root,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      const drawPaths = gsap.utils.toArray<SVGPathElement>('.cnt-draw-path');
      drawPaths.forEach((path) => {
        const len = path.getTotalLength();
        gsap.set(path, { strokeDasharray: len, strokeDashoffset: len });
      });

      gsap
        .timeline({ delay: 0.08 })
        .fromTo(
          '.cnt-hero__line',
          { yPercent: 112 },
          { yPercent: 0, duration: 0.72, stagger: 0.1, ease: 'power4.out' }
        )
        .fromTo(
          '.cnt-hero__bottom',
          { y: 20, opacity: 0 },
          { y: 0, opacity: 1, duration: 0.55, ease: 'power3.out' },
          '-=0.35'
        )
        .to(
          '.cnt-draw-path',
          { strokeDashoffset: 0, duration: 0.65, stagger: 0.1, ease: 'power2.out' },
          '-=0.4'
        );

      gsap.fromTo(
        '.cnt-next-step',
        { y: 28, opacity: 0 },
        {
          y: 0,
          opacity: 1,
          duration: 0.6,
          stagger: 0.12,
          ease: 'power3.out',
          scrollTrigger: { trigger: '.cnt-next__grid', start: 'top 84%', once: true },
        }
      );

      ScrollTrigger.refresh();
    }, root);

    return () => ctx.revert();
  }, []);

  const toggleService = (service: string) => {
    setSelectedServices((prev) =>
      prev.includes(service) ? prev.filter((item) => item !== service) : [...prev, service]
    );
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(STUDIO_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();
    const trimmedPhone = phone.trim();
    const trimmedCompany = company.trim();
    const trimmedDetails = details.trim();

    if (!trimmedName || !trimmedEmail || !trimmedPhone || !trimmedDetails) {
      setError('Please enter your name, email address, phone number, and project details.');
      return;
    }

    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(trimmedEmail)) {
      setError('Please enter a valid email address.');
      return;
    }

    const phoneRegex = /^[+\d\s\-()]{7,25}$/;
    if (!phoneRegex.test(trimmedPhone)) {
      setError('Please enter a valid phone number.');
      return;
    }

    setError('');
    setIsSubmitting(true);

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          name: trimmedName,
          email: trimmedEmail,
          phone: trimmedPhone,
          company: trimmedCompany,
          services: selectedServices,
          stage,
          message: trimmedDetails,
          website: honeypot,
          _startedAt: startedAtRef.current,
        }),
      });

      const result = (await response.json().catch(() => ({}))) as {
        success?: boolean;
        error?: string;
      };

      if (!response.ok || result.error) {
        throw new Error(
          result.error || 'Failed to send message via Zoho SMTP. Please try again.'
        );
      }

      setSubmittedSnapshot({
        name: trimmedName,
        email: trimmedEmail,
        phone: trimmedPhone,
        company: trimmedCompany,
        services: selectedServices,
        stage,
        details: trimmedDetails,
      });
      setSubmitted(true);
      setName('');
      setEmail('');
      setPhone('');
      setCompany('');
      setDetails('');
      setHoneypot('');
      startedAtRef.current = Date.now();
    } catch (err: unknown) {
      const errMsg =
        err instanceof Error
          ? err.message
          : 'An error occurred while sending your message. Please try again.';
      setError(errMsg);
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleReset = () => {
    setSubmitted(false);
    setSubmittedSnapshot(null);
    setError('');
    startedAtRef.current = Date.now();
  };

  return (
    <div ref={rootRef} className="contact-page">
      <div className="cnt-progress" aria-hidden="true" />
      <HeaderBar isMenuOpen={isMenuOpen} onToggleMenu={onToggleMenu} visible />

      {/* ==================== 1. HERO ==================== */}
      <section className="cnt-hero" aria-label="Contact Hero">
        <div className="cnt-hero__inner">
          <div className="cnt-hero__kicker-row">
            <span className="cnt-kicker">START A CONVERSATION</span>
            <span className="cnt-hero__rule" aria-hidden="true" />
          </div>

          <h1 className="cnt-hero__headline">
            <span className="cnt-mask">
              <span className="cnt-hero__line">LET&apos;S BUILD</span>
            </span>
            <span className="cnt-mask">
              <span className="cnt-hero__line cnt-hero__accent">
                SOMETHING{' '}
                <span className="cnt-hero__underline-wrap">
                  MEANINGFUL.
                  <svg
                    viewBox="0 0 360 24"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                    className="cnt-hero__underline"
                    aria-hidden="true"
                  >
                    <path
                      className="cnt-draw-path"
                      d="M4 14C102 6 248 7 354 13"
                      stroke="#123BFF"
                      strokeWidth="4.2"
                      strokeLinecap="round"
                    />
                    <path
                      className="cnt-draw-path"
                      d="M28 20C128 15 246 15 326 18"
                      stroke="#C42CFF"
                      strokeWidth="2.8"
                      strokeLinecap="round"
                    />
                  </svg>
                </span>
              </span>
            </span>
          </h1>

          <div className="cnt-hero__bottom">
            <p className="cnt-hero__lead">
              Have an idea, brand direction, or digital product in mind? Share what you are looking
              to build and let&apos;s explore how we can bring it to life.
            </p>
            <span className="cnt-hero__script">Thoughtful work starts here.</span>
          </div>
        </div>
      </section>

      {/* ==================== 2. DIRECT CHANNELS + PROJECT BRIEF FORM ==================== */}
      <section className="cnt-main" aria-label="Project Inquiry">
        <div className="cnt-main__grid">
          <aside className="cnt-info">
            <div className="cnt-info__block">
              <span className="cnt-info__label">DIRECT STUDIO EMAIL</span>
              <div className="cnt-email-row">
                <a href={`mailto:${STUDIO_EMAIL}`} className="cnt-email-link">
                  {STUDIO_EMAIL}
                </a>
                <button
                  type="button"
                  onClick={handleCopyEmail}
                  className={`cnt-copy-btn ${copied ? 'is-copied' : ''}`}
                >
                  {copied ? 'COPIED' : 'COPY'}
                </button>
              </div>
              <p className="cnt-info__note">
                Prefer reaching out directly? Send your project details anytime or use the brief
                builder alongside.
              </p>
            </div>

            <div className="cnt-info__block">
              <span className="cnt-info__label">PHONE &amp; STUDIO</span>
              <div className="cnt-phone-list">
                {STUDIO_PHONES.map((num) => (
                  <a
                    key={num}
                    href={`tel:${num.replace(/[^+\d]/g, '')}`}
                    className="cnt-phone-link"
                  >
                    {num}
                  </a>
                ))}
              </div>
              <p className="cnt-info__note">Ranchi, Jharkhand, India</p>
            </div>

            <div className="cnt-info__block">
              <span className="cnt-info__label">CONNECT ONLINE</span>
              <div className="cnt-socials">
                <a
                  href="https://linkedin.com"
                  target="_blank"
                  rel="noreferrer"
                  className="cnt-social-link"
                >
                  LINKEDIN &#8599;
                </a>
                <a
                  href="https://instagram.com"
                  target="_blank"
                  rel="noreferrer"
                  className="cnt-social-link"
                >
                  INSTAGRAM &#8599;
                </a>
                <a
                  href="https://behance.net"
                  target="_blank"
                  rel="noreferrer"
                  className="cnt-social-link"
                >
                  BEHANCE &#8599;
                </a>
              </div>
            </div>

            <div className="cnt-studio-card">
              <img src="/images/collage-team.jpg" alt="Avira World studio desk" />
              <span className="cnt-studio-card__cap">AVIRA WORLD STUDIO</span>
            </div>
          </aside>

          <div className="cnt-form-wrap">
            {submitted && submittedSnapshot ? (
              <div className="cnt-success">
                <span className="cnt-success__badge">MESSAGE DELIVERED</span>
                <h2 className="cnt-success__title">
                  THANK YOU, {submittedSnapshot.name.toUpperCase()}.
                </h2>
                <p className="cnt-success__copy">
                  Your inquiry has been delivered securely to <strong>{STUDIO_EMAIL}</strong>. We
                  will review your brief and get back to you shortly.
                </p>

                <div className="cnt-success__summary">
                  <div>
                    <strong>Focus:</strong>{' '}
                    {submittedSnapshot.services.length
                      ? submittedSnapshot.services.join(', ')
                      : 'General Inquiry'}
                  </div>
                  <div>
                    <strong>Phone:</strong> {submittedSnapshot.phone}
                  </div>
                  <div>
                    <strong>Stage:</strong> {submittedSnapshot.stage}
                  </div>
                  {submittedSnapshot.company && (
                    <div>
                      <strong>Brand:</strong> {submittedSnapshot.company}
                    </div>
                  )}
                  <div>
                    <strong>Brief:</strong> {submittedSnapshot.details}
                  </div>
                </div>

                <div className="cnt-success__actions">
                  <button type="button" onClick={handleReset} className="cnt-submit-btn">
                    <span>SEND ANOTHER INQUIRY</span>
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                </div>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate>
                <div className="cnt-hp" aria-hidden="true">
                  <label htmlFor="cnt-website">Website</label>
                  <input
                    id="cnt-website"
                    type="text"
                    name="website"
                    tabIndex={-1}
                    autoComplete="off"
                    value={honeypot}
                    onChange={(e) => setHoneypot(e.target.value)}
                  />
                </div>
                <h2 className="cnt-form-title">TELL US ABOUT YOUR PROJECT</h2>
                <p className="cnt-form-sub">
                  Select what you need support with and share a few lines about your goals.
                </p>

                <div className="cnt-field-group">
                  <span className="cnt-field-label">SERVICES OF INTEREST</span>
                  <div className="cnt-chips">
                    {AVIRA_SERVICES.map((service) => (
                      <button
                        key={service}
                        type="button"
                        onClick={() => toggleService(service)}
                        className={`cnt-chip ${selectedServices.includes(service) ? 'is-selected' : ''}`}
                      >
                        {service}
                      </button>
                    ))}
                    <button
                      type="button"
                      onClick={() => toggleService('Custom / Not Sure Yet')}
                      className={`cnt-chip ${
                        selectedServices.includes('Custom / Not Sure Yet') ? 'is-selected' : ''
                      }`}
                    >
                      Custom / Not Sure Yet
                    </button>
                  </div>
                </div>

                <div className="cnt-field-group">
                  <span className="cnt-field-label">WHERE YOU ARE AT</span>
                  <div className="cnt-chips">
                    {TIMELINE_OPTIONS.map((option) => (
                      <button
                        key={option}
                        type="button"
                        onClick={() => setStage(option)}
                        className={`cnt-chip ${stage === option ? 'is-selected' : ''}`}
                      >
                        {option}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="cnt-field-group cnt-inputs-row">
                  <div>
                    <label htmlFor="cnt-name" className="cnt-field-label">
                      YOUR NAME *
                    </label>
                    <input
                      id="cnt-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Alex Verma"
                      className="cnt-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-email" className="cnt-field-label">
                      EMAIL ADDRESS *
                    </label>
                    <input
                      id="cnt-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@brand.com"
                      className="cnt-input"
                      required
                    />
                  </div>
                </div>

                <div className="cnt-field-group cnt-inputs-row">
                  <div>
                    <label htmlFor="cnt-phone" className="cnt-field-label">
                      PHONE NUMBER *
                    </label>
                    <input
                      id="cnt-phone"
                      type="tel"
                      value={phone}
                      onChange={(e) => setPhone(e.target.value)}
                      placeholder="+91 9876543210"
                      className="cnt-input"
                      required
                    />
                  </div>
                  <div>
                    <label htmlFor="cnt-company" className="cnt-field-label">
                      BRAND / COMPANY (OPTIONAL)
                    </label>
                    <input
                      id="cnt-company"
                      type="text"
                      value={company}
                      onChange={(e) => setCompany(e.target.value)}
                      placeholder="Your brand or studio name"
                      className="cnt-input"
                    />
                  </div>
                </div>

                <div className="cnt-field-group">
                  <label htmlFor="cnt-details" className="cnt-field-label">
                    PROJECT DETAILS *
                  </label>
                  <textarea
                    id="cnt-details"
                    value={details}
                    onChange={(e) => setDetails(e.target.value)}
                    placeholder="Tell us what you want to create, your target audience, or anything helpful to get started..."
                    className="cnt-textarea"
                    required
                  />
                </div>

                {error && <div className="cnt-error">{error}</div>}

                <div className="cnt-submit-row">
                  <button type="submit" className="cnt-submit-btn" disabled={isSubmitting}>
                    <span>{isSubmitting ? 'SENDING INQUIRY...' : 'SEND INQUIRY'}</span>
                    <span aria-hidden="true">&#8594;</span>
                  </button>
                  <span className="cnt-submit-hint">
                    Delivered directly to {STUDIO_EMAIL}.
                  </span>
                </div>
              </form>
            )}
          </div>
        </div>
      </section>

      {/* ==================== 3. WHAT HAPPENS NEXT ==================== */}
      <section className="cnt-next" aria-label="What Happens Next">
        <div className="cnt-next__inner">
          <div className="cnt-next__head">
            <span className="cnt-kicker">AFTER YOU REACH OUT</span>
            <h2 className="cnt-next__title">HOW WE GET STARTED.</h2>
          </div>

          <div className="cnt-next__grid">
            {NEXT_STEPS.map((step) => (
              <div key={step.num} className="cnt-next-step">
                <span className="cnt-next-step__num">{step.num}</span>
                <h3 className="cnt-next-step__title">{step.title}</h3>
                <p className="cnt-next-step__desc">{step.desc}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* ==================== 4. CLOSING FOOTER ==================== */}
      <footer className="cnt-footer" aria-label="Contact Footer">
        <div className="cnt-footer__halo" aria-hidden="true" />
        <div className="cnt-footer__top">
          <h2 className="cnt-footer__headline">AVIRA WORLD.</h2>
          <nav className="cnt-footer__links" aria-label="Studio Navigation">
            <Link to="/" className="cnt-footer__nav-pill">
              HOME
            </Link>
            <Link to="/about" className="cnt-footer__nav-pill">
              ABOUT
            </Link>
            <Link to="/services" className="cnt-footer__nav-pill">
              SERVICES
            </Link>
            <Link to="/approach" className="cnt-footer__nav-pill">
              APPROACH
            </Link>
          </nav>
        </div>

        <div className="cnt-footer__legal">
          <span>CREATIVE &amp; DIGITAL STUDIO — AVIRA WORLD</span>
          <span>&copy; 2026 ALL RIGHTS RESERVED</span>
        </div>
      </footer>
    </div>
  );
};
