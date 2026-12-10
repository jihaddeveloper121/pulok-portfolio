"use client";

import { useState } from "react";
import {
  siInstagram,
  siFacebook,
  siGmail,
} from "simple-icons";

const email = "pulok189@gmail.com";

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

const services = [
  {
    number: "01",
    title: "Meta Ads Campaigns",
    text: "Strategic Facebook and Instagram advertising campaigns designed to reach the right audience and generate measurable business results.",
  },
  {
    number: "02",
    title: "Digital Marketing",
    text: "Complete digital marketing strategies focused on brand awareness, audience growth, lead generation and sales.",
  },
  {
    number: "03",
    title: "AI Marketing Solutions",
    text: "AI-powered tools and workflows to improve marketing productivity, content strategy, research and campaign performance.",
  },
  {
    number: "04",
    title: "Social Media Growth",
    text: "Audience targeting, content direction, hashtag research and strategic optimization to build a stronger social presence.",
  },
];

const experiences = [
  {
    year: "2022 — Present",
    title: "Professional Digital Marketer",
    text: "Managing digital advertising campaigns, social media strategies and performance-focused marketing solutions for businesses.",
  },
  {
    year: "Continuous Growth",
    title: "Ads Campaign Specialist",
    text: "Focused on campaign structure, audience targeting, budget optimization, creative testing and performance monitoring.",
  },
  {
    year: "AI Era",
    title: "AI Marketing Expert",
    text: "Using modern AI tools and technologies to improve productivity, research, creative workflows and marketing strategy.",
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

function ArrowIcon() {
  return (
    <svg
      className="menu-arrow-icon"
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      strokeLinejoin="round"
      aria-hidden="true"
    >
      <path d="M5 12h14" />
      <path d="m13 6 6 6-6 6" />
    </svg>
  );
}

function CloseIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="2"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M6 6l12 12" />
      <path d="M18 6 6 18" />
    </svg>
  );
}

