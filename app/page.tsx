"use client";

import {
  siInstagram,
  siFacebook,
  siGmail,
} from "simple-icons";

const email = "pulok189@gmail.com";

const whatsapp = "8801868123249";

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
    name: "jakeechowdhury",
    handle: "@jakeechowdhury",
    initials: "JC",
    text: "His work is amazing. My sales have increased since he managed my account. Well done. Highly recommended.",
  },
  {
    name: "danielhouston09",
    handle: "@danielhouston09",
    initials: "DH",
    text: "Kollol Chandra provided excellent service by helping me find relevant, SEO-friendly hashtags for my Facebook posts. His strategies helped my business grow.",
  },
  {
    name: "efootballpes930",
    handle: "@efootballpes930",
    initials: "EP",
    text: "Since he took over managing my page, sales have noticeably increased. His post designs are clean, strategic and visually professional.",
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

export default function Home() {
  return (
    <main className="portfolio">
      {/* Header */}
      <header className="topbar">
        <a
          className="brand"
          href="#home"
          aria-label="Pulok Digital Marketing"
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

        <nav className="top-navigation" aria-label="Main navigation">
          <a href="#home">Home</a>
          <a href="#work">Work</a>
          <a href="#results">Results</a>
          <a href="#reviews">Reviews</a>
          <a href="#contact">Contact</a>

          <a
            className="nav-support"
            href={`https://wa.me/${whatsapp}`}
            target="_blank"
            rel="noreferrer"
          >
            Support
          </a>
        </nav>
      </header>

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
            Ads Campaign Specialist
          </p>

          <div className="description">
            <p>
              I help businesses grow through targeted digital
              advertising, audience research and practical marketing
              strategies across Facebook, Instagram and other digital
              platforms.
            </p>

            <p className="description-secondary">
              My focus is simple: reaching the right audience,
              improving campaign performance and helping businesses
              generate better leads and sales.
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

        {/* Contact */}
        <div className="contact-area" id="contact">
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
        </div>
      </section>

      {/* Selected Work */}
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
          A selection of my recent digital marketing work.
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

        <p className="section-subtitle">
          A look at campaign performance and advertising results.
        </p>

        <div
          className="results-showcase"
          aria-label="Marketing results"
        >
          <div className="results-track">
            {[...resultPhotos, ...resultPhotos].map(
              (photo, index) => (
                <div
                  className="result-card"
                  key={`${photo}-${index}`}
                >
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
      </section>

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
          Feedback from clients about my work and services.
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

                <span className="review-label">
                  Client Feedback
                </span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <div className="footer-inner">
          <div className="footer-main">
            <a
              className="footer-profile"
              href="#home"
            >
              <span className="footer-photo">
                <img
                  src="/images/pulok-profile.jpg"
                  alt="Pulok"
                />
              </span>

              <span>
                <strong>PULOK</strong>
                <small>Digital Marketing</small>
              </span>
            </a>

            <p className="footer-description">
              Digital marketing and advertising solutions focused
              on practical strategies, better campaigns and business
              growth.
            </p>

            <a
              className="footer-cta"
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              Let's Work Together
              <span>→</span>
            </a>
          </div>

          <div className="footer-column">
            <h3>Explore</h3>

            <a href="#home">Home</a>
            <a href="#work">Selected Work</a>
            <a href="#results">Results</a>
            <a href="#reviews">Reviews</a>
          </div>

          <div className="footer-column">
            <h3>Contact</h3>

            <a href={`mailto:${email}`}>
              {email}
            </a>

            <a
              href={`https://wa.me/${whatsapp}`}
              target="_blank"
              rel="noreferrer"
            >
              WhatsApp
            </a>

            <a
              href="https://www.facebook.com/share/1bYWMZCb7K/?mibextid=wwXIfr"
              target="_blank"
              rel="noreferrer"
            >
              Facebook
            </a>

            <a
              href="https://www.instagram.com/mr.pulok_ch_.27?vrfl=bWZ0OTRuengwdHk5&utm_source=qr"
              target="_blank"
              rel="noreferrer"
            >
              Instagram
            </a>
          </div>
        </div>

        <div className="footer-bottom">
          <span>
            © 2026 JIhad AI Tech limited. All rights reserved.
          </span>

          <a href="#home">
            Back to top ↑
          </a>
        </div>
      </footer>
    </main>
  );
}