import { useEffect, useState } from "react";
import { PACKAGES } from "../data/content";

function compressImageFile(file, maxDim = 900, quality = 0.78) {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.onload = () => {
      const img = new Image();
      img.onload = () => {
        const scale = Math.min(1, maxDim / Math.max(img.width || 1, img.height || 1));
        const w = Math.max(1, Math.round(img.width * scale));
        const h = Math.max(1, Math.round(img.height * scale));
        const canvas = document.createElement("canvas");
        canvas.width = w;
        canvas.height = h;
        const ctx = canvas.getContext("2d");
        if (!ctx) {
          resolve(typeof reader.result === "string" ? reader.result : null);
          return;
        }
        ctx.drawImage(img, 0, 0, w, h);
        const out = canvas.toDataURL("image/webp", quality);
        resolve(out && out.startsWith("data:image/") ? out : canvas.toDataURL("image/jpeg", quality));
      };
      img.onerror = () => resolve(typeof reader.result === "string" ? reader.result : null);
      img.src = typeof reader.result === "string" ? reader.result : "";
    };
    reader.onerror = () => resolve(null);
    reader.readAsDataURL(file);
  });
}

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

const BOOKING_SCHEDULE = [
  {
    id: "bk-1",
    client: "Ibu Rina",
    packageName: "Paket Aqiqah Pastel",
    dateTime: "Min, 14 Des • 08:00",
    venue: "Jl. Khatib Sulaiman No. 24",
    team: "3 Orang",
    status: "pending",
    statusLabel: "Menunggu DP",
    actionLabel: "Follow Up WA",
    actionType: "secondary",
  },
  {
    id: "bk-2",
    client: "Nadia & Sahabat",
    packageName: "Bridal & Table Decor",
    dateTime: "Sab, 20 Des • 14:00",
    venue: "ZHM Premiere Padang",
    team: "3 Orang",
    status: "confirmed",
    statusLabel: "Terkonfirmasi",
    actionLabel: "Chat Klien",
    actionType: "primary",
  },
  {
    id: "bk-3",
    client: "Bpk. Hendra",
    packageName: "Pastel Storybook Birthday",
    dateTime: "Min, 21 Des • 09:30",
    venue: "Santika Premiere Padang",
    team: "4 Orang",
    status: "confirmed",
    statusLabel: "Terkonfirmasi",
    actionLabel: "Chat Klien",
    actionType: "primary",
  },
  {
    id: "bk-4",
    client: "Sari & Keluarga",
    packageName: "Graduation & Photobooth",
    dateTime: "Sel, 23 Des • 13:00",
    venue: "Ibis Padang",
    team: "3 Orang",
    status: "pending",
    statusLabel: "Menunggu DP",
    actionLabel: "Follow Up WA",
    actionType: "secondary",
  },
  {
    id: "bk-5",
    client: "Amelia Putri",
    packageName: "Blush Ballroom Arch",
    dateTime: "Sab, 6 Des • 17:00",
    venue: "Axana Hotel Padang",
    team: "4 Orang",
    status: "done",
    statusLabel: "Selesai",
    actionLabel: "Lunas",
    actionType: "muted",
  },
];

