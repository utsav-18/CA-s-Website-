import { useEffect, useRef, useState } from 'react';
import { ArrowUp, ArrowUpRight, ChevronDown, Compass, Crosshair, ShieldCheck } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const services = [
  {
    number: '01',
    name: 'Tax Advisory',
    description:
      'Thoughtful guidance through changing tax landscapes, so every decision is made with a clearer view of what comes next.',
    image: '/images/tax-advisory.jpg',
    imageAlt: 'A professional reviewing financial documents at a desk',
    caption: 'Clarity for complex decisions',
  },
  {
    number: '02',
    name: 'Audit & Assurance',
    description:
      'Independent perspective and considered assurance help bring confidence to your reporting, responsibilities and next steps.',
    image: '/images/audit-assurance.jpg',
    imageAlt: 'A quiet, light-filled professional office interior',
    caption: 'Confidence, grounded in detail',
  },
  {
    number: '03',
    name: 'Business Advisory',
    description:
      'A closer look at the decisions shaping your business, with practical perspective to help turn possibility into progress.',
    image: '/images/business-advisory.jpg',
    imageAlt: 'Colleagues sharing ideas around a meeting table',
    caption: 'A broader view of what is possible',
  },
  {
    number: '04',
    name: 'Compliance',
    description:
      'A calm, consistent approach to your ongoing obligations, giving you the space to focus on the work that matters most.',
    image: '/images/compliance.jpg',
    imageAlt: 'A calm, light-filled office lounge with considered furnishings',
    caption: 'The important details, in hand',
  },
];

function Brand({ inverse = false }) {
  return (
    <a className={`brand${inverse ? ' brand--inverse' : ''}`} href="#home" aria-label="Ledger and Form, home">
      <span className="brand__mark" aria-hidden="true">
        <span />
        <span />
        <span />
      </span>
      <span className="brand__wordmark">
        <span>LEDGER <i>&amp;</i> FORM</span>
        <small>CHARTERED ACCOUNTANTS</small>
      </span>
    </a>
  );
}

const navServices = [
  'Auditing & Assurance',
  'Business Advisory',
  'Tax Compliance',
  'Tax Consultancy',
  'Other Services',
];

function Header() {
  const [servicesOpen, setServicesOpen] = useState(false);
  const dropdownRef = useRef(null);
  const closeTimeoutRef = useRef(null);

  const clearCloseTimer = () => {
    if (closeTimeoutRef.current) {
      window.clearTimeout(closeTimeoutRef.current);
      closeTimeoutRef.current = null;
    }
  };

  const openMenu = () => {
    clearCloseTimer();
    setServicesOpen(true);
  };

  const scheduleClose = () => {
    clearCloseTimer();
    closeTimeoutRef.current = window.setTimeout(() => {
      setServicesOpen(false);
    }, 110);
  };

  useEffect(() => {
    const handlePointerDown = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setServicesOpen(false);
      }
    };

    const handleKeyDown = (event) => {
      if (event.key === 'Escape') {
        setServicesOpen(false);
      }
    };

    document.addEventListener('mousedown', handlePointerDown);
    document.addEventListener('keydown', handleKeyDown);
    return () => {
      clearCloseTimer();
      document.removeEventListener('mousedown', handlePointerDown);
      document.removeEventListener('keydown', handleKeyDown);
    };
  }, []);

  const handleDecorativeClick = (event) => {
    event.preventDefault();
  };

  return (
    <header className="site-header">
      <div className="site-header__inner">
        <Brand />
        <nav className="main-nav" aria-label="Main navigation">
          <a className="main-nav__link is-current" href="#home">Home</a>
          <a className="main-nav__link" href="#about" onClick={handleDecorativeClick}>About Us</a>

          <div
            className={`nav-dropdown${servicesOpen ? ' is-open' : ''}`}
            ref={dropdownRef}
            onMouseEnter={openMenu}
            onMouseLeave={scheduleClose}
          >
            <button
              type="button"
              className="main-nav__link nav-dropdown__trigger"
              aria-expanded={servicesOpen}
              aria-haspopup="true"
              onClick={() => setServicesOpen((prev) => !prev)}
            >
              <span>Services</span>
              <ChevronDown className="nav-dropdown__chevron" size={15} strokeWidth={1.6} aria-hidden="true" />
            </button>
            <div className="nav-dropdown__menu" role="menu" aria-label="Services">
              {navServices.map((item) => (
                <a
                  key={item}
                  className="nav-dropdown__item"
                  href="#expertise"
                  role="menuitem"
                  onClick={() => setServicesOpen(false)}
                >
                  <span>{item}</span>
                  <ArrowUpRight size={13} strokeWidth={1.5} aria-hidden="true" />
                </a>
              ))}
            </div>
          </div>

          <a className="main-nav__link" href="#team" onClick={handleDecorativeClick}>Our Team</a>
          <a className="main-nav__link" href="#insights" onClick={handleDecorativeClick}>Insights</a>
          <a className="main-nav__link" href="#resources" onClick={handleDecorativeClick}>Resources</a>
        </nav>
        <a className="header-contact" href="#closing">
          <span>Contact</span>
          <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
        </a>
      </div>
    </header>
  );
}

