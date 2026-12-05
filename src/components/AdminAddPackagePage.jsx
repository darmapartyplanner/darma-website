import { useState } from "react";

const CATEGORY_OPTIONS = [
  { value: "Aqiqah & Baby Shower", label: "Aqiqah & Baby", filterKey: "Aqiqah", badge: "Aqiqah • Kota Padang", variant: "pink" },
  { value: "Ulang Tahun Anak", label: "Ulang Tahun Anak", filterKey: "Ultah Anak", badge: "Kids Party • Kota Padang", variant: "yellow" },
  { value: "Bridal Shower", label: "Bridal Shower", filterKey: "Bridal", badge: "Bridal • Kota Padang", variant: "lavender" },
  { value: "Sweet Seventeen", label: "Sweet Seventeen", filterKey: "Hotel", badge: "Sweet 17th • Kota Padang", variant: "peach" },
  { value: "Table Decor & Dinner", label: "Table Decor", filterKey: "Bridal", badge: "Table Decor • Kafe & Hotel", variant: "peach" },
  { value: "Bedroom Surprise", label: "Bedroom Surprise", filterKey: "Ultah Anak", badge: "Surprise • Kota Padang", variant: "lavender" },
  { value: "Graduation", label: "Graduation", filterKey: "Ultah Anak", badge: "Wisuda • Kota Padang", variant: "yellow" },
  { value: "Kantor & Pembukaan Toko", label: "Kantor & Toko", filterKey: "Hotel", badge: "Corporate • Kota Padang", variant: "pink" },
  { value: "Backdrop & Photobooth", label: "Backdrop & Photobooth", filterKey: "Hotel", badge: "Custom • Kota Padang", variant: "lavender" },
];

const VENUE_OPTIONS = [
  "Rumah Pribadi",
  "Kafe & Resto",
  "Private Room",
  "Hotel & Ballroom",
];

const DEFAULT_INCLUDES = [
  "Backdrop Lengkung Custom (2,4m × 2,2m)",
  "Rangkaian Balon Organik & Bunga Artifisial",
  "Pasang & Bongkar Area Kota Padang",
];

