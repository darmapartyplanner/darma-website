import { useState } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { GALLERY_ITEMS, IG_HANDLE, IG_URL, MOMENTS, VENUE_PILLS } from "../data/content";
import LightboxDialog from "./LightboxDialog";
import SmartImage from "./SmartImage";

export default function GallerySection({
  selectedMoment,
  selectedVenue,
  onChangeMoment,
  onChangeVenue,
  onResetFilters,
  onInquireConcept,
}) {
  const [activeItem, setActiveItem] = useState(null);

  const filteredItems = GALLERY_ITEMS.filter((item) => {
    const matchMoment = selectedMoment === "all" || item.moment === selectedMoment;
    const matchVenue = selectedVenue === "all" || item.venue === selectedVenue;
    return matchMoment && matchVenue;
  });

  const isFiltered = selectedMoment !== "all" || selectedVenue !== "all";

  return (
    <section id="galeri" className="gallery-section" aria-labelledby="gallery-heading">
      <div className="container">
        <motion.div
          className="section-header section-header--row"
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.45 }}
        >
          <div>
            <p className="eyebrow">Portofolio • {IG_HANDLE}</p>
            <h2 id="gallery-heading" className="section-title">
              Galeri &amp; Rekam Jejak Venue
            </h2>
            <p className="section-subtitle">
              Portofolio nyata di hotel dan venue terpercaya di Kota Padang.
            </p>
          </div>
          <a
            href={IG_URL}
            target="_blank"
            rel="noopener noreferrer"
            className="text-link-arrow"
          >
            Lihat lainnya di {IG_HANDLE} <span aria-hidden="true">↗</span>
          </a>
        </motion.div>

        {/* Venue track record pills matching Stitch PRD */}
        <ul className="gallery-venue-pills" aria-label="Rekam jejak venue di Kota Padang">
          {VENUE_PILLS.map((venue) => (
            <li key={venue}>{venue}</li>
          ))}
        </ul>

        <search className="gallery-filters" aria-label="Filter portofolio galeri">
          <form
            className="gallery-filters__form"
            action="#galeri"
            method="GET"
            onSubmit={(e) => e.preventDefault()}
          >
            <div className="filter-field">
              <label htmlFor="filter-moment">Kategori acara</label>
              <select
                id="filter-moment"
                name="momen"
                className="select-control"
                value={selectedMoment}
                onChange={(e) => onChangeMoment(e.target.value)}
              >
                <option value="all">Semua kategori</option>
                {MOMENTS.map((m) => (
                  <option key={m.id} value={m.id}>
                    {m.title}
                  </option>
                ))}
              </select>
            </div>

            <div className="filter-field">
              <label htmlFor="filter-venue">Tipe venue</label>
              <select
                id="filter-venue"
                name="ruang"
                className="select-control"
                value={selectedVenue}
                onChange={(e) => onChangeVenue(e.target.value)}
              >
                <option value="all">Semua venue</option>
                <option value="Rumah">Rumah Pribadi</option>
                <option value="Restoran & Kafe">Restoran &amp; Kafe</option>
                <option value="Private Room">Private Room</option>
                <option value="Hotel & Ballroom">Hotel &amp; Ballroom</option>
              </select>
            </div>

            {isFiltered && (
              <button
                type="button"
                className="filter-reset"
                onClick={onResetFilters}
              >
                Tampilkan semua
              </button>
            )}
          </form>
        </search>

        <p className="gallery-status" role="status" aria-live="polite">
          {isFiltered
            ? `Menampilkan ${filteredItems.length} portofolio yang sesuai filter.`
            : `Menampilkan ${filteredItems.length} tema dekorasi pilihan.`}
        </p>

        {filteredItems.length > 0 ? (
          <motion.div layout className="gallery-grid">
            <AnimatePresence mode="popLayout">
              {filteredItems.map((item) => (
                <motion.article
                  key={item.id}
                  layout
                  initial={{ opacity: 0, scale: 0.95 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.95 }}
                  transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
                  whileHover={{ y: -4 }}
                  className="gallery-card"
                >
                  <button
                    type="button"
                    className="gallery-card__zoom"
                    aria-label={`Perbesar detail ${item.title}`}
                    onClick={() => setActiveItem(item)}
                  >
                    <div className="gallery-card__media">
                      <SmartImage
                        src={item.image}
                        alt={item.alt}
                        width="600"
                        height="720"
                        loading="lazy"
                      />
                      <span className="gallery-card__zoom-pill" aria-hidden="true">
                        Lihat detail
                      </span>
                    </div>
                  </button>

                  <div className="gallery-card__body">
                    <div className="gallery-card__top">
                      <h3 className="gallery-card__title">{item.title}</h3>
                      {item.palette && (
                        <span className="palette-swatches" aria-hidden="true">
                          {item.palette.map((hex) => (
                            <span
                              key={hex}
                              className="palette-dot palette-dot--sm"
                              style={{ "--swatch": hex }}
                            />
                          ))}
                        </span>
                      )}
                    </div>
                    <p className="gallery-card__meta">{item.meta}</p>
                    <button
                      type="button"
                      className="gallery-card__action"
                      onClick={() =>
                        onInquireConcept({
                          concept: item.title,
                          moment: item.moment,
                        })
                      }
                    >
                      Mau Tema Ini →
                    </button>
                  </div>
                </motion.article>
              ))}
            </AnimatePresence>
          </motion.div>
        ) : (
          <div className="gallery-empty">
            <p>
              Belum ada contoh yang cocok dengan kombinasi filter tersebut.
              Silakan tampilkan semua galeri atau lihat dokumentasi lainnya di{" "}
              <a
                href={IG_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-underline-link"
              >
                {IG_HANDLE}
              </a>
              .
            </p>
            <button
              type="button"
              className="btn btn--plum btn--sm"
              onClick={onResetFilters}
            >
              Reset Filter
            </button>
          </div>
        )}
      </div>

      <LightboxDialog
        item={activeItem}
        onClose={() => setActiveItem(null)}
        onInquire={onInquireConcept}
      />
    </section>
  );
}