const heroValues = [
  {
    icon: ShieldCheck,
    title: 'Integrity',
    detail: 'Ethical rigour and independent judgment in every engagement.',
  },
  {
    icon: Crosshair,
    title: 'Precision',
    detail: 'Disciplined attention to detail across reporting, tax and audit.',
  },
  {
    icon: Compass,
    title: 'Perspective',
    detail: 'Forward-looking financial clarity for lasting business decisions.',
  },
];

function Hero() {
  return (
    <section className="hero" id="home" aria-labelledby="hero-title">
      <Header />

      <div className="hero__stage">
        <div className="hero__stage-media">
          <img
            className="hero__image"
            src="/images/hero-office.jpg"
            alt="Sunlit contemporary chartered accountancy office with warm timber architecture"
            fetchPriority="high"
            decoding="async"
          />
        </div>
        <div className="hero__stage-scrim" aria-hidden="true" />

        <div className="hero__stage-inner">
          <div className="hero__stage-content">
            <p className="eyebrow hero__eyebrow">
              <span className="eyebrow__rule" />
              CHARTERED ACCOUNTANTS
            </p>
            <h1 className="hero__title" id="hero-title">
              <span>Beyond numbers.</span>
              <span className="hero__title-accent">Towards growth.</span>
            </h1>
            <p className="hero__description">
              Ledger &amp; Form advises growing enterprises, family offices and leadership teams
              across accounting, taxation, statutory audit and strategic advisory — bringing
              disciplined clarity to every financial decision.
            </p>
            <div className="hero__actions">
              <a className="hero__btn hero__btn--primary" href="#expertise">
                <span>Explore Expertise</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
              <a className="hero__btn hero__btn--secondary" href="#closing">
                <span>About the Firm</span>
                <ArrowUpRight size={16} strokeWidth={1.5} aria-hidden="true" />
              </a>
            </div>
          </div>
        </div>
      </div>

      <div className="hero__support">
        <div className="hero__values" aria-label="Firm values">
          {heroValues.map((item) => {
            const Icon = item.icon;
            return (
              <div className="hero__value-item" key={item.title}>
                <Icon className="hero__value-icon" size={17} strokeWidth={1.4} aria-hidden="true" />
                <div className="hero__value-text">
                  <h2 className="hero__value-title">{item.title}</h2>
                  <p className="hero__value-detail">{item.detail}</p>
                </div>
              </div>
            );
          })}
        </div>

        <aside className="hero__perspective" aria-label="Financial Perspectives">
          <div className="hero__perspective-media">
            <img
              className="hero__perspective-image"
              src="/images/tax-advisory.jpg"
              alt="Chartered accountant reviewing financial statements and tax schedules"
              loading="eager"
              decoding="async"
            />
          </div>
          <div className="hero__perspective-body">
            <p className="hero__perspective-label">FINANCIAL PERSPECTIVES</p>
            <p className="hero__perspective-insight">
              Structuring year-end tax provisions and governance frameworks for resilient capital
              allocation.
            </p>
            <a className="hero__perspective-link" href="#expertise">
              <span>Read our approach</span>
              <ArrowUpRight size={14} strokeWidth={1.5} aria-hidden="true" />
            </a>
          </div>
        </aside>
      </div>
    </section>
  );
}

