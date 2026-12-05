import { useEffect, useRef, useState } from "react";
import { WA_NUMBER } from "../data/content";
import { WhatsAppIcon } from "./Icons";
import SmartImage from "./SmartImage";

export default function PackageDetailDialog({
  pkg,
  isFavorite,
  onToggleFavorite,
  onClose,
  onBookForm,
}) {
  const dialogRef = useRef(null);
  const [activeIndex, setActiveIndex] = useState(0);

  useEffect(() => {
    setActiveIndex(0);
  }, [pkg?.id]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return undefined;

    if (pkg && !dialog.open) {
      dialog.showModal();
    } else if (!pkg && dialog.open) {
      dialog.close();
    }

    const handleClose = () => {
      dialog.returnValue = "";
      onClose?.();
    };
    dialog.addEventListener("close", handleClose);

    // Fallback for browsers without native <dialog closedby="any">
    let cleanupFallback = null;
    if (!("closedBy" in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return (
          e.clientX < r.left ||
          e.clientX > r.right ||
          e.clientY < r.top ||
          e.clientY > r.bottom
        );
      };
      const onPointerDown = (e) => {
        pressedOutside = e.target === dialog && isOutside(e);
      };
      const onPointerUp = (e) => {
        if (pressedOutside && e.target === dialog && isOutside(e)) {
          dialog.close();
        }
        pressedOutside = false;
      };
      dialog.addEventListener("pointerdown", onPointerDown);
      dialog.addEventListener("pointerup", onPointerUp);
      cleanupFallback = () => {
        dialog.removeEventListener("pointerdown", onPointerDown);
        dialog.removeEventListener("pointerup", onPointerUp);
      };
    }

    return () => {
      dialog.removeEventListener("close", handleClose);
      cleanupFallback?.();
    };
  }, [pkg, onClose]);

  const gallery = pkg?.gallery?.length
    ? pkg.gallery
    : pkg
      ? [{ src: pkg.image, alt: pkg.alt }]
      : [];
  const currentPhoto = gallery[activeIndex] || gallery[0];

  const waHref = pkg
    ? `https://wa.me/${WA_NUMBER}?text=${encodeURIComponent(
        `Halo Admin Darma Party Planner, saya tertarik dengan ${pkg.title}. Mohon info detail harga & ketersediaan tanggal.`
      )}`
    : "#";

  return (
    <dialog
      ref={dialogRef}
      closedby="any"
      className="modal-dialog detail-dialog"
      aria-labelledby="detail-pkg-title"
    >
      {pkg && (
        <div className="detail-dialog__scroll">
          <div className="detail-dialog__topbar">
            <span className="detail-dialog__crumb">Detail Paket</span>
            <div className="detail-dialog__top-actions">
              <button
                type="button"
                className={`fav-icon-btn ${isFavorite ? "is-active" : ""}`}
                aria-pressed={isFavorite}
                aria-label={
                  isFavorite
                    ? `Hapus ${pkg.title} dari favorit`
                    : `Simpan ${pkg.title} ke favorit`
                }
                onClick={() => onToggleFavorite?.(pkg.id)}
              >
                {isFavorite ? "♥" : "♡"}
              </button>
              <form method="dialog">
                <button
                  type="submit"
                  className="modal-close-btn"
                  aria-label="Tutup detail paket"
                  autoFocus
                >
                  ✕
                </button>
              </form>
            </div>
          </div>

          <div className="detail-dialog__grid">
            <div className="detail-gallery">
              <div className="detail-gallery__main">
                <SmartImage
                  src={currentPhoto.src}
                  alt={currentPhoto.alt}
                  width="640"
                  height="480"
                  loading="eager"
                />
                <span className="detail-gallery__counter">
                  {activeIndex + 1} / {gallery.length}
                </span>
              </div>

              {gallery.length > 1 && (
                <div className="detail-gallery__thumbs" role="group" aria-label="Pilihan foto paket">
                  {gallery.map((photo, idx) => (
                    <button
                      key={`${photo.src}-${idx}`}
                      type="button"
                      className={`detail-thumb ${idx === activeIndex ? "is-active" : ""}`}
                      aria-label={`Lihat foto ${idx + 1}`}
                      aria-pressed={idx === activeIndex}
                      onClick={() => setActiveIndex(idx)}
                    >
                      <img src={photo.src} alt="" width="80" height="60" />
                    </button>
                  ))}
                </div>
              )}
            </div>

            <div className="detail-info">
              <span className={`badge-pill badge-pill--${pkg.badgeVariant}`}>
                {pkg.badge}
              </span>
              <h1 id="detail-pkg-title" className="detail-info__title">
                {pkg.title}
              </h1>
              <p className="detail-info__price">{pkg.price}</p>
              <p className="detail-info__desc">{pkg.desc}</p>

              {pkg.palette && (
                <div className="palette-block">
                  <span className="palette-block__label">
                    Palet Warna: {pkg.paletteLabel}
                  </span>
                  <div className="palette-swatches" aria-hidden="true">
                    {pkg.palette.map((hex) => (
                      <span
                        key={hex}
                        className="palette-dot"
                        style={{ "--swatch": hex }}
                      />
                    ))}
                  </div>
                </div>
              )}

              {pkg.includedItems && (
                <div className="included-section">
                  <h2 className="included-section__heading">
                    Sudah Termasuk ({pkg.includedItems.length} Item Lengkap)
                  </h2>
                  <ul className="included-list">
                    {pkg.includedItems.map((inc) => (
                      <li key={inc.title} className="included-item">
                        <span className="included-item__dot" aria-hidden="true">
                          ✓
                        </span>
                        <div>
                          <strong className="included-item__title">
                            {inc.title}
                          </strong>
                          <span className="included-item__desc">{inc.desc}</span>
                        </div>
                      </li>
                    ))}
                  </ul>
                </div>
              )}

              {pkg.bookingNote && (
                <div className="detail-info__note">
                  <strong>Info Pemesanan:</strong> {pkg.bookingNote}
                </div>
              )}

              <div className="detail-dialog__cta">
                <a
                  href={waHref}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn btn--wa"
                >
                  <WhatsAppIcon />
                  Pesan via WA
                </a>
                <button
                  type="button"
                  className="btn btn--plum"
                  onClick={() => {
                    const picked = pkg;
                    dialogRef.current?.close();
                    onBookForm?.({
                      packageOption: picked.packageOption,
                      moment: picked.moment,
                    });
                  }}
                >
                  Isi Form Jadwal →
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </dialog>
  );
}
