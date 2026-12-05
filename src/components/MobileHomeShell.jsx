import { useEffect, useState } from "react";
import { MOMENTS, PACKAGES, WA_DISPLAY, WA_NUMBER } from "../data/content";
import { MomentIcon, WhatsAppIcon } from "./Icons";
import PackageDetailDialog from "./PackageDetailDialog";
import SmartImage from "./SmartImage";

const FAV_STORAGE_KEY = "darma_fav_packages_v1";

const MOBILE_CATEGORIES = [
  { id: "Aqiqah & Baby Shower", label: "Aqiqah", chip: "Aqiqah", tint: "pink", icon: "moon" },
  { id: "Ulang Tahun Anak", label: "Ultah Anak", chip: "Ultah Anak", tint: "yellow", icon: "balloon" },
  { id: "Bridal Shower", label: "Bridal", chip: "Bridal", tint: "lavender", icon: "heart" },
  { id: "Table Decor & Dinner", label: "Table Decor", chip: "Hotel", tint: "peach", icon: "glass" },
];

const EXTRA_CATEGORIES = [
  "Sweet Seventeen",
  "Bedroom Surprise",
  "Graduation",
  "Kantor & Toko",
  "Photobooth",
];

const MOBILE_CHIPS = ["Semua", "Aqiqah", "Bridal", "Ultah Anak", "Hotel", "Favorit"];

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAV_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function MobileHomeShell({ onPickPackage, onSelectMoment }) {
  const [searchQuery, setSearchQuery] = useState("");
  const [activeChip, setActiveChip] = useState("Semua");
  const [showAllCats, setShowAllCats] = useState(false);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [detailPkg, setDetailPkg] = useState(null);
  const [heroSlide, setHeroSlide] = useState(0);

  const featuredSlides = [
    {
      eyebrow: "Padang • Est. 2015",
      title: "Paket Aqiqah Pastel",
      desc: "Backdrop lengkung, balon organik & pasang-bongkar.",
      pkg: PACKAGES[0],
    },
    {
      eyebrow: "Kafe & Hotel Padang",
      title: "Bridal & Table Decor",
      desc: "Meja intim lengkap bunga segar, lilin & place card.",
      pkg: PACKAGES[1],
    },
    {
      eyebrow: "Ballroom Hotel",
      title: "Blush Ballroom Arch",
      desc: "Dekorasi megah untuk Santika, Ibis, ZHM & Axana.",
      pkg: PACKAGES[3],
    },
  ];

  useEffect(() => {
    try {
      window.localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites));
    } catch {
      // ignore
    }
  }, [favorites]);

  const toggleFavorite = (pkgId) => {
    setFavorites((prev) =>
      prev.includes(pkgId) ? prev.filter((id) => id !== pkgId) : [...prev, pkgId]
    );
  };

  const currentSlide = featuredSlides[heroSlide] || featuredSlides[0];
  const q = searchQuery.trim().toLowerCase();

  const filteredPackages = PACKAGES.filter((pkg) => {
    const matchChip =
      activeChip === "Semua"
        ? true
        : activeChip === "Favorit"
          ? favorites.includes(pkg.id)
          : pkg.filterKey === activeChip;
    const matchQuery =
      !q ||
      pkg.title.toLowerCase().includes(q) ||
      pkg.desc.toLowerCase().includes(q) ||
      pkg.paletteLabel.toLowerCase().includes(q);
    return matchChip && matchQuery;
  });

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    "Halo Admin Darma Party Planner, saya ingin tanya paket & ketersediaan tanggal acara."
  )}`;

  return (
    <div className="stitch-mobile-shell">
      {/* Top Header: Location & Quick WA Bell */}
      <header className="m-header">
        <div className="m-location">
          <span className="m-location__label">Area Layanan</span>
          <div className="m-location__city">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2C8.13 2 5 5.13 5 9c0 5.25 7 13 7 13s7-7.75 7-13c0-3.87-3.13-7-7-7Zm0 9.5A2.5 2.5 0 1 1 12 6.5a2.5 2.5 0 0 1 0 5Z" />
            </svg>
            <span>Kota Padang</span>
          </div>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="m-notif-btn"
          aria-label="Chat WhatsApp Admin Darma Party Planner"
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M18 8A6 6 0 0 0 6 8c0 7-3 9-3 9h18s-3-2-3-9" />
            <path d="M13.73 21a2 2 0 0 1-3.46 0" />
          </svg>
          <span className="m-notif-dot" aria-hidden="true" />
        </a>
      </header>

      <div className="m-main">
        {/* Search & Filter Tune Row */}
        <div className="m-search-row">
          <search className="m-search-box" aria-label="Pencarian dekorasi">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <circle cx="11" cy="11" r="8" />
              <path d="m21 21-4.3-4.3" />
            </svg>
            <input
              type="search"
              aria-label="Cari tema, aqiqah, bridal..."
              placeholder="Cari tema, aqiqah, bridal..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </search>

          <a
            href="#galeri"
            className="m-tune-btn"
            aria-label="Filter tipe venue di galeri"
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="M4 21v-7M4 10V3M12 21v-9M12 8V3M20 21v-5M20 12V3M1 14h6M9 8h6M17 16h6" />
            </svg>
          </a>
        </div>

        {/* Featured Hero Banner Card + Dots */}
        <section className="m-hero-section" aria-label="Paket unggulan">
          <article className="m-hero-card">
            <div className="m-hero-card__copy">
              <span className="m-hero-card__eyebrow">{currentSlide.eyebrow}</span>
              <h1 className="m-hero-card__title">{currentSlide.title}</h1>
              <p className="m-hero-card__desc">{currentSlide.desc}</p>
              <button
                type="button"
                className="btn btn--plum btn--sm"
                onClick={() => setDetailPkg(currentSlide.pkg)}
              >
                Lihat Paket
              </button>
            </div>
            <div className="m-hero-card__media">
              <SmartImage
                src={currentSlide.pkg.image}
                alt={currentSlide.pkg.alt}
                width="300"
                height="300"
                loading="eager"
                fetchPriority="high"
              />
            </div>
          </article>

          <div className="m-hero-dots" role="tablist" aria-label="Pilih sorotan paket">
            {featuredSlides.map((slide, idx) => (
              <button
                key={slide.title}
                type="button"
                role="tab"
                aria-selected={idx === heroSlide}
                aria-label={`Sorotan ${idx + 1}: ${slide.title}`}
                className={`m-dot ${idx === heroSlide ? "is-active" : ""}`}
                onClick={() => setHeroSlide(idx)}
              />
            ))}
          </div>
        </section>

        {/* Kategori Acara (4 Circular Pastel Icons + Lihat Semua 9) */}
        <section className="m-cats-section" aria-label="Kategori acara">
          <div className="m-section-head">
            <h2>Kategori Acara</h2>
            <button
              type="button"
              className="m-link-btn"
              aria-expanded={showAllCats}
              onClick={() => setShowAllCats((prev) => !prev)}
            >
              {showAllCats ? "Tutup" : `Lihat Semua (${MOMENTS.length})`}
            </button>
          </div>

          <div className="m-cat-circles">
            {MOBILE_CATEGORIES.map((cat) => (
              <button
                key={cat.id}
                type="button"
                className="m-cat-item"
                onClick={() => {
                  setActiveChip(cat.chip);
                  document.getElementById("m-paket-list")?.scrollIntoView({ behavior: "smooth" });
                }}
              >
                <span className={`m-cat-circle m-cat-circle--${cat.tint}`}>
                  <MomentIcon name={cat.icon} />
                </span>
                <span className="m-cat-label">{cat.label}</span>
              </button>
            ))}
          </div>

          {showAllCats && (
            <div className="m-extra-cats">
              {EXTRA_CATEGORIES.map((label) => (
                <button
                  key={label}
                  type="button"
                  className="m-extra-pill"
                  onClick={() => onSelectMoment?.(label)}
                >
                  {label}
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Paket & Tema (Filter Chips + 2-Col Compact Grid) */}
        <section id="m-paket-list" className="m-pkgs-section" aria-label="Paket dan tema pilihan">
          <div className="m-section-head">
            <h2>Paket &amp; Tema</h2>
            <span className="m-open-pill">Buka Setiap Hari</span>
          </div>

          <div className="m-chips-scroll" role="group" aria-label="Filter kategori paket">
            {MOBILE_CHIPS.map((chip) => {
              const isSelected = activeChip === chip;
              const favSuffix = chip === "Favorit" && favorites.length > 0 ? ` (${favorites.length})` : "";
              return (
                <button
                  key={chip}
                  type="button"
                  className={`pkg-chip ${isSelected ? "is-active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveChip(chip)}
                >
                  {chip}
                  {favSuffix}
                </button>
              );
            })}
          </div>

          {filteredPackages.length > 0 ? (
            <div className="m-pkg-grid">
              {filteredPackages.map((pkg) => {
                const isFav = favorites.includes(pkg.id);
                return (
                  <article key={pkg.id} className="m-pkg-card">
                    <div className="m-pkg-card__media">
                      <button
                        type="button"
                        className="package-card__media-btn"
                        aria-label={`Lihat detail ${pkg.title}`}
                        onClick={() => setDetailPkg(pkg)}
                      >
                        <SmartImage
                          src={pkg.image}
                          alt={pkg.alt}
                          width="320"
                          height="240"
                          loading="lazy"
                        />
                      </button>
                      <button
                        type="button"
                        className={`fav-icon-btn fav-icon-btn--overlay ${isFav ? "is-active" : ""}`}
                        aria-pressed={isFav}
                        aria-label={isFav ? `Hapus ${pkg.title} dari favorit` : `Simpan ${pkg.title} ke favorit`}
                        onClick={() => toggleFavorite(pkg.id)}
                      >
                        {isFav ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="m-pkg-card__body">
                      <h3 className="m-pkg-card__title">{pkg.title}</h3>
                      <p className="m-pkg-card__sub">{pkg.paletteLabel}</p>
                      <a
                        href={`https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
                          `Halo Darma Party, saya tertarik ${pkg.title}.`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-pkg-card__cta"
                      >
                        <span>Cek Harga WA</span>
                        <span aria-hidden="true">→</span>
                      </a>
                    </div>
                  </article>
                );
              })}
            </div>
          ) : (
            <div className="gallery-empty">
              <p>Paket belum ditemukan untuk filter tersebut.</p>
              <button
                type="button"
                className="btn btn--plum btn--sm"
                onClick={() => {
                  setActiveChip("Semua");
                  setSearchQuery("");
                }}
              >
                Reset Filter
              </button>
            </div>
          )}
        </section>

        {/* Rekam Jejak Venue Padang Card */}
        <section className="m-venue-banner" aria-label="Rekam jejak venue Padang">
          <span className="m-venue-banner__eyebrow">REKAM JEJAK VENUE PADANG</span>
          <h2 className="m-venue-banner__title">Booking 3 Langkah ke WA</h2>
          <p className="m-venue-banner__desc">
            Berpengalaman sejak 2015 di Santika Premiere, Ibis Padang, ZHM Premiere,
            Axana Hotel &amp; Marawa Beach Club.
          </p>
          <a
            href={waHref}
            target="_blank"
            rel="noopener noreferrer"
            className="btn btn--wa btn--sm btn--full"
          >
            <WhatsAppIcon />
            Cek Tanggal via WA ({WA_DISPLAY})
          </a>
        </section>
      </div>

      <PackageDetailDialog
        pkg={detailPkg}
        isFavorite={detailPkg ? favorites.includes(detailPkg.id) : false}
        onToggleFavorite={toggleFavorite}
        onClose={() => setDetailPkg(null)}
        onBookForm={onPickPackage}
      />
    </div>
  );
}