function Expertise() {
  const [activeIndex, setActiveIndex] = useState(0);
  const activeService = services[activeIndex];

  return (
    <section className="expertise" id="expertise" aria-labelledby="expertise-title">
      <div className="expertise__header">
        <div>
          <p className="eyebrow eyebrow--light expertise__eyebrow">
            <span className="eyebrow__rule" />
            How we can help
          </p>
          <h2 className="expertise__title" id="expertise-title">
            Precision meets <em>perspective.</em>
          </h2>
        </div>
        <p className="expertise__intro">
          The right detail matters. So does the wider picture. We bring both into focus.
        </p>
      </div>

      <div className="expertise__showcase">
        <div className="service-list" role="group" aria-label="Areas of expertise">
          {services.map((service, index) => {
            const isActive = index === activeIndex;
            return (
              <button
                className={`service-row${isActive ? ' is-active' : ''}`}
                key={service.number}
                type="button"
                aria-pressed={isActive}
                aria-label={`${service.number} — ${service.name}`}
                onMouseEnter={() => setActiveIndex(index)}
                onFocus={() => setActiveIndex(index)}
                onClick={() => setActiveIndex(index)}
              >
                <span className="service-row__number">{service.number}</span>
                <span className="service-row__name">{service.name}</span>
                <ArrowUpRight
                  className="service-row__arrow"
                  size={17}
                  strokeWidth={1.25}
                  aria-hidden="true"
                />
              </button>
            );
          })}
          <p className="service-list__hint">
            Select an area to discover more
            <span className="service-list__hint-rule" />
          </p>
        </div>

        <figure className="expertise__visual" aria-live="polite">
          <div className="expertise__image-frame">
            {services.map((service, index) => (
              <img
                className={`expertise__image${index === activeIndex ? ' is-active' : ''}`}
                key={service.number}
                src={service.image}
                alt={service.imageAlt}
                loading="eager"
                decoding="async"
                aria-hidden={index !== activeIndex}
              />
            ))}
            <span className="expertise__image-label">{activeService.number} / 04</span>
            <figcaption className="expertise__image-caption">{activeService.caption}</figcaption>
          </div>
          <div className="expertise__description" key={activeService.number}>
            <span className="expertise__description-index">{activeService.number}</span>
            <p>{activeService.description}</p>
            <ArrowUpRight size={18} strokeWidth={1.25} aria-hidden="true" />
          </div>
        </figure>
      </div>

      <div className="expertise__foot">
        <span>BUILT ON CAREFUL THINKING</span>
        <span>ADVISORY — ASSURANCE — ACCOUNTABILITY</span>
      </div>
    </section>
  );
}

function Closing() {
  return (
    <section className="closing" id="closing" aria-labelledby="closing-title">
      <div className="closing__heading">
        <p className="eyebrow">
          <span className="eyebrow__rule" />
          The measure of good advice
        </p>
        <h2 id="closing-title">
          Built on trust.
          <em>Driven by clarity.</em>
        </h2>
      </div>
      <figure className="closing__visual">
        <img
          className="closing__image"
          src="/images/closing-architecture.jpg"
          alt="Quiet architectural lines of a contemporary city building"
          loading="lazy"
          decoding="async"
        />
        <figcaption className="closing__caption">
          <Brand inverse />
          <span>A considered view forward</span>
          <span className="closing__photo-credit">
            Photography via <a href="https://unsplash.com/license" target="_blank" rel="noreferrer">Unsplash</a>
          </span>
        </figcaption>
      </figure>
      <div className="closing__footer">
        <span>LEDGER &amp; FORM — CHARTERED ACCOUNTANTS</span>
        <a href="#home">
          Back to top <ArrowUpRight size={14} strokeWidth={1.25} aria-hidden="true" />
        </a>
        <span>ADVISORY WITH A WIDER VIEW</span>
      </div>
    </section>
  );
}

function Footer() {
  const handleBackToTop = () => {
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    window.scrollTo({ top: 0, behavior: prefersReducedMotion ? 'auto' : 'smooth' });
  };

  const handleDecorativeClick = (event) => {
    event.preventDefault();
  };

  return (
    <footer className="site-footer" aria-labelledby="footer-title">
      <div className="site-footer__inner">
        <div className="site-footer__top">
          <div className="site-footer__heading-group">
            <p className="eyebrow eyebrow--gold site-footer__eyebrow">
              <span className="eyebrow__rule" />
              CLARITY IN EVERY DECISION.
            </p>
            <h2 className="site-footer__title" id="footer-title">
              <span>Let&rsquo;s move</span>
              <span className="site-footer__title-accent">forward together.</span>
            </h2>
          </div>

          <a
            className="site-footer__cta-circle"
            href="#closing"
            onClick={handleDecorativeClick}
            aria-label="Start a conversation"
          >
            <ArrowUpRight size={24} strokeWidth={1.25} aria-hidden="true" />
          </a>
        </div>

        <div className="site-footer__divider" aria-hidden="true" />

        <div className="site-footer__grid">
          <div className="site-footer__col site-footer__col--brand">
            <Brand inverse />
            <p className="site-footer__tagline">
              Independent thinking and considered advice for the people behind every number.
            </p>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__col-title">Navigation</h3>
            <ul className="site-footer__links">
              <li>
                <a className="site-footer__link" href="#home" onClick={handleDecorativeClick}>
                  Home
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#expertise" onClick={handleDecorativeClick}>
                  About
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#expertise" onClick={handleDecorativeClick}>
                  Expertise
                </a>
              </li>
              <li>
                <a className="site-footer__link" href="#closing" onClick={handleDecorativeClick}>
                  Contact
                </a>
              </li>
            </ul>
          </div>

          <div className="site-footer__col">
            <h3 className="site-footer__col-title">Expertise</h3>
            <ul className="site-footer__links">
              {services.map((service) => (
                <li key={service.number}>
                  <a className="site-footer__link" href="#expertise" onClick={handleDecorativeClick}>
                    {service.name}
                  </a>
                </li>
              ))}
            </ul>
          </div>
        </div>

        <div className="site-footer__divider" aria-hidden="true" />

        <div className="site-footer__bottom">
          <div className="site-footer__legal">
            <span>&copy; 2026 Ledger &amp; Form. All rights reserved.</span>
            <span className="site-footer__legal-sep" aria-hidden="true" />
            <a className="site-footer__legal-link" href="#privacy" onClick={handleDecorativeClick}>
              Privacy
            </a>
            <a className="site-footer__legal-link" href="#terms" onClick={handleDecorativeClick}>
              Terms
            </a>
          </div>

          <button
            className="site-footer__top-btn"
            type="button"
            onClick={handleBackToTop}
            aria-label="Back to top"
          >
            <span>Back to top</span>
            <span className="site-footer__top-btn-icon" aria-hidden="true">
              <ArrowUp size={14} strokeWidth={1.35} />
            </span>
          </button>
        </div>
      </div>
    </footer>
  );
}

