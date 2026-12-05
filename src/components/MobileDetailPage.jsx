import { useEffect, useState } from "react";
import { WA_NUMBER } from "../data/content";
import { WhatsAppIcon } from "./Icons";
import SmartImage from "./SmartImage";

export default function MobileDetailPage({
  pkg,
  isFavorite,
  onToggleFavorite,
  onBack,
}) {
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [pkg?.id]);

  if (!pkg) return null;

  const gallery = pkg.gallery?.length
    ? pkg.gallery
    : [{ src: pkg.image, alt: pkg.alt }];
  const currentPhoto = gallery[activeIndex] || gallery[0];

  const waHref = `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
    `Halo Admin Darma Party Planner, saya ingin tanya harga dan ketersediaan tanggal untuk ${pkg.title}.`
  )}`;

  const colorTags = (pkg.paletteLabel || "Custom Warna")
    .split("•")
    .map((s) => s.trim())
    .filter(Boolean);

  const tintOrder = ["pink", "peach", "yellow", "lavender", "pink", "teal"];

  return (
    <div className="stitch-mobile-page stitch-detail-page">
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

        <h1 className="m-ctx-header__title">Detail Paket</h1>

        <button
          type="button"
          className={`m-circle-icon-btn ${isFavorite ? "is-fav" : ""}`}
          aria-pressed={isFavorite}
          aria-label={isFavorite ? `Hapus ${pkg.title} dari favorit` : "Simpan paket favorit"}
          onClick={() => onToggleFavorite?.(pkg.id)}
        >
          <svg viewBox="0 0 24 24" fill={isFavorite ? "currentColor" : "none"} stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="M19 14c1.5-1.5 3-3.2 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.8 0-3 .5-4.5 2-1.5-1.5-2.7-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4 3 5.5l7 7Z" />
          </svg>
        </button>
      </header>

      <div className="m-detail-main">
        {/* Interactive Photo Gallery */}
        <section aria-label="Galeri foto dekorasi" className="m-detail-gallery">
          <div className="m-detail-gallery__main">
            <SmartImage
              src={currentPhoto.src}
              alt={currentPhoto.alt}
              width="640"
              height="480"
              loading="eager"
            />
            <span className="m-detail-gallery__counter">
              {activeIndex + 1} / {gallery.length}
            </span>
          </div>

          {gallery.length > 1 && (
            <div className="m-detail-gallery__thumbs" role="list" aria-label="Pilih foto galeri">
              {gallery.map((photo, idx) => (
                <button
                  key={`${photo.src}-${idx}`}
                  type="button"
                  aria-label={`Pilih foto ${idx + 1}`}
                  aria-pressed={idx === activeIndex}
                  className={`m-detail-thumb ${idx === activeIndex ? "is-active" : ""}`}
                  onClick={() => setActiveIndex(idx)}
                >
                  <img src={photo.src} alt="" width="120" height="120" />
                </button>
              ))}
            </div>
          )}
        </section>

        {/* Package Title & Attributes */}
        <section aria-label="Informasi paket" className="m-detail-info">
          <span className="m-verified-chip">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 9.2 4.1 5.7 3.8 5 7.2 2 9l1.3 3.3L2 15.6 5 17.4l.7 3.4 3.5-.3L12 22.6l2.8-2.1 3.5.3.7-3.4 3-1.8-1.3-3.3L22 9l-3-1.8-.7-3.4-3.5.3L12 2Zm-1.1 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z" />
            </svg>
            <span>{pkg.badge}</span>
          </span>

          <h2 className="m-detail-title">{pkg.title}</h2>
          <p className="m-detail-desc">{pkg.desc}</p>

          <div className="m-detail-tags">
            {colorTags.map((tag, idx) => (
              <span
                key={tag}
                className={`m-color-tag m-color-tag--${tintOrder[idx % tintOrder.length]}`}
              >
                {tag}
              </span>
            ))}
          </div>
        </section>

        {/* What's Included Checklist (6 Items) */}
        {pkg.includedItems && (
          <section aria-label="Detail yang termasuk dalam paket" className="m-detail-included">
            <div className="m-section-head">
              <h3>Sudah Termasuk</h3>
              <span className="m-detail-count">{pkg.includedItems.length} Item Lengkap</span>
            </div>

            <div className="m-included-card">
              {pkg.includedItems.map((inc, idx) => (
                <div key={inc.title} className="m-included-row">
                  <span
                    className={`m-included-icon m-included-icon--${tintOrder[idx % tintOrder.length]}`}
                    aria-hidden="true"
                  >
                    ✓
                  </span>
                  <div className="m-included-text">
                    <strong>{inc.title}</strong>
                    <span>{inc.desc}</span>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}

        {/* Info Pemesanan */}
        {pkg.bookingNote && (
          <section aria-label="Ketentuan pemesanan" className="m-detail-note">
            <div className="m-detail-note__head">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="12" cy="12" r="10" />
                <path d="M12 16v-4M12 8h.01" />
              </svg>
              <h3>Info Pemesanan</h3>
            </div>
            <p>{pkg.bookingNote}</p>
          </section>
        )}
      </div>

      {/* Sticky Bottom Booking Bar */}
      <footer className="m-detail-bottom-bar">
        <div className="m-detail-bottom-bar__price">
          <span>Estimasi Paket</span>
          <strong>Tanya Admin WA</strong>
        </div>

        <a
          href={waHref}
          target="_blank"
          rel="noopener noreferrer"
          className="m-detail-bottom-bar__btn"
        >
          <WhatsAppIcon />
          <span>Pesan via WA</span>
        </a>
      </footer>
    </div>
  );
}
