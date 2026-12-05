import { useState } from "react";
import { IG_URL, WA_NUMBER } from "../data/content";

export default function MobileBottomNav() {
  const [activeNav, setActiveNav] = useState("home");

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin tanya paket & ketersediaan tanggal."
  )}`;

  return (
    <nav className="mobile-bottom-nav" aria-label="Navigasi utama mobile">
      <a
        href="#"
        aria-label="Beranda"
        className={`mobile-bottom-nav__btn ${activeNav === "home" ? "is-active" : ""}`}
        onClick={() => setActiveNav("home")}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </a>

      <a
        href="#m-paket-list"
        aria-label="Paket Dekorasi"
        className={`mobile-bottom-nav__btn ${activeNav === "paket" ? "is-active" : ""}`}
        onClick={() => setActiveNav("paket")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <path d="M12 8v12M3 12h18M7.5 8a2.5 2.5 0 1 1 4.5-1.5A2.5 2.5 0 1 1 16.5 8" />
        </svg>
      </a>

      <a
        href={IG_URL}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Galeri Portofolio Instagram"
        className="mobile-bottom-nav__btn"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="3" width="18" height="18" rx="2" />
          <circle cx="8.5" cy="8.5" r="1.5" />
          <path d="m21 15-5-5L5 21" />
        </svg>
      </a>

      <a
        href="#tentang"
        aria-label="Tentang Kami"
        className={`mobile-bottom-nav__btn ${activeNav === "tentang" ? "is-active" : ""}`}
        onClick={() => setActiveNav("tentang")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <circle cx="12" cy="12" r="10" />
          <path d="M12 16v-4M12 8h.01" />
        </svg>
      </a>

      <a
        href={waHref}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat WhatsApp"
        className="mobile-bottom-nav__btn"
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 11.5a8.38 8.38 0 0 1-.9 3.8 8.5 8.5 0 0 1-7.6 4.7 8.38 8.38 0 0 1-3.8-.9L3 21l1.9-5.7a8.38 8.38 0 0 1-.9-3.8 8.5 8.5 0 0 1 4.7-7.6 8.38 8.38 0 0 1 3.8-.9h.5a8.48 8.48 0 0 1 8 8v.5Z" />
        </svg>
      </a>
    </nav>
  );
}