export default function App() {
  const pageRef = useRef(null);

  useEffect(() => {
    const page = pageRef.current;
    const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const imagePaths = services.map((service) => service.image);
    imagePaths.forEach((path) => {
      const image = new Image();
      image.src = path;
    });

    if (prefersReducedMotion) return undefined;

    const context = gsap.context(() => {
      const intro = gsap.timeline({ defaults: { ease: 'power3.out' } });
      intro
        .from('.site-header .brand, .main-nav__link, .header-contact', {
          y: -10,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
        })
        .from('.hero__stage-media', {
          clipPath: 'inset(0 0 0 100%)',
          duration: 1.05,
          ease: 'power4.inOut',
        }, '-=0.45')
        .from('.hero__image', {
          scale: 1.06,
          duration: 1.15,
          ease: 'power3.out',
        }, '<')
        .from('.hero__eyebrow', { y: 12, opacity: 0, duration: 0.6 }, '-=0.7')
        .from('.hero__title span', { yPercent: 105, opacity: 0, duration: 0.85, stagger: 0.08 }, '-=0.4')
        .from('.hero__description, .hero__actions .hero__btn', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.45')
        .from('.hero__value-item, .hero__perspective', { y: 14, opacity: 0, duration: 0.6, stagger: 0.08 }, '-=0.35');

      gsap.to('.hero__image', {
        yPercent: 6,
        ease: 'none',
        scrollTrigger: {
          trigger: '.hero__stage',
          start: 'top top',
          end: 'bottom top',
          scrub: 0.65,
        },
      });

      gsap.from('.expertise__eyebrow, .expertise__title, .expertise__intro', {
        y: 24,
        opacity: 0,
        duration: 0.8,
        stagger: 0.12,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.expertise', start: 'top 72%' },
      });

      gsap.from('.service-row', {
        x: -18,
        opacity: 0,
        duration: 0.65,
        stagger: 0.09,
        ease: 'power2.out',
        scrollTrigger: { trigger: '.service-list', start: 'top 78%' },
      });

      gsap.from('.expertise__image-frame', {
        clipPath: 'inset(0 0 0 100%)',
        duration: 1.1,
        ease: 'power4.inOut',
        scrollTrigger: { trigger: '.expertise__visual', start: 'top 78%' },
      });

      gsap.from('.closing__image', {
        clipPath: 'inset(0 100% 0 0)',
        scale: 1.035,
        duration: 1.2,
        ease: 'power3.inOut',
        scrollTrigger: { trigger: '.closing__visual', start: 'top 78%' },
      });

      const footerTimeline = gsap.timeline({
        defaults: { ease: 'power3.out' },
        scrollTrigger: { trigger: '.site-footer', start: 'top 84%' },
      });

      footerTimeline
        .from('.site-footer__eyebrow, .site-footer__title span, .site-footer__cta-circle', {
          y: 20,
          opacity: 0,
          duration: 0.75,
          stagger: 0.09,
        })
        .from('.site-footer__col', {
          y: 16,
          opacity: 0,
          duration: 0.65,
          stagger: 0.08,
        }, '-=0.45')
        .from('.site-footer__bottom', {
          y: 12,
          opacity: 0,
          duration: 0.55,
        }, '-=0.35');
    }, page);

    if (document.fonts?.ready) {
      document.fonts.ready.then(() => ScrollTrigger.refresh());
    }

    return () => context.revert();
  }, []);

  return (
    <div className="min-h-screen" ref={pageRef}>
      <main>
        <Hero />
        <Expertise />
        <Closing />
      </main>
      <Footer />
    </div>
  );
}