function MenuIcon() {
  return (
    <svg
      viewBox="0 0 24 24"
      fill="none"
      stroke="currentColor"
      strokeWidth="1.8"
      strokeLinecap="round"
      aria-hidden="true"
    >
      <path d="M4 7h16" />
      <path d="M4 12h16" />
      <path d="M4 17h16" />
    </svg>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);

  const closeMenu = () => {
    setMenuOpen(false);
  };

  const openWhatsApp = () => {
    const message = encodeURIComponent(
      "Hello Pulok, I would like to discuss your digital marketing services."
    );

    window.open(
      `https://wa.me/?text=${message}`,
      "_blank",
      "noopener,noreferrer"
    );
  };

  return (
    <main className="portfolio">
      {/* =========================
          Header
      ========================= */}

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

        <nav className="desktop-nav" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#about">About</a>
          <a href="#services">Services</a>
          <a href="#experience">Experience</a>
          <a href="#results">Results</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>

          <button
            type="button"
            className="desktop-support"
            onClick={openWhatsApp}
          >
            Support
          </button>
        </nav>

        <div className="header-actions">
          <button
            type="button"
            className="header-cta"
            onClick={openWhatsApp}
          >
            Let&apos;s Work Together
          </button>

          <button
            type="button"
            className="menu-button"
            onClick={() => setMenuOpen(true)}
            aria-label="Open menu"
            aria-expanded={menuOpen}
          >
            <MenuIcon />
            <span>Menu</span>
          </button>
        </div>
      </header>

      {/* =========================
          Mobile Menu
      ========================= */}

      <div
        className={`menu-overlay ${menuOpen ? "menu-overlay-open" : ""}`}
        onClick={closeMenu}
        aria-hidden={!menuOpen}
      />

      <aside
        className={`mobile-menu ${menuOpen ? "mobile-menu-open" : ""}`}
        aria-label="Mobile navigation"
        aria-hidden={!menuOpen}
      >
        <div className="mobile-menu-header">
          <div>
            <span className="mobile-menu-label">NAVIGATION</span>
            <strong>PULOK.</strong>
          </div>

          <button
            type="button"
            className="menu-close"
            onClick={closeMenu}
            aria-label="Close menu"
          >
            <CloseIcon />
          </button>
        </div>

        <nav className="mobile-nav">
          <a href="#home" onClick={closeMenu}>
            <span>01</span>
            <strong>Home</strong>
            <ArrowIcon />
          </a>

          <a href="#about" onClick={closeMenu}>
            <span>02</span>
            <strong>About</strong>
            <ArrowIcon />
          </a>

          <a href="#services" onClick={closeMenu}>
            <span>03</span>
            <strong>Services</strong>
            <ArrowIcon />
          </a>

          <a href="#experience" onClick={closeMenu}>
            <span>04</span>
            <strong>Work Experience</strong>
            <ArrowIcon />
          </a>

          <a href="#results" onClick={closeMenu}>
            <span>05</span>
            <strong>Results</strong>
            <ArrowIcon />
          </a>

          <a href="#reviews" onClick={closeMenu}>
            <span>06</span>
            <strong>Reviews</strong>
            <ArrowIcon />
          </a>

          <a href="#contact" onClick={closeMenu}>
            <span>07</span>
            <strong>Contact</strong>
            <ArrowIcon />
          </a>

          <button
            type="button"
            className="mobile-support"
            onClick={() => {
              closeMenu();
              openWhatsApp();
            }}
          >
            <span>08</span>
            <strong>Support — WhatsApp</strong>
            <ArrowIcon />
          </button>
        </nav>

        <button
          type="button"
          className="mobile-menu-cta"
          onClick={() => {
            closeMenu();
            openWhatsApp();
          }}
        >
          <span>Start a project</span>
          <ArrowIcon />
        </button>

        <div className="mobile-menu-footer">
          <span>Digital Marketing</span>
          <span>AI Solutions</span>
          <span>Ads Campaigns</span>
        </div>
      </aside>

      {/* =========================
          Hero
      ========================= */}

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

          {/* Professional Description */}
          <div className="description">
            <p>
              I specialize in creating and managing strategic, targeted
              advertising campaigns on Facebook, Instagram, and other
              digital platforms. I am also an AI Expert, skilled in using
              AI-powered tools and technologies to create smart marketing
              strategies, improve productivity, and deliver better results.
            </p>

            <p>
              My goal is to reach the right audience, increase brand
              awareness, generate quality leads, and drive more sales for
              your business. Through strategic audience targeting, budget
              optimization, AI-powered solutions, and continuous campaign
              monitoring, I help businesses achieve better advertising
              performance and maximize their return on investment (ROI).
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
          href={`mailto:${email}?subject=${encodeURIComponent(
            "Digital Marketing Inquiry"
          )}&body=${encodeURIComponent(
            "Hello Pulok,\n\nI would like to discuss your digital marketing services.\n\n"
          )}`}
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
            href="https://www.instagram.com/mr.pulok_ch_.27?vrfl=bWZ0OTRuengwdHk5&utm_source=qr"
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
            href="https://www.facebook.com/share/1bYWMZCb7K/?mibextid=wwXIfr"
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
            href={`mailto:${email}`}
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

      {/* =========================
          About
      ========================= */}

      <section className="about-section" id="about">
        <div className="about-inner">
          <div className="section-heading left-heading">
            <span />

            <h2>About Me</h2>
          </div>

          <div className="about-grid">
            <div className="about-number">
              <strong>01</strong>
              <span>ABOUT</span>
            </div>

            <div className="about-content">
              <h3>
                Turning digital strategy into
                <em> measurable growth.</em>
              </h3>

              <p>
                I am Kolpok Chandra Pulok, a professional digital marketer
                focused on advertising campaigns, social media growth and
                AI-powered marketing solutions.
              </p>

              <p>
                I believe effective marketing is not only about creating
                attractive content. It is about understanding people,
                finding the right audience, making smart decisions with
                data and continuously improving performance.
              </p>

              <div className="about-points">
                <span>Audience Strategy</span>
                <span>Campaign Optimization</span>
                <span>AI-Powered Workflow</span>
                <span>Performance Marketing</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* =========================
          Services
      ========================= */}

      <section className="services-section" id="services">
        <div className="services-inner">
          <div className="section-heading">
            <span />

            <h2>Services</h2>

            <span />
          </div>

          <p className="section-subtitle">
            Strategic digital solutions built around business growth.
          </p>

          <div className="services-list">
            {services.map((service) => (
              <article
                className="service-card"
                key={service.number}
              >
                <span className="service-number">
                  {service.number}
                </span>

                <div className="service-content">
                  <h3>{service.title}</h3>

                  <p>{service.text}</p>
                </div>

                <span className="service-arrow">
                  →
                </span>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          Work Experience
      ========================= */}

      <section
        className="experience-section"
        id="experience"
      >
        <div className="experience-inner">
          <div className="section-heading left-heading">
            <span />

            <h2>Work Experience</h2>
          </div>

          <p className="experience-intro">
            Experience built through real campaigns, continuous learning
            and practical digital marketing work.
          </p>

          <div className="experience-list">
            {experiences.map((experience, index) => (
              <article
                className="experience-item"
                key={`${experience.title}-${index}`}
              >
                <div className="experience-year">
                  {experience.year}
                </div>

                <div className="experience-line">
                  <span />
                </div>

                <div className="experience-content">
                  <h3>{experience.title}</h3>

                  <p>{experience.text}</p>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      {/* =========================
          Selected Work
      ========================= */}

      <section
        className="work-section"
        id="work"
      >
        <div className="section-heading">
          <span />

          <h2>Selected Work</h2>

          <span />
        </div>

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

      {/* =========================
          Results
      ========================= */}

      <section
        className="results-section"
        id="results"
      >
        <div className="results-header">
          <div className="section-heading left-heading">
            <span />

            <h2>Real Results</h2>
          </div>

          <div className="results-heading-copy">
            <span>PROOF OF PERFORMANCE</span>

            <p>
              Work that speaks for itself.
            </p>
          </div>
        </div>

        <div
          className="results-ticker"
          aria-label="Marketing results showcase"
        >
          <div className="results-ticker-track">
            {[...resultPhotos, ...resultPhotos].map(
              (photo, index) => (
                <div
                  className="result-card"
                  key={`${photo}-${index}`}
                >
                  <div className="result-card-number">
                    {String((index % resultPhotos.length) + 1).padStart(
                      2,
                      "0"
                    )}
                  </div>

                  <img
                    src={photo}
                    alt={`Marketing result ${
                      (index % resultPhotos.length) + 1
                    }`}
                    loading="lazy"
                  />
                </div>
              )
            )}
          </div>
        </div>

        <div className="results-note">
          <span />
          <p>
            Performance, strategy and consistency — all in one place.
          </p>
          <span />
        </div>
      </section>

      {/* =========================
          Reviews
      ========================= */}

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

      {/* =========================
          Contact / CTA
      ========================= */}

      <section
        className="contact-section"
        id="contact"
      >
        <div className="contact-box">
          <span className="contact-eyebrow">
            HAVE A PROJECT IN MIND?
          </span>

          <h2>
            Let&apos;s build something
            <em> that performs.</em>
          </h2>

          <p>
            Tell me about your business, your goals and what you want to
            achieve. Let&apos;s turn your next idea into a strategic digital
            marketing campaign.
          </p>

          <div className="contact-actions">
            <button
              type="button"
              className="primary-cta"
              onClick={openWhatsApp}
            >
              <span>Let&apos;s Work Together</span>
              <ArrowIcon />
            </button>

            <a
              className="secondary-cta"
              href={`mailto:${email}?subject=${encodeURIComponent(
                "Digital Marketing Project"
              )}`}
            >
              Email Me
              <ArrowIcon />
            </a>
          </div>
        </div>
      </section>

      {/* =========================
          Footer
      ========================= */}

      <footer className="site-footer">
        <a
          className="footer-brand"
          href="#home"
        >
          PULOK<span>.</span>
        </a>

        <p className="footer-tagline">
          Digital Marketing, Ads Campaigns &amp; AI Solutions
        </p>

        <nav
          className="footer-links"
          aria-label="Footer navigation"
        >
          <a href="#home">
            Home
          </a>

          <a href="#about">
            About
          </a>

          <a href="#services">
            Services
          </a>

          <a href="#experience">
            Experience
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

          <button
            type="button"
            onClick={openWhatsApp}
          >
            Support
          </button>
        </nav>

        <div className="footer-divider" />

        <p className="copyright">
          © 2026 Jihad | Software Developer
        </p>
      </footer>
    </main>
  );
}