import { motion } from "framer-motion";
import { PACKAGES } from "../data/content";
import SmartImage from "./SmartImage";

export default function PackagesSection({ onPickPackage }) {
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
            <p className="eyebrow">Paket &amp; Estimasi</p>
            <h2 id="packages-heading" className="section-title">
              Paket Paling Diminati
            </h2>
            <p className="section-subtitle">
              Slot harga mulai siap diisi sesuai angka resmi dari owner sebelum
              website diluncurkan.
            </p>
          </div>
          <a href="#galeri" className="text-link-arrow">
            Lihat galeri venue <span aria-hidden="true">→</span>
          </a>
        </motion.div>

        <div className="packages-grid packages-grid--three">
          {PACKAGES.map((pkg, idx) => (
            <motion.article
              key={pkg.id}
              className="package-card"
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.15 }}
              transition={{ duration: 0.45, delay: idx * 0.07 }}
              whileHover={{ y: -4 }}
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
                <motion.button
                  type="button"
                  className="btn btn--plum btn--sm btn--full"
                  whileTap={{ scale: 0.98 }}
                  onClick={() =>
                    onPickPackage({
                      packageOption: pkg.packageOption,
                      moment: pkg.moment,
                    })
                  }
                >
                  Pilih Paket Ini <span aria-hidden="true">→</span>
                </motion.button>
              </div>
            </motion.article>
          ))}
        </div>
      </div>
    </section>
  );
}
