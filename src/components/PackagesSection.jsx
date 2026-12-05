import { useEffect, useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { PACKAGES } from "../data/content";
import PackageDetailDialog from "./PackageDetailDialog";
import SmartImage from "./SmartImage";

const FAV_STORAGE_KEY = "darma_fav_packages_v1";
const FILTER_CHIPS = ["Semua", "Aqiqah", "Bridal", "Ultah Anak", "Hotel", "Favorit"];

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAV_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function PackagesSection({
  packages = PACKAGES,
  onPickPackage,
  onOpenDetail,
}) {
  const [activeChip, setActiveChip] = useState("Semua");
  const [searchQuery, setSearchQuery] = useState("");
  const [favorites, setFavorites] = useState(loadFavorites);
  const [detailPkg, setDetailPkg] = useState(null);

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

  const q = searchQuery.trim().toLowerCase();
  const filteredPackages = packages.filter((pkg) => {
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

  return (
    <section id="paket" className="packages-section" aria-labelledby="packages-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <p className="eyebrow">Paket &amp; Tema • Buka Setiap Hari</p>
            <h2 id="packages-heading" className="section-title">
              Paket Paling Diminati
            </h2>
            <p className="section-subtitle">
              Ketuk kartu untuk melihat rincian 6 item lengkap, galeri foto, dan
              pilihan warna, atau simpan favorit Anda.
            </p>
          </div>
          <a href="#galeri" className="text-link-arrow">
            Lihat galeri venue <span aria-hidden="true">→</span>
          </a>
        </motion.div>

        {/* Search + Mobile App Filter Chips */}
        <div className="pkg-toolbar">
          <search className="pkg-search" aria-label="Cari paket dekorasi">
            <label htmlFor="pkg-search-input" className="visually-hidden">
              Cari paket atau tema
            </label>
            <input
              id="pkg-search-input"
              type="search"
              className="pkg-search__input"
              placeholder="Cari paket, aqiqah, bridal, atau hotel..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </search>

          <div className="pkg-chips" role="group" aria-label="Filter paket">
            {FILTER_CHIPS.map((chip) => {
              const isSelected = activeChip === chip;
              const favCount = chip === "Favorit" && favorites.length > 0 ? ` (${favorites.length})` : "";
              return (
                <button
                  key={chip}
                  type="button"
                  className={`pkg-chip ${isSelected ? "is-active" : ""}`}
                  aria-pressed={isSelected}
                  onClick={() => setActiveChip(chip)}
                >
                  {chip}
                  {favCount}
                </button>
              );
            })}
          </div>
        </div>

        {filteredPackages.length > 0 ? (
          <motion.div layout className="packages-grid">
            <AnimatePresence mode="popLayout">
              {filteredPackages.map((pkg) => {
                const isFav = favorites.includes(pkg.id);
                return (
                  <motion.article
                    key={pkg.id}
                    layout
                    className="package-card"
                    initial={{ opacity: 0, scale: 0.96 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.95 }}
                    transition={{ duration: 0.28 }}
                    whileHover={{ y: -4 }}
                  >
                    <div className="package-card__media-wrap">
                      <button
                        type="button"
                        className="package-card__media-btn"
                        aria-label={`Lihat detail lengkap ${pkg.title}`}
                        onClick={() => setDetailPkg(pkg)}
                      >
                        <div className="package-card__media">
                          <SmartImage
                            src={pkg.image}
                            alt={pkg.alt}
                            width="640"
                            height="480"
                            loading="lazy"
                          />
                        </div>
                      </button>

                      <button
                        type="button"
                        className={`fav-icon-btn fav-icon-btn--overlay ${isFav ? "is-active" : ""}`}
                        aria-pressed={isFav}
                        aria-label={
                          isFav
                            ? `Hapus ${pkg.title} dari favorit`
                            : `Simpan ${pkg.title} ke favorit`
                        }
                        onClick={() => toggleFavorite(pkg.id)}
                      >
                        {isFav ? "♥" : "♡"}
                      </button>
                    </div>

                    <div className="package-card__body">
                      <span className={`badge-pill badge-pill--${pkg.badgeVariant}`}>
                        {pkg.badge}
                      </span>
                      <h3 className="package-card__title">{pkg.title}</h3>
                      <p className="package-card__price">{pkg.price}</p>

                      {pkg.palette && (
                        <div className="card-palette" aria-label={`Palet warna: ${pkg.paletteLabel}`}>
                          <span className="palette-swatches" aria-hidden="true">
                            {pkg.palette.map((hex) => (
                              <span
                                key={hex}
                                className="palette-dot palette-dot--sm"
                                style={{ "--swatch": hex }}
                              />
                            ))}
                          </span>
                          <span className="card-palette__label">{pkg.paletteLabel}</span>
                        </div>
                      )}

                      <p className="package-card__desc">{pkg.desc}</p>

                      <div className="package-card__actions">
                        <button
                          type="button"
                          className="btn btn--outline btn--sm"
                          onClick={() =>
                            onOpenDetail ? onOpenDetail(pkg) : setDetailPkg(pkg)
                          }
                        >
                          Detail Paket
                        </button>
                        <motion.button
                          type="button"
                          className="btn btn--plum btn--sm"
                          whileTap={{ scale: 0.98 }}
                          onClick={() =>
                            onPickPackage({
                              packageOption: pkg.packageOption,
                              moment: pkg.moment,
                            })
                          }
                        >
                          Pilih Paket →
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                );
              })}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="gallery-empty">
            <p>
              {activeChip === "Favorit"
                ? "Belum ada paket yang disimpan ke Favorit. Ketuk ikon ♥ pada kartu paket untuk menyimpannya."
                : "Paket dengan kata kunci tersebut tidak ditemukan."}
            </p>
            <button
              type="button"
              className="btn btn--plum btn--sm"
              onClick={() => {
                setActiveChip("Semua");
                setSearchQuery("");
              }}
            >
              Tampilkan Semua Paket
            </button>
          </div>
        )}
      </div>

      {!onOpenDetail && (
        <PackageDetailDialog
          pkg={detailPkg}
          isFavorite={detailPkg ? favorites.includes(detailPkg.id) : false}
          onToggleFavorite={toggleFavorite}
          onClose={() => setDetailPkg(null)}
          onBookForm={onPickPackage}
        />
      )}
    </section>
  );
}
