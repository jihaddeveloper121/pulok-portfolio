"use client";

import { useEffect, useRef, useState } from "react";
import {
  siInstagram,
  siFacebook,
  siGmail,
} from "simple-icons";

const email = "pulok189@gmail.com";

const whatsappNumber = "8801868123249";

const whatsappMessage =
  "Hello Pulok,\n\nI would like to discuss your digital marketing services.\n\n";

const whatsappLink = `https://wa.me/${whatsappNumber}?text=${encodeURIComponent(
  whatsappMessage
)}`;

const instagramLink =
  "https://www.instagram.com/mr.pulok_ch_.27?vrfl=bWZ0OTRuengwdHk5&utm_source=qr";

const facebookLink =
  "https://www.facebook.com/share/1bYWMZCb7K/?mibextid=wwXIfr";

const emailLink = `mailto:${email}?subject=${encodeURIComponent(
  "Digital Marketing Inquiry"
)}&body=${encodeURIComponent(
  "Hello Pulok,\n\nI would like to discuss your digital marketing services.\n\n"
)}`;

const workPhotos = [
  "/images/work-1.jpg",
  "/images/work-2.jpg",
  "/images/work-3.jpg",
  "/images/work-4.jpg",
  "/images/work-5.jpg",
  "/images/work-6.jpg",
];

const resultPhotos = [
  "/images/result-01.jpg",
  "/images/result-02.jpg",
  "/images/result-03.jpg",
  "/images/result-04.jpg",
  "/images/result-05.jpg",
];

const reviews = [
  {
    name: "jakeechowdhury 🇩🇪",
    handle: "@jakeechowdhury",
    initials: "JC",
    text: "His work is amazing. My Sales have increased since he managed my account. well done. Highly recommended.",
  },
  {
    name: "danielhouston09 🇬🇧",
    handle: "@danielhouston09",
    initials: "DH",
    text: "Kollol Chandra provided excellent service by helping me find relevant, SEO-friendly hashtags for my Facebook posts. my businesses grow her tricks. Well done",
  },
  {
    name: "efootballpes930 🇨🇦",
    handle: "@efootballpes930",
    initials: "EP",
    text: "His work speaks for itself-since he took over managing my page, sales have noticeably increased. Beyond that, his Facebook post designs are on another lavel- clean, strategic, and visually striking. Every piece Feels international, and the overall branding has become far more professional and engaging.",
  },
];

function SocialIcon({
  path,
  color,
}: {
  path: string;
  color: string;
}) {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="social-svg"
      style={{ color }}
      fill="currentColor"
    >
      <path d={path} />
    </svg>
  );
}

function WhatsAppIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      aria-hidden="true"
      className="whatsapp-svg"
      fill="currentColor"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M20.52 3.48A11.82 11.82 0 0 0 12.08 0C5.54 0 .22 5.32.22 11.86c0 2.09.55 4.13 1.59 5.93L.12 24l6.36-1.67a11.86 11.86 0 0 0 5.6 1.42h.01c6.53 0 11.85-5.32 11.85-11.86 0-3.17-1.23-6.15-3.42-8.41ZM12.09 21.72h-.01a9.85 9.85 0 0 1-5.02-1.37l-.36-.21-3.77.99 1.01-3.68-.23-.38a9.84 9.84 0 0 1-1.51-5.21c0-5.42 4.42-9.84 9.85-9.84 2.63 0 5.1 1.03 6.96 2.9a9.8 9.8 0 0 1 2.88 6.97c0 5.42-4.42 9.83-9.84 9.83Zm5.4-7.37c-.3-.15-1.77-.87-2.05-.97-.28-.1-.48-.15-.69.15-.2.3-.79.97-.97 1.17-.18.2-.36.23-.66.08-.3-.15-1.26-.46-2.4-1.47-.89-.79-1.49-1.76-1.67-2.06-.17-.3-.02-.46.13-.61.14-.14.3-.36.45-.53.15-.18.2-.3.3-.51.1-.2.05-.38-.02-.53-.08-.15-.69-1.66-.94-2.28-.25-.6-.5-.52-.69-.53h-.59c-.2 0-.53.08-.81.38-.28.3-1.06 1.04-1.06 2.54s1.09 2.95 1.24 3.15c.15.2 2.14 3.27 5.19 4.59.73.32 1.3.51 1.74.65.73.23 1.39.2 1.91.12.58-.09 1.77-.72 2.02-1.41.25-.69.25-1.28.18-1.41-.08-.13-.28-.2-.58-.35Z" />
    </svg>
  );
}