export default function AdminAddPackagePage({
  customPackages = [],
  onBack,
  onSavePackage,
  onDeletePackage,
  onLogout,
}) {
  const [photos, setPhotos] = useState([null, null, null, null]);
  const [nama, setNama] = useState("");
  const [kategori, setKategori] = useState(CATEGORY_OPTIONS[0].value);
  const [harga, setHarga] = useState("");
  const [palet, setPalet] = useState("");
  const [deskripsi, setDeskripsi] = useState("");
  const [includes, setIncludes] = useState(DEFAULT_INCLUDES);
  const [newInclude, setNewInclude] = useState("");
  const [selectedVenues, setSelectedVenues] = useState([
    "Rumah Pribadi",
    "Kafe & Resto",
  ]);
  const [publishToCatalog, setPublishToCatalog] = useState(true);
  const [savedToast, setSavedToast] = useState(false);

  const handlePhotoChange = (slotIdx, file) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      setPhotos((prev) => {
        const next = [...prev];
        next[slotIdx] = typeof reader.result === "string" ? reader.result : null;
        return next;
      });
    };
    reader.readAsDataURL(file);
  };

  const handleAddInclude = () => {
    const val = newInclude.trim();
    if (!val) return;
    setIncludes((prev) => [...prev, val]);
    setNewInclude("");
  };

  const handleRemoveInclude = (idx) => {
    setIncludes((prev) => prev.filter((_, i) => i !== idx));
  };

  const toggleVenue = (venue) => {
    setSelectedVenues((prev) =>
      prev.includes(venue) ? prev.filter((v) => v !== venue) : [...prev, venue]
    );
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!nama.trim() || !harga.trim()) return;

    const catObj =
      CATEGORY_OPTIONS.find((c) => c.value === kategori) || CATEGORY_OPTIONS[0];
    const mainPhoto = photos[0] || "/images/stitch-aqiqah.jpg";
    const galleryPhotos = photos
      .map((src, i) =>
        src ? { src, alt: `${nama.trim()} — Foto ${i + 1}` } : null
      )
      .filter(Boolean);

    const newPkg = {
      id: `pkg-custom-${Date.now()}`,
      filterKey: catObj.filterKey,
      badge: catObj.badge,
      badgeVariant: catObj.variant,
      title: nama.trim(),
      price: `Mulai dari Rp ${harga.trim()}`,
      packageOption: nama.trim(),
      moment: catObj.value,
      image: mainPhoto,
      alt: `${nama.trim()} — Darma Party Planner`,
      gallery: galleryPhotos.length
        ? galleryPhotos
        : [{ src: mainPhoto, alt: nama.trim() }],
      palette: ["#b8d4c8", "#faf5eb", "#c9a86a"],
      paletteLabel: palet.trim() || "Custom Warna • Kota Padang",
      desc:
        deskripsi.trim() ||
        "Paket dekorasi custom dari Darma Party Planner untuk acara spesial Anda di Kota Padang.",
      includedItems: includes.map((title) => ({
        title,
        desc: "Termasuk dalam paket dekorasi.",
      })),
      bookingNote: `Cocok untuk ${
        selectedVenues.length ? selectedVenues.join(", ") : "area Kota Padang"
      }. Konfirmasi ketersediaan tanggal via WhatsApp admin.`,
      published: publishToCatalog,
    };

    onSavePackage?.(newPkg);
    setSavedToast(true);
  };

  return (
    <div className="stitch-mobile-page stitch-admin-page">
      {/* Contextual Header */}
      <header className="m-ctx-header">
        <button
          type="button"
          className="m-circle-icon-btn"
          aria-label="Kembali"
          onClick={onBack}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <h1 className="m-ctx-header__title">Tambah Paket Baru</h1>

        {onLogout ? (
          <button
            type="button"
            className="m-admin-logout-btn"
            onClick={onLogout}
          >
            Keluar
          </button>
        ) : (
          <span className="m-circle-icon-btn m-circle-icon-btn--teal" aria-hidden="true">
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
              <rect x="3" y="8" width="18" height="12" rx="2" />
              <path d="M12 8v12M3 12h18" />
            </svg>
          </span>
        )}
      </header>

      <form id="paket-form" className="m-admin-form" onSubmit={handleSubmit}>
        {/* 1. Foto & Galeri Paket */}
        <section aria-label="Unggah foto paket" className="m-admin-section">
          <div className="m-section-head">
            <h2>Foto &amp; Galeri Paket</h2>
            <span className="m-detail-count">Maks. 4 Foto</span>
          </div>

          <label className="m-upload-main">
            {photos[0] ? (
              <img src={photos[0]} alt="Preview foto utama" className="m-upload-preview" />
            ) : (
              <>
                <span className="m-upload-icon" aria-hidden="true">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <rect x="3" y="3" width="18" height="18" rx="2" />
                    <circle cx="8.5" cy="8.5" r="1.5" />
                    <path d="m21 15-5-5L5 21" />
                  </svg>
                </span>
                <strong>Unggah Foto Utama</strong>
                <span>Ketuk untuk pilih foto backdrop (JPG / PNG)</span>
              </>
            )}
            <input
              type="file"
              accept="image/*"
              className="visually-hidden"
              onChange={(e) => handlePhotoChange(0, e.target.files?.[0])}
            />
          </label>

          <div className="m-upload-grid3">
            {[1, 2, 3].map((slot) => (
              <label key={slot} className="m-upload-slot">
                {photos[slot] ? (
                  <img
                    src={photos[slot]}
                    alt={`Preview foto ${slot + 1}`}
                    className="m-upload-preview"
                  />
                ) : (
                  <>
                    <span className="m-upload-plus" aria-hidden="true">+</span>
                    <span>Foto {slot + 1}</span>
                  </>
                )}
                <input
                  type="file"
                  accept="image/*"
                  className="visually-hidden"
                  onChange={(e) => handlePhotoChange(slot, e.target.files?.[0])}
                />
              </label>
            ))}
          </div>
        </section>

        {/* 2. Informasi Utama Paket */}
        <section aria-label="Informasi utama paket" className="m-admin-card">
          <h2 className="m-admin-card__title">Informasi Paket</h2>

          <div className="m-admin-field">
            <label htmlFor="input-nama">Nama Paket *</label>
            <input
              id="input-nama"
              type="text"
              required
              placeholder="cth: Paket Aqiqah Pastel"
              value={nama}
              onChange={(e) => setNama(e.target.value)}
            />
          </div>

          <div className="m-admin-field">
            <label htmlFor="input-kategori">Kategori Acara *</label>
            <select
              id="input-kategori"
              value={kategori}
              onChange={(e) => setKategori(e.target.value)}
            >
              {CATEGORY_OPTIONS.map((c) => (
                <option key={c.value} value={c.value}>
                  {c.label}
                </option>
              ))}
            </select>
          </div>

          <div className="m-admin-field">
            <label htmlFor="input-harga">Harga Mulai (Rp) *</label>
            <div className="m-rp-input">
              <span>Rp</span>
              <input
                id="input-harga"
                type="text"
                inputMode="numeric"
                required
                placeholder="1.850.000"
                value={harga}
                onChange={(e) => setHarga(e.target.value)}
              />
            </div>
          </div>

          <div className="m-admin-field">
            <label htmlFor="input-palet">Palet Warna Default</label>
            <input
              id="input-palet"
              type="text"
              placeholder="cth: Mint • Ivory • Gold"
              value={palet}
              onChange={(e) => setPalet(e.target.value)}
            />
          </div>

          <div className="m-admin-field">
            <label htmlFor="input-deskripsi">Deskripsi Singkat</label>
            <textarea
              id="input-deskripsi"
              rows="3"
              placeholder="Jelaskan konsep dekorasi, ukuran backdrop, dan keunggulan paket..."
              value={deskripsi}
              onChange={(e) => setDeskripsi(e.target.value)}
            />
          </div>
        </section>

        {/* 3. Detail Item yang Termasuk (Include) */}
        <section aria-label="Item yang termasuk dalam paket" className="m-admin-card">
          <div className="m-section-head">
            <h2 className="m-admin-card__title">Item yang Termasuk</h2>
            <span className="m-detail-count">Include Paket</span>
          </div>

          <div className="m-include-list">
            {includes.map((item, idx) => (
              <div key={`${item}-${idx}`} className="m-include-item">
                <div className="m-include-item__left">
                  <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                    <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.3-3.6-3.6 1.4-1.4 2.2 2.2 4.8-4.8 1.4 1.4-6.2 6.2Z" />
                  </svg>
                  <span>{item}</span>
                </div>
                <button
                  type="button"
                  aria-label={`Hapus ${item}`}
                  className="m-include-remove"
                  onClick={() => handleRemoveInclude(idx)}
                >
                  ✕
                </button>
              </div>
            ))}
          </div>

          <div className="m-include-add">
            <input
              type="text"
              aria-label="Tambah item include"
              placeholder="Tambah item include (cth: Papan Nama)..."
              value={newInclude}
              onChange={(e) => setNewInclude(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  handleAddInclude();
                }
              }}
            />
            <button type="button" onClick={handleAddInclude}>
              Tambah
            </button>
          </div>
        </section>

        {/* 4. Cocok untuk Venue & Status */}
        <section aria-label="Venue dan status publikasi" className="m-admin-card">
          <h2 className="m-admin-card__title">Cocok untuk Venue (Padang)</h2>

          <div className="m-venue-chips">
            {VENUE_OPTIONS.map((venue) => {
              const pressed = selectedVenues.includes(venue);
              return (
                <button
                  key={venue}
                  type="button"
                  aria-pressed={pressed}
                  className={`m-venue-chip ${pressed ? "is-active" : ""}`}
                  onClick={() => toggleVenue(venue)}
                >
                  {venue}
                </button>
              );
            })}
          </div>

          <label className="m-publish-toggle">
            <div>
              <strong>Tampilkan di Katalog</strong>
              <span>Paket langsung terlihat oleh pengunjung website</span>
            </div>
            <input
              type="checkbox"
              checked={publishToCatalog}
              onChange={(e) => setPublishToCatalog(e.target.checked)}
            />
          </label>
        </section>

        {savedToast && (
          <div className="m-save-toast" role="status" aria-live="polite">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2a10 10 0 1 0 10 10A10 10 0 0 0 12 2Zm-1.1 14.3-3.6-3.6 1.4-1.4 2.2 2.2 4.8-4.8 1.4 1.4-6.2 6.2Z" />
            </svg>
            <span>Paket berhasil disimpan ke katalog!</span>
          </div>
        )}

        {customPackages.length > 0 && (
          <section aria-label="Paket tambahan tersimpan" className="m-admin-card">
            <div className="m-section-head">
              <h2 className="m-admin-card__title">Paket Ditambahkan ({customPackages.length})</h2>
            </div>
            <div className="m-include-list">
              {customPackages.map((cp) => (
                <div key={cp.id} className="m-include-item">
                  <div className="m-include-item__left">
                    <span>
                      <strong>{cp.title}</strong> • {cp.price}
                    </span>
                  </div>
                  <button
                    type="button"
                    aria-label={`Hapus ${cp.title}`}
                    className="m-include-remove"
                    onClick={() => onDeletePackage?.(cp.id)}
                  >
                    ✕
                  </button>
                </div>
              ))}
            </div>
          </section>
        )}
      </form>

      {/* Bottom Action Bar */}
      <footer className="m-admin-bottom-bar">
        <button type="button" className="m-admin-cancel-btn" onClick={onBack}>
          Batal
        </button>
        <button type="submit" form="paket-form" className="m-admin-save-btn">
          Simpan Paket
        </button>
      </footer>
    </div>
  );
}
