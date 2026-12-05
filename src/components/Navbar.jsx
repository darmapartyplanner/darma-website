import { useEffect, useState } from "react";
import { motion } from "framer-motion";
import { WA_NUMBER } from "../data/content";
import { WhatsAppIcon } from "./Icons";

const NAV_ITEMS = [
  { id: "kategori", label: "Kategori" },
  { id: "paket", label: "Paket" },
  { id: "galeri", label: "Galeri" },
  { id: "tentang", label: "Tentang" },
  { id: "booking", label: "Booking" },
  { id: "faq", label: "FAQ" },
];

export default function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [isMobile, setIsMobile] = useState(false);
  const [activeSection, setActiveSection] = useState("");

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 860px)");
    const sync = () => {
      setIsMobile(mq.matches);
      if (!mq.matches) setMenuOpen(false);
    };
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    const elements = NAV_ITEMS.map((item) => document.getElementById(item.id)).filter(
      Boolean
    );
    if (!elements.length) return undefined;

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        }
      },
      { rootMargin: "-30% 0px -55% 0px" }
    );

    for (const el of elements) observer.observe(el);
    return () => observer.disconnect();
  }, []);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin tanya paket & ketersediaan tanggal acara."
  )}`;

  return (
    <header className="site-header">
      <div className="container header-inner">
        <a href="#" className="brand" aria-label="Darma Party Planner — Beranda">
          <img
            src="/images/stitch-owner-hero.jpg"
            alt=""
            className="brand__crest"
            width="36"
            height="36"
          />
          <span className="brand__text">
            <span className="brand__name">Darma Party</span>
            <span className="brand__sub">Padang • Est. 2015</span>
          </span>
        </a>

        <nav
          id="primary-nav"
          className="primary-nav"
          aria-label="Navigasi utama"
          hidden={isMobile && !menuOpen}
        >
          <ul>
            {NAV_ITEMS.map((item) => (
              <li key={item.id}>
                <a
                  href={`#${item.id}`}
                  aria-current={activeSection === item.id ? "true" : undefined}
                  onClick={() => setMenuOpen(false)}
                >
                  {item.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="header-actions">
          <motion.a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa btn--sm"
            whileHover={{ scale: 1.02 }}
            whileTap={{ scale: 0.98 }}
          >
            <WhatsAppIcon />
            <span className="header-wa-label">Chat WA</span>
          </motion.a>

          <button
            type="button"
            className="menu-toggle"
            aria-expanded={menuOpen}
            aria-controls="primary-nav"
            aria-label={menuOpen ? "Tutup menu navigasi" : "Buka menu navigasi"}
            onClick={() => setMenuOpen((prev) => !prev)}
          >
            <svg
              width="20"
              height="20"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              {menuOpen ? (
                <path d="M6 6l12 12M18 6L6 18" />
              ) : (
                <path d="M4 7h16M4 12h16M4 17h16" />
              )}
            </svg>
          </button>
        </div>
      </div>
    </header>
  );
}
