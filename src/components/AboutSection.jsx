import { motion } from "framer-motion";
import { ABOUT_DATA, WA_DISPLAY, WA_NUMBER } from "../data/content";
import { WhatsAppIcon } from "./Icons";
import SmartImage from "./SmartImage";

export default function AboutSection() {
  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Kak Darma, saya ingin konsultasi konsep dekorasi acara di Padang."
  )}`;

  return (
    <section id="tentang" className="about-section" aria-labelledby="about-heading">
      <div className="container about-grid">
        <motion.div
          className="about-story"
          initial={{ opacity: 0, y: 18 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.45 }}
        >
          <div className="about-crest-row">
            <img
              src="/images/stitch-owner-hero.jpg"
              alt="Logo Darma Party Planner 2015"
              className="about-crest-img"
              width="64"
              height="64"
              loading="lazy"
            />
            <div>
              <p className="eyebrow">{ABOUT_DATA.eyebrow}</p>
              <h2 id="about-heading" className="section-title">
                {ABOUT_DATA.title}
              </h2>
            </div>
          </div>

          <p className="about-tagline">{ABOUT_DATA.tagline}</p>
          <p className="section-subtitle">{ABOUT_DATA.summary}</p>

          <ul className="about-metrics" aria-label="Rekam jejak Darma Party Planner">
            {ABOUT_DATA.metrics.map((m) => (
              <li key={m.label} className="about-metric-pill">
                <strong>{m.value}</strong>
                <span>{m.label}</span>
              </li>
            ))}
          </ul>
        </motion.div>

        <motion.div
          className="owner-card"
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.25 }}
          transition={{ duration: 0.48, delay: 0.08 }}
        >
          <div className="owner-card__header">
            <div className="owner-card__avatar">
              <SmartImage
                src="/images/stitch-owner-avatar.jpg"
                alt="Darma — Owner Darma Party Planner Padang"
                width="120"
                height="120"
                loading="lazy"
              />
            </div>
            <div>
              <span className="owner-card__role">{ABOUT_DATA.ownerRole}</span>
              <h3 className="owner-card__name">Mengenal Owner</h3>
              <p className="owner-card__loc">{ABOUT_DATA.ownerName}</p>
            </div>
          </div>

          <blockquote className="owner-card__quote">
            <p>“{ABOUT_DATA.ownerQuote}”</p>
          </blockquote>

          <ul className="owner-card__checks">
            {ABOUT_DATA.highlights.map((item) => (
              <li key={item}>
                <span aria-hidden="true">✓</span>
                <span>{item}</span>
              </li>
            ))}
          </ul>

          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa btn--sm btn--full"
          >
            <WhatsAppIcon />
            Konsultasi via WA ({WA_DISPLAY})
          </a>
        </motion.div>
      </div>
    </section>
  );
}