export default function AdminAddPackagePage({
  customPackages = [],
  hiddenPackageIds = [],
  serverBookings = [],
  serverProfile = null,
  onBack,
  onSavePackage,
  onDeletePackage,
  onCreateBooking,
  onUpdateBookingStatus,
  onDeleteBooking,
  onChangePassword,
  onSaveProfile,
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
  const [editingId, setEditingId] = useState(null);
  const [deskTab, setDeskTab] = useState("dashboard");
  const [bookingFilter, setBookingFilter] = useState("all");
  const [bookingSearch, setBookingSearch] = useState("");
  const [showNewBookingForm, setShowNewBookingForm] = useState(false);
  const [newBooking, setNewBooking] = useState({
    client: "",
    packageName: "",
    dateTime: "",
    venue: "",
    team: "3 Orang",
    status: "pending",
  });
  const [pkgFilter, setPkgFilter] = useState("all");
  const [pkgSearch, setPkgSearch] = useState("");
  const [adminProfile, setAdminProfile] = useState(() => {
    try {
      const raw = window.localStorage.getItem("darma_admin_profile_v1");
      if (raw) return JSON.parse(raw);
    } catch {
      // ignore
    }
    return {
      name: "Kak Darma",
      role: "Owner & Lead Decorator",
      email: "gagadarma@darmapartyplanner.com",
      wa: "0812-6851-2796",
      brand: "Darma Party Planner",
      city: "Kota Padang, Sumatera Barat",
      ig: "@darmapartyplanner",
      web: "darmapartyplanner.com",
      avatar: "/images/stitch-owner-avatar.jpg",
    };
  });
  const [profileToast, setProfileToast] = useState(false);
  const [profileMsg, setProfileMsg] = useState("Profil admin berhasil disimpan!");
  const [pwdForm, setPwdForm] = useState({ currentPassword: "", newPassword: "" });

  useEffect(() => {
    if (serverProfile) {
      setAdminProfile((prev) => ({ ...prev, ...serverProfile }));
    }
  }, [serverProfile]);

  const handleProfileSave = async (e) => {
    e.preventDefault();
    try {
      window.localStorage.setItem("darma_admin_profile_v1", JSON.stringify(adminProfile));
    } catch {
      // ignore
    }
    onSaveProfile?.(adminProfile);
    if (pwdForm.newPassword.trim()) {
      if (onChangePassword) {
        const res = await onChangePassword(pwdForm);
        if (!res.ok) {
          setProfileMsg(res.error || "Gagal mengganti kata sandi.");
          setProfileToast(true);
          return;
        }
        setPwdForm({ currentPassword: "", newPassword: "" });
        setProfileMsg("Profil & kata sandi admin berhasil diperbarui!");
        setProfileToast(true);
        return;
      }
    }
    setProfileMsg("Profil admin berhasil disimpan!");
    setProfileToast(true);
  };

  const bookingList = serverBookings.length > 0 ? serverBookings : BOOKING_SCHEDULE;
  const totalBookings = bookingList.length;
  const confirmedBookings = bookingList.filter((b) => b.status === "confirmed").length;
  const pendingBookings = bookingList.filter((b) => b.status === "pending").length;
  const doneBookings = bookingList.filter((b) => b.status === "done").length;
  const cycleBookingStatus = (row) => {
    if (!onUpdateBookingStatus) return;
    const next =
      row.status === "pending"
        ? "confirmed"
        : row.status === "confirmed"
        ? "done"
        : "pending";
    onUpdateBookingStatus(row.id, next);
  };

  const handleNewBookingSubmit = (e) => {
    e.preventDefault();
    if (!newBooking.client.trim() || !newBooking.packageName.trim()) return;
    onCreateBooking?.({
      client: newBooking.client.trim(),
      packageName: newBooking.packageName.trim(),
      dateTime: newBooking.dateTime.trim() || "Tanggal fleksibel",
      venue: newBooking.venue.trim() || "Kota Padang",
      team: newBooking.team.trim() || "3 Orang",
      status: newBooking.status,
    });
    setNewBooking({
      client: "",
      packageName: "",
      dateTime: "",
      venue: "",
      team: "3 Orang",
      status: "pending",
    });
    setShowNewBookingForm(false);
  };

  const handleProfileAvatarChange = (file) => {
    if (!file) return;
    compressImageFile(file, 320, 0.8).then((dataUrl) => {
      if (dataUrl) {
        setAdminProfile((prev) => ({ ...prev, avatar: dataUrl }));
      }
    });
  };

  const renderMobileAdminBottomNav = () => (
    <nav aria-label="Navigasi admin" className="m-admin-float-nav">
      <button
        type="button"
        aria-label="Ringkasan"
        className={`m-admin-float-nav__btn ${deskTab === "dashboard" ? "is-active" : ""}`}
        onClick={() => setDeskTab("dashboard")}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
          <path d="M3 13h8V3H3v10Zm0 8h8v-6H3v6Zm10 0h8V11h-8v10Zm0-18v6h8V3h-8Z" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Jadwal Booking"
        className={`m-admin-float-nav__btn ${deskTab === "booking" ? "is-active" : ""}`}
        onClick={() => setDeskTab("booking")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <rect x="3" y="4" width="18" height="18" rx="2" />
          <path d="M16 2v4M8 2v4M3 10h18" />
        </svg>
      </button>
      <button
        type="button"
        aria-label="Kelola Paket"
        className={`m-admin-float-nav__btn ${deskTab === "manage" ? "is-active" : ""}`}
        onClick={() => setDeskTab("manage")}
      >
        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
          <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
          <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
        </svg>
      </button>
    </nav>
  );

  const allAdminPackages = [
    ...customPackages.map((p) => ({ ...p, isCustom: true })),
    ...PACKAGES.filter((p) => !hiddenPackageIds.includes(p.id)).map((p) => ({
      ...p,
      isCustom: false,
    })),
  ];

  const handlePhotoChange = (slotIdx, file) => {
    if (!file) return;
    compressImageFile(file, 900, 0.78).then((dataUrl) => {
      if (!dataUrl) return;
      setPhotos((prev) => {
        const next = [...prev];
        next[slotIdx] = dataUrl;
        return next;
      });
    });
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
      id: editingId || `pkg-custom-${Date.now()}`,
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
    setEditingId(null);
    setSavedToast(true);
  };

  return (
    <>
    <div className="stitch-mobile-page stitch-admin-page">
      {deskTab === "dashboard" ? (
        <div className="m-bk-page">
          <header className="m-dash-header">
            <button
              type="button"
              className="m-dash-owner m-dash-owner--btn"
              aria-label="Buka Profil Admin"
              onClick={() => setDeskTab("profile")}
            >
              <img
                src={adminProfile.avatar}
                alt="Kak Darma — Admin Owner"
                width="40"
                height="40"
              />
              <div>
                <span>Panel Admin • Kota Padang</span>
                <h1>Halo, {adminProfile.name || "Kak Darma"}</h1>
              </div>
            </button>

            <button
              type="button"
              className="m-dash-add-btn"
              onClick={() => setDeskTab("add")}
            >
              <span>+ Paket Baru</span>
            </button>
          </header>

          <main className="m-dash-main">
            <section aria-label="Ringkasan bulan ini">
              <div className="m-dash-sec-head" style={{ marginBlockEnd: "0.75rem" }}>
                <h2>Ringkasan Desember</h2>
                <span>Update Hari Ini</span>
              </div>

              <div className="m-dash-kpi-grid">
                <article className="m-dash-kpi is-pink">
                  <div className="m-dash-kpi__top">
                    <span>Booking Masuk</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <rect x="3" y="4" width="18" height="18" rx="2" />
                      <path d="M16 2v4M8 2v4M3 10h18" />
                    </svg>
                  </div>
                  <strong>{totalBookings}</strong>
                  <span className="m-dash-kpi__sub is-teal">Data aktif D1</span>
                </article>

                <article className="m-dash-kpi is-yellow">
                  <div className="m-dash-kpi__top">
                    <span>Jadwal Terkunci</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                  </div>
                  <strong>{confirmedBookings}</strong>
                  <span className="m-dash-kpi__sub">{pendingBookings} menunggu DP</span>
                </article>

                <article className="m-dash-kpi is-lavender">
                  <div className="m-dash-kpi__top">
                    <span>Paket Aktif</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                      <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
                    </svg>
                  </div>
                  <strong>{allAdminPackages.length}</strong>
                  <span className="m-dash-kpi__sub">Kategori Padang</span>
                </article>

                <article className="m-dash-kpi is-peach">
                  <div className="m-dash-kpi__top">
                    <span>Chat WA</span>
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <path d="M21 15a2 2 0 0 1-2 2H7l-4 4V5a2 2 0 0 1 2-2h14a2 2 0 0 1 2 2z" />
                    </svg>
                  </div>
                  <strong>24</strong>
                  <span className="m-dash-kpi__sub is-teal">3 perlu dibalas</span>
                </article>
              </div>
            </section>

            <section aria-label="Jadwal dan booking terbaru" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="m-dash-sec-head">
                <h2>Jadwal Terbaru</h2>
                <button type="button" onClick={() => setDeskTab("booking")}>
                  Lihat Semua
                </button>
              </div>

              <div className="m-bk-chips" role="tablist" aria-label="Filter status booking">
                {[
                  { id: "all", label: "Semua" },
                  { id: "pending", label: "Menunggu DP" },
                  { id: "confirmed", label: "Terkonfirmasi" },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={bookingFilter === chip.id}
                    className={`m-bk-chip ${bookingFilter === chip.id ? "is-active" : ""}`}
                    onClick={() => setBookingFilter(chip.id)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <div className="m-bk-cards">
                {bookingList.slice(0, 3)
                  .filter((row) => bookingFilter === "all" || row.status === bookingFilter)
                  .map((row) => (
                    <article key={row.id} className="m-bk-card">
                      <div className="m-bk-card__top">
                        <div className="m-bk-card__info">
                          <span>{row.dateTime} WIB</span>
                          <strong>{row.client} — {row.packageName}</strong>
                        </div>
                        <button
                      type="button"
                      className={`m-bk-status is-${row.status}`}
                      title="Ketuk untuk ubah status"
                      onClick={() => cycleBookingStatus(row)}
                      style={{ cursor: "pointer" }}
                    >
                      {row.statusLabel}
                    </button>
                      </div>
                      <div className="m-bk-card__foot">
                        <span className="m-bk-venue">{row.venue}</span>
                        {row.status === "pending" ? (
                          <a
                            href={`https://wa.me/6281268512796?text=${encodeURIComponent(
                              `Halo ${row.client}, follow up DP untuk ${row.packageName}.`
                            )}`}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="m-bk-follow"
                          >
                            Follow Up WA
                          </a>
                        ) : (
                          <span className="m-bk-team">Tim: {row.team.replace(" Orang", " Org")}</span>
                        )}
                      </div>
                    </article>
                  ))}
              </div>
            </section>

            <section aria-label="Kelola paket dan harga" style={{ display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="m-dash-sec-head">
                <h2>Kelola Paket &amp; Harga</h2>
                <button type="button" onClick={() => setDeskTab("manage")}>
                  Semua Paket
                </button>
              </div>

              <div className="m-dash-pkg-list">
                {allAdminPackages.slice(0, 3).map((item) => (
                  <div key={item.id} className="m-dash-pkg-row">
                    <div className="m-dash-pkg-row__left">
                      <img src={item.image} alt={item.title} width="48" height="48" />
                      <div>
                        <strong>{item.title}</strong>
                        <span>{item.price}</span>
                      </div>
                    </div>
                    <button
                      type="button"
                      className="m-pkg-edit-btn"
                      onClick={() => {
                        setNama(item.title);
                        setPalet(item.paletteLabel || "");
                        setDeskripsi(item.desc || "");
                        setDeskTab("add");
                      }}
                    >
                      Edit
                    </button>
                  </div>
                ))}
              </div>
            </section>
          </main>

          {renderMobileAdminBottomNav()}
        </div>
      ) : deskTab === "booking" ? (
        <div className="m-bk-page">
          <header className="m-bk-header">
            <div className="m-bk-header__left">
              <div>
                <h1 className="m-bk-title">Jadwal Booking</h1>
                <span className="m-bk-sub">Desember 2026 • Kota Padang</span>
              </div>
            </div>

            <div className="m-admin-head-actions">
              <button
                type="button"
                className="m-bk-wa-btn"
                onClick={() => setShowNewBookingForm((v) => !v)}
              >
                <span>{showNewBookingForm ? "Tutup" : "+ Jadwal"}</span>
              </button>
              <a
                href="https://wa.me/6281268512796"
                target="_blank"
                rel="noopener noreferrer"
                className="m-bk-wa-btn"
              >
                <span>WA</span>
              </a>
            </div>
          </header>

          <main className="m-bk-main">
            {showNewBookingForm && (
              <form className="m-admin-card" onSubmit={handleNewBookingSubmit}>
                <h2 className="m-admin-card__title">Catat Jadwal Booking Baru</h2>
                <div className="m-admin-field">
                  <label htmlFor="mob-bk-client">Nama Klien *</label>
                  <input
                    id="mob-bk-client"
                    type="text"
                    required
                    placeholder="cth: Ibu Rina"
                    value={newBooking.client}
                    onChange={(e) => setNewBooking((p) => ({ ...p, client: e.target.value }))}
                  />
                </div>
                <div className="m-admin-field">
                  <label htmlFor="mob-bk-pkg">Paket / Acara *</label>
                  <input
                    id="mob-bk-pkg"
                    type="text"
                    required
                    placeholder="cth: Paket Aqiqah Pastel"
                    value={newBooking.packageName}
                    onChange={(e) => setNewBooking((p) => ({ ...p, packageName: e.target.value }))}
                  />
                </div>
                <div className="m-admin-field">
                  <label htmlFor="mob-bk-dt">Tanggal &amp; Jam</label>
                  <input
                    id="mob-bk-dt"
                    type="text"
                    placeholder="cth: Min, 14 Des • 08:00"
                    value={newBooking.dateTime}
                    onChange={(e) => setNewBooking((p) => ({ ...p, dateTime: e.target.value }))}
                  />
                </div>
                <div className="m-admin-field">
                  <label htmlFor="mob-bk-venue">Venue Kota Padang</label>
                  <input
                    id="mob-bk-venue"
                    type="text"
                    placeholder="cth: Santika Premiere Padang"
                    value={newBooking.venue}
                    onChange={(e) => setNewBooking((p) => ({ ...p, venue: e.target.value }))}
                  />
                </div>
                <div className="m-admin-field">
                  <label htmlFor="mob-bk-status">Status</label>
                  <select
                    id="mob-bk-status"
                    value={newBooking.status}
                    onChange={(e) => setNewBooking((p) => ({ ...p, status: e.target.value }))}
                  >
                    <option value="pending">Menunggu DP</option>
                    <option value="confirmed">Terkonfirmasi</option>
                    <option value="done">Selesai</option>
                  </select>
                </div>
                <button type="submit" className="m-prof-save-btn">
                  Simpan Jadwal
                </button>
              </form>
            )}
            <div className="m-bk-kpi-grid">
              <div className="m-bk-kpi is-pink">
                <span>Total</span>
                <strong>{totalBookings}</strong>
              </div>
              <div className="m-bk-kpi is-yellow">
                <span>Terkunci</span>
                <strong>{confirmedBookings}</strong>
              </div>
              <div className="m-bk-kpi is-peach">
                <span>Tunggu DP</span>
                <strong>{pendingBookings}</strong>
              </div>
            </div>

            <form
              role="search"
              className="m-bk-search"
              onSubmit={(e) => e.preventDefault()}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="mob-bk-search"
                type="search"
                aria-label="Cari jadwal klien atau venue"
                placeholder="Cari klien atau venue Padang..."
                value={bookingSearch}
                onChange={(e) => setBookingSearch(e.target.value)}
              />
            </form>

            <div className="m-bk-chips" role="tablist" aria-label="Filter status booking">
              {[
                { id: "all", label: "Semua" },
                { id: "pending", label: "Menunggu DP" },
                { id: "confirmed", label: "Terkonfirmasi" },
                { id: "done", label: "Selesai" },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={bookingFilter === chip.id}
                  className={`m-bk-chip ${bookingFilter === chip.id ? "is-active" : ""}`}
                  onClick={() => setBookingFilter(chip.id)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="m-bk-cards">
              {bookingList.filter((row) => {
                const matchStatus = bookingFilter === "all" || row.status === bookingFilter;
                const q = bookingSearch.trim().toLowerCase();
                const matchQuery =
                  !q ||
                  `${row.client} ${row.packageName} ${row.venue}`.toLowerCase().includes(q);
                return matchStatus && matchQuery;
              }).map((row) => (
                <article key={row.id} className="m-bk-card">
                  <div className="m-bk-card__top">
                    <div className="m-bk-card__info">
                      <strong>
                        {row.client} — {row.packageName}
                      </strong>
                      <span>{row.dateTime} WIB</span>
                    </div>
                    <button
                      type="button"
                      className={`m-bk-status is-${row.status}`}
                      title="Ketuk untuk ubah status"
                      onClick={() => cycleBookingStatus(row)}
                      style={{ cursor: "pointer" }}
                    >
                      {row.statusLabel}
                    </button>
                  </div>
                  <div className="m-bk-card__foot">
                    <span className="m-bk-venue">{row.venue}</span>
                    {row.status === "pending" ? (
                      <a
                        href={`https://wa.me/6281268512796?text=${encodeURIComponent(
                          `Halo ${row.client}, follow up DP untuk ${row.packageName} (${row.dateTime} di ${row.venue}).`
                        )}`}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="m-bk-follow"
                      >
                        Follow Up WA
                      </a>
                    ) : (
                      <span className="m-bk-team">
                        {row.status === "done" ? "Lunas" : `Tim: ${row.team.replace(" Orang", " Org")}`}
                      </span>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </main>

          {renderMobileAdminBottomNav()}
        </div>
      ) : deskTab === "manage" ? (
        <div className="m-bk-page">
          <header className="m-bk-header">
            <div className="m-bk-header__left">
              <div>
                <h1 className="m-bk-title">Kelola Paket</h1>
                <span className="m-bk-sub">Katalog Kota Padang</span>
              </div>
            </div>

            <button
              type="button"
              className="m-bk-wa-btn"
              onClick={() => setDeskTab("add")}
            >
              <span>+ Tambah</span>
            </button>
          </header>

          <main className="m-bk-main">
            <form
              role="search"
              className="m-bk-search"
              onSubmit={(e) => e.preventDefault()}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <circle cx="11" cy="11" r="8" />
                <path d="m21 21-4.3-4.3" />
              </svg>
              <input
                id="mob-pkg-search"
                type="search"
                aria-label="Cari paket dekorasi"
                placeholder="Cari nama paket..."
                value={pkgSearch}
                onChange={(e) => setPkgSearch(e.target.value)}
              />
            </form>

            <div className="m-bk-chips" role="tablist" aria-label="Filter kategori paket">
              {[
                { id: "all", label: "Semua" },
                { id: "Aqiqah", label: "Aqiqah" },
                { id: "Bridal", label: "Bridal" },
                { id: "Ultah Anak", label: "Ultah Anak" },
                { id: "Hotel", label: "Ballroom" },
              ].map((chip) => (
                <button
                  key={chip.id}
                  type="button"
                  aria-pressed={pkgFilter === chip.id}
                  className={`m-bk-chip ${pkgFilter === chip.id ? "is-active" : ""}`}
                  onClick={() => setPkgFilter(chip.id)}
                >
                  {chip.label}
                </button>
              ))}
            </div>

            <div className="m-bk-cards">
              {allAdminPackages
                .filter((item) => {
                  const matchCat = pkgFilter === "all" || item.filterKey === pkgFilter;
                  const q = pkgSearch.trim().toLowerCase();
                  const matchQuery =
                    !q ||
                    `${item.title} ${item.moment} ${item.badge}`.toLowerCase().includes(q);
                  return matchCat && matchQuery;
                })
                .map((item) => (
                  <article key={item.id} className="m-adm-pkg-card">
                    <div className="m-adm-pkg-card__left">
                      <img
                        src={item.image}
                        alt={item.title}
                        width="64"
                        height="64"
                        className="m-adm-pkg-card__img"
                      />
                      <div className="m-adm-pkg-card__meta">
                        <strong>{item.title}</strong>
                        <span className="is-price">{item.price}</span>
                        <span className="is-status">
                          {item.isCustom
                            ? "Custom Admin"
                            : item.filterKey === "Hotel"
                            ? "Favorit Hotel"
                            : "Aktif di Katalog"}
                        </span>
                      </div>
                    </div>
                    <div className="m-adm-pkg-card__actions">
                      <button
                        type="button"
                        aria-label={`Edit ${item.title}`}
                        className="m-adm-pkg-icon-btn is-edit"
                        onClick={() => {
                          setEditingId(item.isCustom ? item.id : null);
                          setNama(item.title);
                          setPalet(item.paletteLabel || "");
                          setDeskripsi(item.desc || "");
                          setDeskTab("add");
                        }}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M12 20h9" />
                          <path d="M16.5 3.5a2.12 2.12 0 0 1 3 3L7 19l-4 1 1-4Z" />
                        </svg>
                      </button>
                      <button
                        type="button"
                        aria-label={`Hapus ${item.title}`}
                        className="m-adm-pkg-icon-btn is-delete"
                        onClick={() => onDeletePackage?.(item.id)}
                      >
                        <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                          <path d="M3 6h18" />
                          <path d="M19 6v14a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2V6" />
                          <path d="M8 6V4a2 2 0 0 1 2-2h4a2 2 0 0 1 2 2v2" />
                        </svg>
                      </button>
                    </div>
                  </article>
                ))}
            </div>
          </main>

          {renderMobileAdminBottomNav()}
        </div>
      ) : deskTab === "profile" ? (
        <div className="m-bk-page">
          <header className="m-bk-header">
            <div className="m-bk-header__left">
              <button
                type="button"
                className="m-circle-icon-btn"
                aria-label="Kembali ke dashboard admin"
                onClick={() => setDeskTab("dashboard")}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="m15 18-6-6 6-6" />
                </svg>
              </button>
              <div>
                <h1 className="m-bk-title">Profil Admin</h1>
                <span className="m-bk-sub">Darma Party • Kota Padang</span>
              </div>
            </div>

            {onLogout && (
              <button
                type="button"
                className="m-prof-logout-btn"
                onClick={onLogout}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Keluar</span>
              </button>
            )}
          </header>

          <main className="m-bk-main">
            <section className="m-prof-owner-card" aria-label="Foto dan identitas owner">
              <img
                src={adminProfile.avatar}
                alt="Kak Darma — Owner"
                width="64"
                height="64"
                className="m-prof-avatar"
              />
              <div className="m-prof-owner-meta">
                <h2>{adminProfile.name || "Kak Darma"}</h2>
                <span className="is-role">Owner &amp; Lead Decorator</span>
                <label className="m-prof-upload-link">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z" />
                    <circle cx="12" cy="13" r="3" />
                  </svg>
                  <span>Ubah Foto</span>
                  <input
                    type="file"
                    accept="image/*"
                    className="visually-hidden"
                    onChange={(e) => handleProfileAvatarChange(e.target.files?.[0])}
                  />
                </label>
              </div>
            </section>

            {profileToast && (
              <div className="m-save-toast" role="status">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="12" cy="12" r="10" />
                  <path d="m9 12 2 2 4-4" />
                </svg>
                <span>{profileMsg}</span>
              </div>
            )}

            <form className="m-prof-form" onSubmit={handleProfileSave}>
              <section className="m-admin-card" aria-label="Informasi akun admin">
                <h2 className="m-admin-card__title">Informasi Akun &amp; Usaha</h2>

                <div className="m-admin-field">
                  <label htmlFor="mob-prof-nama">Nama Lengkap</label>
                  <input
                    id="mob-prof-nama"
                    type="text"
                    value={adminProfile.name}
                    onChange={(e) =>
                      setAdminProfile((prev) => ({ ...prev, name: e.target.value }))
                    }
                  />
                </div>

                <div className="m-admin-field">
                  <label htmlFor="mob-prof-email">Email Login Admin</label>
                  <input
                    id="mob-prof-email"
                    type="email"
                    value={adminProfile.email}
                    onChange={(e) =>
                      setAdminProfile((prev) => ({ ...prev, email: e.target.value }))
                    }
                  />
                </div>

                <div className="m-admin-field">
                  <label htmlFor="mob-prof-wa">WhatsApp Bisnis</label>
                  <input
                    id="mob-prof-wa"
                    type="text"
                    value={adminProfile.wa}
                    onChange={(e) =>
                      setAdminProfile((prev) => ({ ...prev, wa: e.target.value }))
                    }
                  />
                </div>

                <div className="m-admin-field">
                  <label htmlFor="mob-prof-city">Area Layanan</label>
                  <input
                    id="mob-prof-city"
                    type="text"
                    value={adminProfile.city}
                    onChange={(e) =>
                      setAdminProfile((prev) => ({ ...prev, city: e.target.value }))
                    }
                  />
                </div>
              </section>

              <button type="submit" className="m-prof-save-btn">
                <span>Simpan Perubahan</span>
              </button>

              <button
                type="button"
                className="m-prof-catalog-btn"
                onClick={onBack}
              >
                Lihat Katalog Website
              </button>
            </form>
          </main>
        </div>
      ) : (
        <>
      {/* Contextual Header */}
      <header className="m-ctx-header">
        <button
          type="button"
          className="m-circle-icon-btn"
          aria-label="Kembali ke dashboard"
          onClick={() => setDeskTab("dashboard")}
        >
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
            <path d="m15 18-6-6 6-6" />
          </svg>
        </button>

        <h1 className="m-ctx-header__title">Tambah Paket Baru</h1>

        <span className="m-circle-icon-btn m-circle-icon-btn--teal" aria-hidden="true">
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
            <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
          </svg>
        </span>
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
        </>
      )}
    </div>

    {/* Desktop Admin Workspace (> 900px, matches Stitch Desktop Tambah Paket) */}
    <div className="admin-desk-shell">
      <aside className="admin-desk-sidebar">
        <div className="admin-desk-sidebar__top">
          <div className="admin-desk-brand">
            <img
              src="/images/stitch-owner-hero.jpg"
              alt="Logo Darma Party Planner"
              width="44"
              height="44"
            />
            <div>
              <strong>Darma Party</strong>
              <span>Admin • Kota Padang</span>
            </div>
          </div>

          <nav className="admin-desk-nav" aria-label="Menu utama admin">
            <button
              type="button"
              className={`admin-desk-nav__item ${deskTab === "add" ? "is-active" : ""}`}
              onClick={() => setDeskTab("add")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="18" height="18" rx="3" />
                <path d="M12 8v8M8 12h8" />
              </svg>
              <span>Tambah Paket</span>
            </button>

            <button
              type="button"
              className={`admin-desk-nav__item ${deskTab === "dashboard" ? "is-active" : ""}`}
              onClick={() => setDeskTab("dashboard")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="3" width="7" height="9" rx="1" />
                <rect x="14" y="3" width="7" height="5" rx="1" />
                <rect x="14" y="12" width="7" height="9" rx="1" />
                <rect x="3" y="16" width="7" height="5" rx="1" />
              </svg>
              <span>Ringkasan</span>
            </button>

            <button
              type="button"
              className={`admin-desk-nav__item ${deskTab === "booking" ? "is-active" : ""}`}
              onClick={() => setDeskTab("booking")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <rect x="3" y="4" width="18" height="18" rx="2" />
                <line x1="16" y1="2" x2="16" y2="6" />
                <line x1="8" y1="2" x2="8" y2="6" />
                <line x1="3" y1="10" x2="21" y2="10" />
              </svg>
              <span>Jadwal Booking</span>
            </button>

            <button
              type="button"
              className={`admin-desk-nav__item ${deskTab === "manage" ? "is-active" : ""}`}
              onClick={() => setDeskTab("manage")}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M21 8a2 2 0 0 0-1-1.73l-7-4a2 2 0 0 0-2 0l-7 4A2 2 0 0 0 3 8v8a2 2 0 0 0 1 1.73l7 4a2 2 0 0 0 2 0l7-4A2 2 0 0 0 21 16Z" />
                <path d="m3.3 7 8.7 5 8.7-5M12 22V12" />
              </svg>
              <span>Kelola Paket ({allAdminPackages.length})</span>
            </button>

            <button
              type="button"
              className="admin-desk-nav__item"
              onClick={onBack}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M3 9l2-5h14l2 5" />
                <path d="M3 9v10a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V9" />
                <path d="M9 21V12h6v9" />
              </svg>
              <span>Lihat Katalog</span>
            </button>

            {onLogout && (
              <button
                type="button"
                className="admin-desk-nav__item is-danger"
                onClick={onLogout}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
                  <polyline points="16 17 21 12 16 7" />
                  <line x1="21" y1="12" x2="9" y2="12" />
                </svg>
                <span>Keluar Admin</span>
              </button>
            )}
          </nav>
        </div>

        <button
          type="button"
          className={`admin-desk-owner ${deskTab === "profile" ? "is-active" : ""}`}
          onClick={() => setDeskTab("profile")}
        >
          <img
            src={adminProfile.avatar}
            alt="Kak Darma — Owner"
            width="40"
            height="40"
          />
          <div>
            <strong>{adminProfile.name || "Kak Darma"}</strong>
            <span>Profil Admin</span>
          </div>
        </button>
      </aside>

      <div className="admin-desk-workspace">
        <header className="admin-desk-header">
          <div className="admin-desk-header__left">
            <button
              type="button"
              className="m-circle-icon-btn"
              aria-label="Kembali ke katalog"
              onClick={onBack}
            >
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
            </button>
            <div>
              <h1>
                {deskTab === "dashboard"
                  ? "Ringkasan Admin"
                  : deskTab === "add"
                  ? "Tambah Paket Baru"
                  : deskTab === "booking"
                  ? "Jadwal Booking"
                  : deskTab === "profile"
                  ? "Profil & Pengaturan Admin"
                  : "Kelola Paket Dekorasi"}
              </h1>
              <p>
                {deskTab === "dashboard"
                  ? "Pantau booking masuk, jadwal pemasangan, dan katalog paket area Kota Padang"
                  : deskTab === "add"
                  ? "Lengkapi foto, harga, dan rincian dekorasi untuk katalog Kota Padang"
                  : deskTab === "booking"
                  ? "Kelola agenda pemasangan dekorasi, status DP, dan pembagian tim area Kota Padang"
                  : deskTab === "profile"
                  ? "Kelola data akun owner, kontak WhatsApp resmi, dan keamanan login dashboard"
                  : "Atur harga mulai, foto utama, dan status tampil paket di katalog Kota Padang"}
              </p>
            </div>
          </div>

          {deskTab === "dashboard" && (
            <div className="admin-desk-header__actions">
              <button
                type="button"
                className="admin-desk-btn-primary"
                onClick={() => setDeskTab("add")}
              >
                <span>+ Paket Baru</span>
              </button>
            </div>
          )}

          {deskTab === "add" && (
            <div className="admin-desk-header__actions">
              <button type="button" className="admin-desk-btn-ghost" onClick={onBack}>
                Batal
              </button>
              <button type="submit" form="paket-form-desktop" className="admin-desk-btn-primary">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M19 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h11l5 5v11a2 2 0 0 1-2 2z" />
                  <polyline points="17 21 17 13 7 13 7 21" />
                  <polyline points="7 3 7 8 15 8" />
                </svg>
                <span>Simpan Paket</span>
              </button>
            </div>
          )}

          {deskTab === "booking" && (
            <div className="admin-desk-header__actions">
              <form
                role="search"
                className="admin-desk-search"
                onSubmit={(e) => e.preventDefault()}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  id="booking-search"
                  type="search"
                  aria-label="Cari klien atau venue"
                  placeholder="Cari nama klien atau hotel..."
                  value={bookingSearch}
                  onChange={(e) => setBookingSearch(e.target.value)}
                />
              </form>
              <button
                type="button"
                className="admin-desk-btn-primary"
                onClick={() => setShowNewBookingForm((v) => !v)}
              >
                <span>{showNewBookingForm ? "Tutup Form" : "+ Tambah Jadwal"}</span>
              </button>
              <a
                href="https://wa.me/6281268512796"
                target="_blank"
                rel="noopener noreferrer"
                className="admin-desk-btn-ghost"
              >
                <span>Catat via WA</span>
              </a>
            </div>
          )}

          {deskTab === "manage" && (
            <div className="admin-desk-header__actions">
              <form
                role="search"
                className="admin-desk-search"
                onSubmit={(e) => e.preventDefault()}
              >
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <circle cx="11" cy="11" r="8" />
                  <path d="m21 21-4.3-4.3" />
                </svg>
                <input
                  id="pkg-search"
                  type="search"
                  aria-label="Cari paket dekorasi"
                  placeholder="Cari nama paket..."
                  value={pkgSearch}
                  onChange={(e) => setPkgSearch(e.target.value)}
                />
              </form>
              <button
                type="button"
                className="admin-desk-btn-primary"
                onClick={() => setDeskTab("add")}
              >
                <span>+ Tambah Paket Baru</span>
              </button>
            </div>
          )}

          {deskTab === "profile" && (
            <div className="admin-desk-header__actions">
              {onLogout && (
                <button
                  type="button"
                  className="admin-desk-btn-ghost"
                  onClick={onLogout}
                >
                  Keluar
                </button>
              )}
              <button
                type="submit"
                form="profile-form-desk"
                className="admin-desk-btn-primary"
              >
                <span>Simpan Perubahan</span>
              </button>
            </div>
          )}
        </header>

        <main className="admin-desk-main">
          {deskTab === "profile" ? (
            <div className="admin-desk-booking-wrap">
              {profileToast && (
                <div className="admin-desk-toast" role="status">
                  <div className="admin-desk-toast__msg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>{profileMsg}</span>
                  </div>
                </div>
              )}

              <form id="profile-form-desk" className="admin-desk-grid" onSubmit={handleProfileSave}>
                {/* Left 5 Cols */}
                <div className="admin-desk-col-right">
                  <section className="admin-desk-prof-card" aria-label="Identitas owner">
                    <img
                      src={adminProfile.avatar}
                      alt="Kak Darma — Owner Darma Party Planner"
                      width="96"
                      height="96"
                      className="admin-desk-prof-avatar"
                    />
                    <div className="admin-desk-prof-meta">
                      <h2>{adminProfile.name || "Kak Darma"}</h2>
                      <span className="is-role">
                        {adminProfile.role || "Owner & Lead Decorator"} • Est. 2015
                      </span>
                      <span className="is-city">
                        {adminProfile.city || "Kota Padang, Sumatera Barat"}
                      </span>
                    </div>
                    <label className="admin-desk-btn-ghost" style={{ cursor: "pointer" }}>
                      <span>Ganti Foto Profil</span>
                      <input
                        type="file"
                        accept="image/*"
                        className="sr-only"
                        onChange={(e) => handleProfileAvatarChange(e.target.files?.[0])}
                      />
                    </label>
                  </section>

                  <section className="admin-desk-card" aria-label="Keamanan akun">
                    <div className="admin-desk-card__head">
                      <h2>Keamanan Akun</h2>
                    </div>

                    <div className="admin-desk-field">
                      <label htmlFor="desk-old-pwd">Kata Sandi Saat Ini</label>
                      <input
                        id="desk-old-pwd"
                        type="password"
                        placeholder="••••••••"
                        value={pwdForm.currentPassword}
                        onChange={(e) =>
                          setPwdForm((p) => ({ ...p, currentPassword: e.target.value }))
                        }
                      />
                    </div>

                    <div className="admin-desk-field">
                      <label htmlFor="desk-new-pwd">Kata Sandi Baru</label>
                      <input
                        id="desk-new-pwd"
                        type="password"
                        placeholder="Minimal 6 karakter"
                        value={pwdForm.newPassword}
                        onChange={(e) =>
                          setPwdForm((p) => ({ ...p, newPassword: e.target.value }))
                        }
                      />
                    </div>
                  </section>
                </div>

                {/* Right 7 Cols */}
                <div className="admin-desk-col-left">
                  <section className="admin-desk-card" aria-label="Informasi akun admin">
                    <div className="admin-desk-card__head">
                      <h2>Informasi Akun</h2>
                    </div>

                    <div className="admin-desk-field-row">
                      <div className="admin-desk-field">
                        <label htmlFor="desk-prof-nama">Nama Lengkap</label>
                        <input
                          id="desk-prof-nama"
                          type="text"
                          value={adminProfile.name}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, name: e.target.value }))
                          }
                        />
                      </div>
                      <div className="admin-desk-field">
                        <label htmlFor="desk-prof-role">Peran</label>
                        <input
                          id="desk-prof-role"
                          type="text"
                          value={adminProfile.role || "Owner & Lead Decorator"}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, role: e.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-desk-field-row">
                      <div className="admin-desk-field">
                        <label htmlFor="desk-prof-email">Email Login Admin</label>
                        <input
                          id="desk-prof-email"
                          type="email"
                          value={adminProfile.email}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, email: e.target.value }))
                          }
                        />
                      </div>
                      <div className="admin-desk-field">
                        <label htmlFor="desk-prof-wa">WhatsApp Bisnis</label>
                        <input
                          id="desk-prof-wa"
                          type="text"
                          value={adminProfile.wa}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, wa: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </section>

                  <section className="admin-desk-card" aria-label="Profil usaha Darma Party Planner">
                    <div className="admin-desk-card__head">
                      <h2>Profil Usaha &amp; Area Layanan</h2>
                    </div>

                    <div className="admin-desk-field-row">
                      <div className="admin-desk-field">
                        <label htmlFor="desk-biz-name">Nama Brand</label>
                        <input
                          id="desk-biz-name"
                          type="text"
                          value={adminProfile.brand || "Darma Party Planner"}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, brand: e.target.value }))
                          }
                        />
                      </div>
                      <div className="admin-desk-field">
                        <label htmlFor="desk-biz-city">Area Layanan</label>
                        <input
                          id="desk-biz-city"
                          type="text"
                          value={adminProfile.city}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, city: e.target.value }))
                          }
                        />
                      </div>
                    </div>

                    <div className="admin-desk-field-row">
                      <div className="admin-desk-field">
                        <label htmlFor="desk-biz-ig">Instagram</label>
                        <input
                          id="desk-biz-ig"
                          type="text"
                          value={adminProfile.ig || "@darmapartyplanner"}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, ig: e.target.value }))
                          }
                        />
                      </div>
                      <div className="admin-desk-field">
                        <label htmlFor="desk-biz-web">Website Resmi</label>
                        <input
                          id="desk-biz-web"
                          type="text"
                          value={adminProfile.web || "darmapartyplanner.com"}
                          onChange={(e) =>
                            setAdminProfile((prev) => ({ ...prev, web: e.target.value }))
                          }
                        />
                      </div>
                    </div>
                  </section>
                </div>
              </form>
            </div>
          ) : (
            <>
              {savedToast && (
                <div className="admin-desk-toast" role="status">
                  <div className="admin-desk-toast__msg">
                    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                      <circle cx="12" cy="12" r="10" />
                      <path d="m9 12 2 2 4-4" />
                    </svg>
                    <span>Paket baru berhasil disimpan dan tampil di katalog Darma Party Planner!</span>
                  </div>
                  <button type="button" onClick={onBack}>
                    Lihat Katalog
                  </button>
                </div>
              )}

              {deskTab === "dashboard" ? (
            <div className="admin-desk-booking-wrap">
              <section className="admin-desk-kpi-grid" aria-label="Ringkasan bulan ini">
                <div className="admin-desk-kpi is-pink">
                  <div>
                    <span>Booking Masuk</span>
                    <strong>18 Acara</strong>
                  </div>
                </div>
                <div className="admin-desk-kpi is-yellow">
                  <div>
                    <span>Jadwal Terkunci</span>
                    <strong>12 Jadwal</strong>
                  </div>
                </div>
                <div className="admin-desk-kpi is-lavender">
                  <div>
                    <span>Paket Aktif</span>
                    <strong>{allAdminPackages.length} Paket</strong>
                  </div>
                </div>
                <div className="admin-desk-kpi is-peach">
                  <div>
                    <span>Chat WA</span>
                    <strong>24 Chat</strong>
                  </div>
                </div>
              </section>

              <section className="admin-desk-table-card" aria-label="Jadwal dan booking terbaru">
                <div className="admin-desk-table-card__head">
                  <div className="admin-desk-table-card__title">
                    <h2>Jadwal Terbaru</h2>
                    <span className="admin-desk-month-pill">Kota Padang</span>
                  </div>
                  <button
                    type="button"
                    className="admin-desk-btn-ghost"
                    onClick={() => setDeskTab("booking")}
                  >
                    Lihat Semua Jadwal
                  </button>
                </div>

                <div className="admin-desk-table-scroll">
                  <table className="admin-desk-table">
                    <thead>
                      <tr>
                        <th>Klien &amp; Paket</th>
                        <th>Tanggal &amp; Jam</th>
                        <th>Venue Kota Padang</th>
                        <th>Status</th>
                        <th className="is-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookingList.slice(0, 3).map((row) => (
                        <tr key={row.id}>
                          <td>
                            <div className="admin-desk-client-cell">
                              <strong>{row.client}</strong>
                              <span>{row.packageName}</span>
                            </div>
                          </td>
                          <td className="is-nowrap is-num">{row.dateTime}</td>
                          <td className="is-muted">{row.venue}</td>
                          <td className="is-nowrap">
                            <button
                              type="button"
                              title="Klik untuk ubah status booking"
                              onClick={() => cycleBookingStatus(row)}
                              className={`admin-desk-status-pill is-${row.status}`}
                              style={{ cursor: "pointer", borderStyle: row.status === "confirmed" ? "none" : "solid" }}
                            >
                              {row.statusLabel}
                            </button>
                          </td>
                          <td className="is-right is-nowrap">
                            <a
                              href={`https://wa.me/6281268512796?text=${encodeURIComponent(
                                `Halo ${row.client}, konfirmasi jadwal ${row.packageName}.`
                              )}`}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="admin-desk-action-link is-primary"
                            >
                              {row.actionLabel}
                            </a>
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          ) : deskTab === "booking" ? (
            <div className="admin-desk-booking-wrap">
              {showNewBookingForm && (
                <form className="admin-desk-card" onSubmit={handleNewBookingSubmit}>
                  <div className="admin-desk-card__head">
                    <h2>Catat Jadwal Booking Baru</h2>
                    <span>Tersimpan ke D1</span>
                  </div>
                  <div className="admin-desk-field-row">
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-client">Nama Klien *</label>
                      <input
                        id="desk-bk-client"
                        type="text"
                        required
                        placeholder="cth: Ibu Rina"
                        value={newBooking.client}
                        onChange={(e) => setNewBooking((p) => ({ ...p, client: e.target.value }))}
                      />
                    </div>
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-pkg">Paket / Acara *</label>
                      <input
                        id="desk-bk-pkg"
                        type="text"
                        required
                        placeholder="cth: Paket Aqiqah Pastel"
                        value={newBooking.packageName}
                        onChange={(e) => setNewBooking((p) => ({ ...p, packageName: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="admin-desk-field-row">
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-dt">Tanggal &amp; Jam</label>
                      <input
                        id="desk-bk-dt"
                        type="text"
                        placeholder="cth: Min, 14 Des • 08:00"
                        value={newBooking.dateTime}
                        onChange={(e) => setNewBooking((p) => ({ ...p, dateTime: e.target.value }))}
                      />
                    </div>
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-venue">Venue Kota Padang</label>
                      <input
                        id="desk-bk-venue"
                        type="text"
                        placeholder="cth: Santika Premiere Padang"
                        value={newBooking.venue}
                        onChange={(e) => setNewBooking((p) => ({ ...p, venue: e.target.value }))}
                      />
                    </div>
                  </div>
                  <div className="admin-desk-field-row">
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-team">Tim</label>
                      <input
                        id="desk-bk-team"
                        type="text"
                        placeholder="3 Orang"
                        value={newBooking.team}
                        onChange={(e) => setNewBooking((p) => ({ ...p, team: e.target.value }))}
                      />
                    </div>
                    <div className="admin-desk-field">
                      <label htmlFor="desk-bk-status">Status</label>
                      <select
                        id="desk-bk-status"
                        value={newBooking.status}
                        onChange={(e) => setNewBooking((p) => ({ ...p, status: e.target.value }))}
                      >
                        <option value="pending">Menunggu DP</option>
                        <option value="confirmed">Terkonfirmasi</option>
                        <option value="done">Selesai</option>
                      </select>
                    </div>
                  </div>
                  <div style={{ display: "flex", gap: "0.75rem", justifyContent: "flex-end" }}>
                    <button
                      type="button"
                      className="admin-desk-btn-ghost"
                      onClick={() => setShowNewBookingForm(false)}
                    >
                      Batal
                    </button>
                    <button type="submit" className="admin-desk-btn-primary">
                      Simpan Jadwal
                    </button>
                  </div>
                </form>
              )}
              <section className="admin-desk-kpi-grid" aria-label="Ringkasan jadwal Desember">
                <div className="admin-desk-kpi is-pink">
                  <div>
                    <span>Total Booking</span>
                    <strong>{totalBookings} Acara</strong>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <rect x="3" y="4" width="18" height="18" rx="2" />
                    <path d="M16 2v4M8 2v4M3 10h18" />
                  </svg>
                </div>
                <div className="admin-desk-kpi is-yellow">
                  <div>
                    <span>Terkonfirmasi</span>
                    <strong>{confirmedBookings} Jadwal</strong>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <path d="m9 12 2 2 4-4" />
                  </svg>
                </div>
                <div className="admin-desk-kpi is-peach">
                  <div>
                    <span>Menunggu DP</span>
                    <strong>{pendingBookings} Jadwal</strong>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                </div>
                <div className="admin-desk-kpi is-lavender">
                  <div>
                    <span>Selesai</span>
                    <strong>{doneBookings} Acara</strong>
                  </div>
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                    <path d="M22 11.08V12a10 10 0 1 1-5.93-9.14" />
                    <polyline points="22 4 12 14.01 9 11.01" />
                  </svg>
                </div>
              </section>

              <section className="admin-desk-table-card" aria-label="Daftar lengkap jadwal booking">
                <div className="admin-desk-table-card__head">
                  <div className="admin-desk-table-card__title">
                    <h2>Agenda Pemasangan Dekorasi</h2>
                    <span className="admin-desk-month-pill">Desember 2026</span>
                  </div>

                  <div className="admin-desk-filter-chips" role="tablist" aria-label="Filter status jadwal">
                    {[
                      { id: "all", label: "Semua" },
                      { id: "pending", label: "Menunggu DP" },
                      { id: "confirmed", label: "Terkonfirmasi" },
                      { id: "done", label: "Selesai" },
                    ].map((chip) => (
                      <button
                        key={chip.id}
                        type="button"
                        aria-pressed={bookingFilter === chip.id}
                        className={`admin-desk-chip ${bookingFilter === chip.id ? "is-active" : ""}`}
                        onClick={() => setBookingFilter(chip.id)}
                      >
                        {chip.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="admin-desk-table-scroll">
                  <table className="admin-desk-table">
                    <thead>
                      <tr>
                        <th>Klien &amp; Paket</th>
                        <th>Tanggal &amp; Jam</th>
                        <th>Venue Kota Padang</th>
                        <th>Tim</th>
                        <th>Status</th>
                        <th className="is-right">Aksi</th>
                      </tr>
                    </thead>
                    <tbody>
                      {bookingList.filter((row) => {
                        const matchStatus = bookingFilter === "all" || row.status === bookingFilter;
                        const q = bookingSearch.trim().toLowerCase();
                        const matchQuery =
                          !q ||
                          `${row.client} ${row.packageName} ${row.venue}`.toLowerCase().includes(q);
                        return matchStatus && matchQuery;
                      }).map((row) => (
                        <tr key={row.id}>
                          <td>
                            <div className="admin-desk-client-cell">
                              <strong>{row.client}</strong>
                              <span>{row.packageName}</span>
                            </div>
                          </td>
                          <td className="is-nowrap is-num">{row.dateTime}</td>
                          <td className="is-muted">{row.venue}</td>
                          <td className="is-nowrap is-muted">{row.team}</td>
                          <td className="is-nowrap">
                            <button
                              type="button"
                              title="Klik untuk ubah status booking"
                              onClick={() => cycleBookingStatus(row)}
                              className={`admin-desk-status-pill is-${row.status}`}
                              style={{ cursor: "pointer", borderStyle: row.status === "confirmed" ? "none" : "solid" }}
                            >
                              {row.statusLabel}
                            </button>
                          </td>
                          <td className="is-right is-nowrap">
                            {row.actionType === "muted" ? (
                              <span className="admin-desk-action-muted">{row.actionLabel}</span>
                            ) : (
                              <a
                                href={`https://wa.me/6281268512796?text=${encodeURIComponent(
                                  `Halo ${row.client}, konfirmasi jadwal ${row.packageName} (${row.dateTime} di ${row.venue}).`
                                )}`}
                                target="_blank"
                                rel="noopener noreferrer"
                                className={`admin-desk-action-link is-${row.actionType}`}
                              >
                                {row.actionLabel}
                              </a>
                            )}
                            {serverBookings.length > 0 && (
                              <button
                                type="button"
                                className="m-admin-saved-item__del"
                                style={{ marginInlineStart: "0.6rem" }}
                                onClick={() => onDeleteBooking?.(row.id)}
                              >
                                Hapus
                              </button>
                            )}
                          </td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              </section>
            </div>
          ) : deskTab === "manage" ? (
            <div className="admin-desk-booking-wrap">
              <div className="admin-desk-filter-chips" role="tablist" aria-label="Filter kategori paket">
                {[
                  { id: "all", label: `Semua (${allAdminPackages.length})` },
                  { id: "Aqiqah", label: "Aqiqah & Baby" },
                  { id: "Bridal", label: "Bridal & Table" },
                  { id: "Ultah Anak", label: "Ulang Tahun" },
                  { id: "Hotel", label: "Sweet 17 & Ballroom" },
                ].map((chip) => (
                  <button
                    key={chip.id}
                    type="button"
                    aria-pressed={pkgFilter === chip.id}
                    className={`admin-desk-chip ${pkgFilter === chip.id ? "is-active" : ""}`}
                    onClick={() => setPkgFilter(chip.id)}
                  >
                    {chip.label}
                  </button>
                ))}
              </div>

              <section className="admin-desk-pkg-grid" aria-label="Daftar paket dekorasi">
                {allAdminPackages
                  .filter((item) => {
                    const matchCat = pkgFilter === "all" || item.filterKey === pkgFilter;
                    const q = pkgSearch.trim().toLowerCase();
                    const matchQuery =
                      !q ||
                      `${item.title} ${item.moment} ${item.badge}`.toLowerCase().includes(q);
                    return matchCat && matchQuery;
                  })
                  .map((item) => (
                    <article key={item.id} className="admin-desk-pkg-card">
                      <img
                        src={item.image}
                        alt={item.title}
                        width="112"
                        height="112"
                        className="admin-desk-pkg-card__img"
                      />
                      <div className="admin-desk-pkg-card__body">
                        <div className="admin-desk-pkg-card__top">
                          <span
                            className={`admin-desk-pkg-badge ${
                              item.isCustom
                                ? "is-custom"
                                : item.filterKey === "Hotel"
                                ? "is-peach"
                                : "is-active"
                            }`}
                          >
                            {item.isCustom
                              ? "Custom Admin"
                              : item.filterKey === "Hotel"
                              ? "Favorit Hotel"
                              : "Aktif di Katalog"}
                          </span>
                          <span className="admin-desk-pkg-cat">{item.moment}</span>
                        </div>
                        <h2 className="admin-desk-pkg-title">{item.title}</h2>
                        <span className="admin-desk-pkg-price">{item.price}</span>
                        <div className="admin-desk-pkg-actions">
                          <button
                            type="button"
                            className="admin-desk-pkg-btn"
                            onClick={() => {
                              setNama(item.title);
                              setPalet(item.paletteLabel || "");
                              setDeskripsi(item.desc || "");
                              setDeskTab("add");
                            }}
                          >
                            Edit / Duplikat
                          </button>
                          <button
                            type="button"
                            className="admin-desk-pkg-link"
                            onClick={onBack}
                          >
                            Lihat Detail
                          </button>
                          {item.isCustom && (
                            <button
                              type="button"
                              className="m-admin-saved-item__del"
                              onClick={() => onDeletePackage?.(item.id)}
                            >
                              Hapus
                            </button>
                          )}
                        </div>
                      </div>
                    </article>
                  ))}
              </section>
            </div>
          ) : (
            <form id="paket-form-desktop" className="admin-desk-grid" onSubmit={handleSubmit}>
              {/* Left 7 Cols */}
              <div className="admin-desk-col-left">
                <section className="admin-desk-card" aria-label="Informasi utama paket">
                  <div className="admin-desk-card__head">
                    <h2>Informasi Paket</h2>
                    <span>Wajib diisi (*)</span>
                  </div>

                  <div className="admin-desk-field">
                    <label htmlFor="desk-input-nama">Nama Paket *</label>
                    <input
                      id="desk-input-nama"
                      type="text"
                      required
                      value={nama}
                      onChange={(e) => setNama(e.target.value)}
                      placeholder="cth: Paket Aqiqah Pastel"
                    />
                  </div>

                  <div className="admin-desk-field-row">
                    <div className="admin-desk-field">
                      <label htmlFor="desk-input-kategori">Kategori Acara *</label>
                      <select
                        id="desk-input-kategori"
                        value={kategori}
                        onChange={(e) => setKategori(e.target.value)}
                      >
                        {CATEGORY_OPTIONS.map((opt) => (
                          <option key={opt.value} value={opt.value}>
                            {opt.label}
                          </option>
                        ))}
                      </select>
                    </div>

                    <div className="admin-desk-field">
                      <label htmlFor="desk-input-harga">Harga Mulai (Rp) *</label>
                      <div className="admin-desk-price-wrap">
                        <span>Rp</span>
                        <input
                          id="desk-input-harga"
                          type="text"
                          inputMode="numeric"
                          required
                          value={harga}
                          onChange={(e) => setHarga(e.target.value)}
                          placeholder="1.850.000"
                        />
                      </div>
                    </div>
                  </div>

                  <div className="admin-desk-field">
                    <label htmlFor="desk-input-palet">Palet Warna Default</label>
                    <input
                      id="desk-input-palet"
                      type="text"
                      value={palet}
                      onChange={(e) => setPalet(e.target.value)}
                      placeholder="cth: Mint • Ivory • Gold"
                    />
                  </div>

                  <div className="admin-desk-field">
                    <label htmlFor="desk-input-deskripsi">Deskripsi Singkat</label>
                    <textarea
                      id="desk-input-deskripsi"
                      rows={3}
                      value={deskripsi}
                      onChange={(e) => setDeskripsi(e.target.value)}
                      placeholder="Jelaskan konsep dekorasi, ukuran backdrop, dan keunggulan paket..."
                    />
                  </div>
                </section>

                <section className="admin-desk-card" aria-label="Item yang termasuk dalam paket">
                  <div className="admin-desk-card__head">
                    <h2>Item yang Termasuk</h2>
                    <span>Include Paket</span>
                  </div>

                  <div className="admin-desk-include-list">
                    {includes.map((item, idx) => (
                      <div key={`${item}-${idx}`} className="admin-desk-include-row">
                        <div className="admin-desk-include-row__text">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <circle cx="12" cy="12" r="10" />
                            <path d="m9 12 2 2 4-4" />
                          </svg>
                          <span>{item}</span>
                        </div>
                        <button
                          type="button"
                          aria-label="Hapus item"
                          onClick={() => handleRemoveInclude(idx)}
                        >
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                            <path d="M18 6 6 18M6 6l12 12" />
                          </svg>
                        </button>
                      </div>
                    ))}
                  </div>

                  <div className="admin-desk-include-add">
                    <input
                      type="text"
                      value={newInclude}
                      onChange={(e) => setNewInclude(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === "Enter") {
                          e.preventDefault();
                          handleAddInclude();
                        }
                      }}
                      placeholder="Tambah item include (cth: Papan Nama Akrilik)..."
                    />
                    <button type="button" onClick={handleAddInclude}>
                      <span>+ Tambah</span>
                    </button>
                  </div>
                </section>
              </div>

              {/* Right 5 Cols */}
              <div className="admin-desk-col-right">
                <section className="admin-desk-card" aria-label="Unggah foto paket">
                  <div className="admin-desk-card__head">
                    <h2>Foto &amp; Galeri</h2>
                    <span>Maks. 4 Foto</span>
                  </div>

                  <label className="admin-desk-upload-main">
                    {photos[0] ? (
                      <img src={photos[0]} alt="Preview foto utama" className="admin-desk-upload-preview" />
                    ) : (
                      <>
                        <span className="admin-desk-upload-icon">
                          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" aria-hidden="true">
                            <rect x="3" y="3" width="18" height="18" rx="3" />
                            <circle cx="8.5" cy="8.5" r="1.5" />
                            <path d="m21 15-5-5L5 21" />
                          </svg>
                        </span>
                        <strong>Unggah Foto Utama</strong>
                        <span>Klik atau seret foto backdrop (JPG / PNG)</span>
                      </>
                    )}
                    <input
                      type="file"
                      accept="image/*"
                      className="sr-only"
                      onChange={(e) => handlePhotoChange(0, e.target.files?.[0])}
                    />
                  </label>

                  <div className="admin-desk-upload-grid">
                    {[1, 2, 3].map((slot) => (
                      <label key={slot} className="admin-desk-upload-slot">
                        {photos[slot] ? (
                          <img src={photos[slot]} alt={`Preview foto ${slot + 1}`} className="admin-desk-upload-preview" />
                        ) : (
                          <>
                            <span className="admin-desk-plus">+</span>
                            <span>Foto {slot + 1}</span>
                          </>
                        )}
                        <input
                          type="file"
                          accept="image/*"
                          className="sr-only"
                          onChange={(e) => handlePhotoChange(slot, e.target.files?.[0])}
                        />
                      </label>
                    ))}
                  </div>
                </section>

                <section className="admin-desk-card" aria-label="Venue dan status publikasi">
                  <div className="admin-desk-card__head">
                    <h2>Venue &amp; Publikasi</h2>
                  </div>

                  <div className="admin-desk-venue-block">
                    <span className="admin-desk-label">Cocok untuk Venue (Kota Padang)</span>
                    <div className="admin-desk-venue-chips">
                      {VENUE_OPTIONS.map((venue) => {
                        const active = selectedVenues.includes(venue);
                        return (
                          <button
                            key={venue}
                            type="button"
                            aria-pressed={active}
                            className={`admin-desk-chip ${active ? "is-active" : ""}`}
                            onClick={() => toggleVenue(venue)}
                          >
                            {venue}
                          </button>
                        );
                      })}
                    </div>
                  </div>

                  <label className="admin-desk-publish-row">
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

                <section className="admin-desk-preview-card" aria-label="Pratinjau kartu katalog">
                  <div className="admin-desk-preview-card__top">
                    <span>Pratinjau Kartu Katalog</span>
                    <span className="admin-desk-preview-badge">
                      {CATEGORY_OPTIONS.find((c) => c.value === kategori)?.label || kategori}
                    </span>
                  </div>
                  <div className="admin-desk-preview-card__inner">
                    <img
                      src={photos[0] || "/images/stitch-aqiqah.jpg"}
                      alt="Pratinjau foto paket"
                      width="64"
                      height="64"
                    />
                    <div className="admin-desk-preview-card__meta">
                      <strong>{nama.trim() || "Paket Aqiqah Pastel"}</strong>
                      <span className="is-price">
                        {harga.trim() ? `Mulai Rp ${harga.trim()}` : "Mulai Rp 1.850.000"}
                      </span>
                      <span className="is-loc">Area Kota Padang</span>
                    </div>
                  </div>
                </section>
              </div>
            </form>
          )}
            </>
          )}
        </main>
      </div>
    </div>
    </>
  );
}
