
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
    name: "Sample Client 01",
    handle: "@client_feedback_01",
    initials: "C1",
    text: "Communication was clear throughout the campaign, and the strategy was explained in a way that was easy to understand.",
  },
  {
    name: "Sample Client 02",
    handle: "@client_feedback_02",
    initials: "C2",
    text: "The planning process felt organized, with a clear focus on the campaign goals and target audience.",
  },
  {
    name: "Sample Client 03",
    handle: "@client_feedback_03",
    initials: "C3",
    text: "I appreciated the attention to detail and the regular discussion about ways to improve the campaign.",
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
            And Ads Campaign Experts
          </p>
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

          <span className="email-address">{email}</span>
          <span className="email-arrow">→</span>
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

          <a href={`mailto:${email}`} aria-label="Gmail">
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
      <section className="work-section" id="work">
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
      <section className="reviews-section" id="reviews">
        <div className="section-heading">
          <span />
          <h2>Client Feedback</h2>
          <span />
        </div>

        <p className="review-disclaimer">
          Sample feedback layout — replace with verified client reviews.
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
                  <strong>{review.name}</strong>
                  <span>{review.handle}</span>
                </div>

                <span className="review-quote" aria-hidden="true">
                  “
                </span>
              </div>

              <p className="review-text">{review.text}</p>

              <div className="review-bottom">
                <span className="review-stars" aria-label="Sample rating">
                  ★★★★★
                </span>
                <span className="sample-label">Sample</span>
              </div>
            </article>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="site-footer">
        <a className="footer-brand" href="#home">
          PULOK<span>.</span>
        </a>

        <p className="footer-tagline">
          Digital Marketing & Ads Campaigns
        </p>

        <nav className="footer-links" aria-label="Footer navigation">
          <a href="#home">Home</a>
          <a href="#work">My Work</a>
          <a href="#reviews">Feedback</a>
          <a href={`mailto:${email}`}>Contact</a>
        </nav>

        <div className="footer-divider" />

      
          <p className="copyright">
           © 2026 Jihad | Software Developer
          </p>
      </footer>
    </main>
  );
}
