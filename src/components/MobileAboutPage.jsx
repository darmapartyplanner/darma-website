import { ABOUT_DATA, IG_URL, WA_DISPLAY, WA_NUMBER } from "../data/content";
import { InstagramIcon, WhatsAppIcon } from "./Icons";
import SmartImage from "./SmartImage";

export default function MobileAboutPage({ onBack, onOpenAdmin }) {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Kak Darma, saya ingin konsultasi dekorasi acara di Padang."
  )}`;

  return (
    <div className="stitch-mobile-page stitch-about-page">
      {/* Contextual Header */}
      <header className="m-ctx-header">
        <button
          type="button"
          className="m-circle-icon-btn"
          aria-label="Kembali ke beranda"
          onClick={onBack}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <h1 className="m-ctx-header__title">Tentang Kami</h1>

        <a
          href={IG_URL}
          target="_blank"
          rel="noopener noreferrer"
          className="m-circle-icon-btn m-circle-icon-btn--teal"
          aria-label="Instagram Darma Party Planner"
        >
          <InstagramIcon />
        </a>
      </header>

      <div className="m-about-main">
        {/* Brand Story Section */}
        <section aria-label="Profil Darma Party Planner" className="m-about-story-card">
          <img
            src="/images/stitch-owner-hero.jpg"
            alt="Logo Darma Party Planner"
            className="m-about-crest"
            width="112"
            height="112"
          />

          <div className="m-about-headings">
            <span className="m-about-eyebrow">{ABOUT_DATA.eyebrow}</span>
            <h2 className="m-about-title">{ABOUT_DATA.title}</h2>
            <p className="m-about-tagline">{ABOUT_DATA.tagline}</p>
          </div>

          <p className="m-about-summary">{ABOUT_DATA.summary}</p>

          <div className="m-about-metrics">
            {ABOUT_DATA.metrics.map((m) => (
              <div key={m.label} className="m-about-metric-box">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </div>
            ))}
          </div>
        </section>

        {/* Owner Profile Section */}
        <section aria-label="Profil Owner" className="m-about-owner-section">
          <h3 className="m-about-section-title">Mengenal Owner</h3>

          <article className="m-owner-card">
            <div className="m-owner-head">
              <div className="m-owner-avatar">
                <SmartImage
                  src="/images/stitch-owner-avatar.jpg"
                  alt="Darma — Owner Darma Party Planner Padang"
                  width="80"
                  height="80"
                  loading="lazy"
                />
              </div>
              <div className="m-owner-meta">
                <span className="m-owner-role">{ABOUT_DATA.ownerRole}</span>
                <h4 className="m-owner-name">Darma</h4>
                <span className="m-owner-loc">Berbasis di Kota Padang</span>
              </div>
            </div>

            <blockquote className="m-owner-quote">
              “{ABOUT_DATA.ownerQuote}”
            </blockquote>

            <div className="m-owner-checks">
              {ABOUT_DATA.highlights.map((item) => (
                <div key={item} className="m-owner-check-row">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.3-3.6-3.6 1.4-1.4 2.2 2.2 4.8-4.8 1.4 1.4-6.2 6.2Z" />
                  </svg>
                  <span>{item}</span>
                </div>
              ))}
            </div>
          </article>
        </section>

        {/* Direct WhatsApp CTA */}
        <section aria-label="Hubungi kami" className="m-about-actions">
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="m-about-wa-cta"
          >
            <WhatsAppIcon />
            <span>Konsultasi via WA ({WA_DISPLAY})</span>
          </a>

          <button
            type="button"
            className="m-about-admin-link"
            onClick={onOpenAdmin}
          >
            + Kelola / Tambah Paket (Admin)
          </button>
        </section>
      </div>
    </div>
  );
}
