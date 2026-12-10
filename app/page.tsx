"use client";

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

      {/* Footer */}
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

          <a href="#work">
            My Work
          </a>

          <a href="#reviews">
            Feedback
          </a>

          <a href={`mailto:${email}`}>
            Contact
          </a>
        </nav>

        <div className="footer-divider" />

        <p className="copyright">
          © 2026 Jihad | Software Developer
        </p>
      </footer>
    </main>
  );
}