function MenuIcon({ open }: { open: boolean }) {
  return (
    <span className={`menu-icon ${open ? "is-open" : ""}`}>
      <span />
      <span />
      <span />
    </span>
  );
}

function SwipeSocialLink({
  href,
  label,
  icon,
  iconClassName,
}: {
  href: string;
  label: string;
  icon: React.ReactNode;
  iconClassName: string;
}) {
  const startX = useRef(0);
  const currentX = useRef(0);
  const isDragging = useRef(false);
  const [offset, setOffset] = useState(0);

  const handlePointerDown = (
    event: React.PointerEvent<HTMLAnchorElement>
  ) => {
    startX.current = event.clientX;
    currentX.current = event.clientX;
    isDragging.current = false;

    event.currentTarget.setPointerCapture(event.pointerId);
  };

  const handlePointerMove = (
    event: React.PointerEvent<HTMLAnchorElement>
  ) => {
    currentX.current = event.clientX;

    const distance = currentX.current - startX.current;

    if (Math.abs(distance) > 8) {
      isDragging.current = true;

      const limitedDistance = Math.max(
        -90,
        Math.min(90, distance)
      );

      setOffset(limitedDistance);
    }
  };

  const handlePointerUp = (
    event: React.PointerEvent<HTMLAnchorElement>
  ) => {
    const distance = currentX.current - startX.current;

    if (Math.abs(distance) > 65) {
      event.preventDefault();
      window.open(href, "_blank", "noopener,noreferrer");
    }

    setOffset(0);

    window.setTimeout(() => {
      isDragging.current = false;
    }, 50);
  };

  const handleClick = (
    event: React.MouseEvent<HTMLAnchorElement>
  ) => {
    if (isDragging.current) {
      event.preventDefault();
    }
  };

  return (
    <a
      href={href}
      target="_blank"
      rel="noreferrer"
      className="swipe-social-card"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerUp}
      onPointerCancel={() => {
        setOffset(0);
        isDragging.current = false;
      }}
      onClick={handleClick}
      style={{
        transform: `translateX(${offset}px)`,
      }}
      aria-label={`Connect through ${label}`}
    >
      <span className={`swipe-social-logo ${iconClassName}`}>
        {icon}
      </span>

      <span className="swipe-social-info">
        <strong>{label}</strong>
        <span>Swipe to connect</span>
      </span>

      <span className="swipe-social-arrow">
        →
      </span>
    </a>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [selectedResult, setSelectedResult] = useState<number | null>(
    null
  );

  const resultTouchStartX = useRef(0);
  const resultTouchEndX = useRef(0);

  useEffect(() => {
    if (!menuOpen && selectedResult === null) {
      document.body.style.overflow = "";
      return;
    }

    document.body.style.overflow = "hidden";

    const handleEscape = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        if (selectedResult !== null) {
          setSelectedResult(null);
        } else {
          setMenuOpen(false);
        }
      }

      if (selectedResult !== null) {
        if (event.key === "ArrowRight") {
          setSelectedResult(
            (current) =>
              current === null
                ? 0
                : (current + 1) % resultPhotos.length
          );
        }

        if (event.key === "ArrowLeft") {
          setSelectedResult(
            (current) =>
              current === null
                ? resultPhotos.length - 1
                : (current - 1 + resultPhotos.length) %
                  resultPhotos.length
          );
        }
      }
    };

    document.addEventListener("keydown", handleEscape);

    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", handleEscape);
    };
  }, [menuOpen, selectedResult]);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const closeResultViewer = () => {
    setSelectedResult(null);
  };

  const showPreviousResult = () => {
    setSelectedResult((current) => {
      if (current === null) {
        return resultPhotos.length - 1;
      }

      return (
        (current - 1 + resultPhotos.length) %
        resultPhotos.length
      );
    });
  };

  const showNextResult = () => {
    setSelectedResult((current) => {
      if (current === null) {
        return 0;
      }

      return (current + 1) % resultPhotos.length;
    });
  };

  const handleResultTouchStart = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    resultTouchStartX.current = event.changedTouches[0].clientX;
    resultTouchEndX.current = event.changedTouches[0].clientX;
  };

  const handleResultTouchMove = (
    event: React.TouchEvent<HTMLDivElement>
  ) => {
    resultTouchEndX.current = event.changedTouches[0].clientX;
  };

  const handleResultTouchEnd = () => {
    const distance =
      resultTouchEndX.current - resultTouchStartX.current;

    if (Math.abs(distance) < 50) {
      return;
    }

    if (distance < 0) {
      showNextResult();
    } else {
      showPreviousResult();
    }
  };

  return (
    <main className="portfolio">
      {/* Header */}

      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Pulok Digital Marketing"
          onClick={closeMenu}
        >
          <span className="brand-photo">
            <img
              src="/images/pulok-profile.jpg"
              alt="Pulok"
            />
          </span>

          <span className="brand-text">
            <strong>PULOK</strong>
            <span>Digital Marketing</span>
          </span>
        </a>

        <button
          type="button"
          className="menu-button"
          onClick={() => setMenuOpen((current) => !current)}
          aria-label={menuOpen ? "Close menu" : "Open menu"}
          aria-expanded={menuOpen}
          aria-controls="main-menu"
        >
          <MenuIcon open={menuOpen} />
          <span>Menu</span>
        </button>
      </header>

      {/* Menu */}

      <div
        className={`menu-overlay ${
          menuOpen ? "menu-overlay-visible" : ""
        }`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      >
        <div
          id="main-menu"
          className={`main-menu ${
            menuOpen ? "main-menu-visible" : ""
          }`}
          onClick={(event) => event.stopPropagation()}
        >
          <div className="menu-top">
            <div>
              <span className="menu-small-title">
                Explore
              </span>

              <h2>Menu</h2>
            </div>

            <button
              type="button"
              className="menu-close"
              onClick={closeMenu}
              aria-label="Close menu"
            >
              ×
            </button>
          </div>

          <nav
            className="menu-navigation"
            aria-label="Main menu"
          >
            <a href="#home" onClick={closeMenu}>
              <strong>Home</strong>
              <span>→</span>
            </a>

            <a href="#work" onClick={closeMenu}>
              <strong>My Work</strong>
              <span>→</span>
            </a>

            <a href="#results" onClick={closeMenu}>
              <strong>Results</strong>
              <span>→</span>
            </a>

            <a href="#reviews" onClick={closeMenu}>
              <strong>Client Feedback</strong>
              <span>→</span>
            </a>

            <a href="#contact" onClick={closeMenu}>
              <strong>Contact</strong>
              <span>→</span>
            </a>

            <a
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
              onClick={closeMenu}
              className="menu-whatsapp-link"
            >
              <span className="menu-number">
                <WhatsAppIcon />
              </span>

              <strong>Support</strong>

              <span>→</span>
            </a>
          </nav>

          <div className="menu-socials">
            <span className="menu-social-title">
              Stay Connected
            </span>

            <div className="menu-social-grid">
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Instagram"
              >
                <span className="menu-instagram-icon">
                  <SocialIcon
                    path={siInstagram.path}
                    color="#ffffff"
                  />
                </span>

                <span>Instagram</span>
              </a>

              <a
                href={facebookLink}
                target="_blank"
                rel="noreferrer"
                aria-label="Facebook"
              >
                <span className="menu-facebook-icon">
                  <SocialIcon
                    path={siFacebook.path}
                    color="#ffffff"
                  />
                </span>

                <span>Facebook</span>
              </a>

              <a
                href={emailLink}
                aria-label="Gmail"
              >
                <span className="menu-gmail-icon">
                  <SocialIcon
                    path={siGmail.path}
                    color="#EA4335"
                  />
                </span>

                <span>Gmail</span>
              </a>
            </div>
          </div>
        </div>
      </div>

      {/* Main Profile */}

      <section className="hero" id="home">
        <div className="portrait">
          <img
            src="/images/pulok-profile.jpg"
            alt="Kolpok Chandra Pulok"
            fetchPriority="high"
          />
        </div>

        <div className="intro">
          <div className="line-heading">
            <span />

            <h1>
              Kolpok Chandra <em>Pulok</em>
            </h1>

            <span />
          </div>

          <p className="profession">
            Professional Digital Marketer
            <br />
            Ads Campaign Expert &amp; AI Expert
          </p>

          <div className="description">
            <p>
              I specialize in creating and managing strategic,
              targeted advertising campaigns on Facebook,
              Instagram, and other digital platforms. I am also
              an AI Expert, skilled in using AI-powered tools and
              technologies to create smart marketing strategies,
              improve productivity, and deliver better results.
            </p>

            <p>
              My goal is to reach the right audience, increase
              brand awareness, generate quality leads, and drive
              more sales for your business. Through strategic
              audience targeting, budget optimization, AI-powered
              solutions, and continuous campaign monitoring, I
              help businesses achieve better advertising
              performance and maximize their return on investment
              (ROI).
            </p>

            <p className="description-thanks">
              Thank You!
            </p>
          </div>
        </div>

        {/* Statistics */}

        <div className="stats">
          <div className="stat">
            <strong>100+</strong>
            <span>Satisfied Clients</span>
          </div>

          <div className="stat">
            <strong>150+</strong>
            <span>Work Complete</span>
          </div>

          <div className="stat">
            <strong>4+</strong>
            <span>Years Experience</span>
          </div>
        </div>

        {/* Email */}

        <a
          className="email-link"
          id="contact"
          href={emailLink}
        >
          <span className="email-icon">
            <SocialIcon
              path={siGmail.path}
              color="#ffffff"
            />
          </span>

          <span className="email-address">
            {email}
          </span>

          <span className="email-arrow">
            →
          </span>
        </a>

        {/* Social Links */}

        <nav
          className="social-links"
          aria-label="Social media"
        >
          <a
            href={instagramLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Instagram"
          >
            <span className="instagram-icon">
              <SocialIcon
                path={siInstagram.path}
                color="#ffffff"
              />
            </span>

            <span>Instagram</span>
          </a>

          <a
            href={facebookLink}
            target="_blank"
            rel="noreferrer"
            aria-label="Facebook"
          >
            <span className="facebook-icon">
              <SocialIcon
                path={siFacebook.path}
                color="#ffffff"
              />
            </span>

            <span>Facebook</span>
          </a>

          <a
            href={emailLink}
            aria-label="Gmail"
          >
            <span className="gmail-icon">
              <SocialIcon
                path={siGmail.path}
                color="#EA4335"
              />
            </span>

            <span>Gmail</span>
          </a>
        </nav>
      </section>

      {/* Work Image Ticker */}

      <section
        className="work-section"
        id="work"
      >
        <p className="section-subtitle">
          A glimpse of my digital marketing work
        </p>

        <div
          className="work-ticker"
          aria-label="Digital marketing work gallery"
        >
          <div className="work-ticker-track">
            {[...workPhotos, ...workPhotos].map(
              (photo, index) => (
                <div
                  className="ticker-photo"
                  key={`${photo}-${index}`}
                >
                  <img
                    src={photo}
                    alt={`Digital marketing work ${
                      (index % workPhotos.length) + 1
                    }`}
                    loading="lazy"
                  />
                </div>
              )
            )}
          </div>
        </div>
      </section>

      {/* Results */}

      <section
        className="results-section"
        id="results"
      >
        <div className="section-heading">
          <span />

          <h2>Results</h2>

          <span />
        </div>

        <p className="results-description">
          Selected campaign results and digital marketing
          outcomes.
        </p>

        <div className="results-grid">
          {resultPhotos.map((photo, index) => (
            <button
              type="button"
              className="result-card"
              key={photo}
              onClick={() => setSelectedResult(index)}
              aria-label={`View result ${index + 1}`}
            >
              <img
                src={photo}
                alt={`Marketing result ${index + 1}`}
                loading="lazy"
              />

              <span className="result-card-overlay">
                View
              </span>
            </button>
          ))}
        </div>
      </section>

      {/* Result Full Screen Viewer */}

      {selectedResult !== null && (
        <div
          className="result-viewer"
          role="dialog"
          aria-modal="true"
          aria-label="Result image viewer"
          onClick={closeResultViewer}
        >
          <button
            type="button"
            className="result-viewer-close"
            onClick={closeResultViewer}
            aria-label="Close image viewer"
          >
            ×
          </button>

          <button
            type="button"
            className="result-viewer-prev"
            onClick={(event) => {
              event.stopPropagation();
              showPreviousResult();
            }}
            aria-label="Previous image"
          >
            ‹
          </button>

          <div
            className="result-viewer-image-wrap"
            onClick={(event) => event.stopPropagation()}
            onTouchStart={handleResultTouchStart}
            onTouchMove={handleResultTouchMove}
            onTouchEnd={handleResultTouchEnd}
          >
            <img
              src={resultPhotos[selectedResult]}
              alt={`Marketing result ${
                selectedResult + 1
              } full screen`}
              className="result-viewer-image"
            />
          </div>

          <button
            type="button"
            className="result-viewer-next"
            onClick={(event) => {
              event.stopPropagation();
              showNextResult();
            }}
            aria-label="Next image"
          >
            ›
          </button>

          <span className="result-viewer-count">
            {selectedResult + 1} / {resultPhotos.length}
          </span>
        </div>
      )}

      {/* Client Feedback */}

      <section
        className="reviews-section"
        id="reviews"
      >
        <div className="section-heading">
          <span />

          <h2>Client Feedback</h2>

          <span />
        </div>

        <p className="review-disclaimer">
          What clients say about my work and services.
        </p>

        <div className="reviews-list">
          {reviews.map((review, index) => (
            <article
              className="review-item"
              key={review.handle}
              style={{
                animationDelay: `${index * 180}ms`,
              }}
            >
              <div className="review-profile">
                <div
                  className={`review-avatar avatar-${index + 1}`}
                  aria-hidden="true"
                >
                  {review.initials}
                </div>

                <div className="review-user">
                  <strong>
                    {review.name}
                  </strong>

                  <span>
                    {review.handle}
                  </span>
                </div>

                <span
                  className="review-quote"
                  aria-hidden="true"
                >
                  “
                </span>
              </div>

              <p className="review-text">
                {review.text}
              </p>

              <div className="review-bottom">
                <span
                  className="review-stars"
                  aria-label="5 star rating"
                >
                  ★★★★★
                </span>

                <span className="verified-label">
                  Client Review
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Let's Work Together */}

      <section className="work-together-section">
        <div className="work-together-content">
          <span className="work-together-label">
            Ready to grow?
          </span>

          <h2>
            Let&apos;s Work Together
          </h2>

          <p>
            Let&apos;s discuss your business, marketing goals,
            advertising campaigns, and how I can help you achieve
            better results.
          </p>

          <div className="swipe-connect-area">
            <span className="swipe-connect-title">
              Choose a way to connect
            </span>

            <div className="swipe-connect-list">
              <SwipeSocialLink
                href={whatsappLink}
                label="WhatsApp"
                icon={<WhatsAppIcon />}
                iconClassName="whatsapp-swipe"
              />

              <SwipeSocialLink
                href={emailLink}
                label="Gmail"
                icon={
                  <SocialIcon
                    path={siGmail.path}
                    color="#ffffff"
                  />
                }
                iconClassName="gmail-swipe"
              />

              <SwipeSocialLink
                href={instagramLink}
                label="Instagram"
                icon={
                  <SocialIcon
                    path={siInstagram.path}
                    color="#ffffff"
                  />
                }
                iconClassName="instagram-swipe"
              />

              <SwipeSocialLink
                href={facebookLink}
                label="Facebook"
                icon={
                  <SocialIcon
                    path={siFacebook.path}
                    color="#ffffff"
                  />
                }
                iconClassName="facebook-swipe"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Footer */}

      <footer className="site-footer">
        <div className="footer-main">
          <div className="footer-profile">
            <a
              className="footer-brand"
              href="#home"
            >
              PULOK<span>.</span>
            </a>

            <p className="footer-description">
              Professional Digital Marketer, Ads Campaign Expert
              and AI Expert helping businesses reach the right
              audience, build stronger brands, generate quality
              leads, and achieve better advertising results through
              strategic digital marketing and AI-powered solutions.
            </p>

            <a
              className="footer-whatsapp"
              href={whatsappLink}
              target="_blank"
              rel="noreferrer"
            >
              <span className="footer-whatsapp-icon">
                <WhatsAppIcon />
              </span>

              <span>Talk to me on WhatsApp</span>
            </a>
          </div>

          <div className="footer-column">
            <span className="footer-column-title">
              Explore
            </span>

            <nav
              className="footer-links"
              aria-label="Footer navigation"
            >
              <a href="#home">
                Home
              </a>

              <a href="#work">
                My Work
              </a>

              <a href="#results">
                Results
              </a>

              <a href="#reviews">
                Feedback
              </a>

              <a href="#contact">
                Contact
              </a>
            </nav>
          </div>

          <div className="footer-column">
            <span className="footer-column-title">
              Connect
            </span>

            <nav className="footer-social-links">
              <a
                href={instagramLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="footer-social-icon instagram-footer-icon">
                  <SocialIcon
                    path={siInstagram.path}
                    color="#ffffff"
                  />
                </span>

                Instagram
              </a>

              <a
                href={facebookLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="footer-social-icon facebook-footer-icon">
                  <SocialIcon
                    path={siFacebook.path}
                    color="#ffffff"
                  />
                </span>

                Facebook
              </a>

              <a href={emailLink}>
                <span className="footer-social-icon gmail-footer-icon">
                  <SocialIcon
                    path={siGmail.path}
                    color="#EA4335"
                  />
                </span>

                Gmail
              </a>

              <a
                href={whatsappLink}
                target="_blank"
                rel="noreferrer"
              >
                <span className="footer-social-icon whatsapp-footer-icon">
                  <WhatsAppIcon />
                </span>

                WhatsApp
              </a>
            </nav>
          </div>
        </div>

        <div className="footer-divider" />

        <div className="footer-bottom">
          <p className="copyright">
            © 2026 Jihad | Software Developer
          </p>

          <p className="footer-location">
            Digital Marketing &amp; AI Solutions
          </p>
        </div>
      </footer>
    </main>
  );
}