import { useEffect, useState } from "react";
import { WA_NUMBER } from "../data/content";

export default function MobileBottomNav() {
  const [activeNav, setActiveNav] = useState("home");

  useEffect(() => {
    const sections = [
      { id: "m-paket-list", key: "paket" },
      { id: "galeri", key: "galeri" },
      { id: "tentang", key: "tentang" },
    ];

    const onScroll = () => {
      if (window.scrollY < 180) {
        setActiveNav("home");
        return;
      }
      const triggerY = window.scrollY + window.innerHeight * 0.42;
      let current = "home";
      for (const sec of sections) {
        const el = document.getElementById(sec.id);
        if (el && el.offsetTop <= triggerY) {
          current = sec.key;
        }
      }
      setActiveNav(current);
    };

    window.addEventListener("scroll", onScroll, { passive: true });
    onScroll();
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin tanya paket & ketersediaan tanggal."
  )}`;

  const scrollToTop = (e) => {
    e.preventDefault();
    setActiveNav("home");
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <nav className="mobile-bottom-nav" aria-label="Navigasi utama mobile">
      <a
        href="#top"
        aria-label="Beranda"
        aria-current={activeNav === "home" ? "page" : undefined}
        className={`mobile-bottom-nav__btn ${activeNav === "home" ? "is-active" : ""}`}
        onClick={scrollToTop}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M10 20v-6h4v6h5v-8h3L12 3 2 12h3v8z" />
        </svg>
      </a>

      <a
        href="#m-paket-list"
        aria-label="Paket Dekorasi"
        aria-current={activeNav === "paket" ? "page" : undefined}
        className={`mobile-bottom-nav__btn ${activeNav === "paket" ? "is-active" : ""}`}
        onClick={() => setActiveNav("paket")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="8" width="18" height="12" rx="2" />
          <path d="M12 8v12M3 12h18M7.5 8a2.5 2.5 0 1 1 4.5-1.5A2.5 2.5 0 1 1 16.5 8" />
        </svg>
      </a>

      <a
        href="#galeri"
        aria-label="Galeri Portofolio"
        aria-current={activeNav === "galeri" ? "page" : undefined}
        className={`mobile-bottom-nav__btn ${activeNav === "galeri" ? "is-active" : ""}`}
        onClick={() => setActiveNav("galeri")}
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
        aria-current={activeNav === "tentang" ? "page" : undefined}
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
