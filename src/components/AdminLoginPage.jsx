import { useState } from "react";
import { IG_HANDLE, WA_DISPLAY, WA_NUMBER } from "../data/content";
import SmartImage from "./SmartImage";
import { loginAdminApi } from "../utils/api";

export default function AdminLoginPage({ onLoginSuccess, onBackToCatalog }) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(true);
  const [feedback, setFeedback] = useState(null); // { type: 'error' | 'info' | 'success', text: string }

  const handleSubmit = async (e) => {
    e.preventDefault();
    const cleanUser = username.trim().toLowerCase();

    const res = await loginAdminApi({ username: cleanUser, password });
    const localOk =
      res.fallback &&
      (cleanUser === "gagadarma" || cleanUser === "gagadarma@darmapartyplanner.com") &&
      password === "darma@2026";

    if (res.ok || localOk) {
      setFeedback({
        type: "success",
        text: "Login berhasil! Mengarahkan ke Dashboard Admin...",
      });
      onLoginSuccess?.({ rememberMe, token: res.token || "" });
    } else {
      setFeedback({
        type: "error",
        text: res.error || "Username atau kata sandi salah. Periksa kembali akses admin Anda.",
      });
    }
  };

  const handleForgot = () => {
    setFeedback({
      type: "info",
      text: `Hubungi Kak Darma (${WA_DISPLAY}) untuk reset akses admin.`,
    });
  };

  return (
    <div className="admin-login-layout">
      {/* Desktop Left Brand Showcase Panel */}
      <aside className="admin-login-aside">
        <div className="admin-login-brand">
          <img
            src="/images/stitch-owner-hero.jpg"
            alt="Logo Darma Party Planner"
            className="admin-login-brand__logo"
            width="48"
            height="48"
          />
          <div>
            <span className="admin-login-brand__name">Darma Party Planner</span>
            <span className="admin-login-brand__sub">Kota Padang • Est. 2015</span>
          </div>
        </div>

        <div className="admin-login-showcase">
          <div className="admin-login-showcase__copy">
            <span className="m-verified-chip">
              <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
                <path d="M12 2 9.2 4.1 5.7 3.8 5 7.2 2 9l1.3 3.3L2 15.6 5 17.4l.7 3.4 3.5-.3L12 22.6l2.8-2.1 3.5.3.7-3.4 3-1.8-1.3-3.3L22 9l-3-1.8-.7-3.4-3.5.3L12 2Zm-1.1 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z" />
              </svg>
              <span>Portal Pengelola Resmi</span>
            </span>
            <h1 className="admin-login-showcase__title">
              Kelola Dekorasi &amp; Jadwal Acara
            </h1>
            <p className="admin-login-showcase__desc">
              Pantau booking masuk, atur ketersediaan tim di Kota Padang, dan
              perbarui katalog paket dekorasi dalam satu dashboard.
            </p>
          </div>

          <figure className="admin-login-figure">
            <div className="admin-login-figure__img">
              <SmartImage
                src="/images/stitch-hero.jpg"
                alt="Dekorasi backdrop lengkung pastel Darma Party Planner"
                width="640"
                height="360"
                loading="eager"
              />
            </div>
            <figcaption className="admin-login-figure__cap">
              <div className="admin-login-figure__owner">
                <img
                  src="/images/stitch-owner-avatar.jpg"
                  alt="Kak Darma — Owner"
                  width="36"
                  height="36"
                />
                <div>
                  <strong>Kak Darma &amp; Tim</strong>
                  <span>Melayani Area Kota Padang</span>
                </div>
              </div>
              <span className="admin-login-figure__wa">WA: 0812-6851-2796</span>
            </figcaption>
          </figure>
        </div>

        <p className="admin-login-footer-note">
          darmapartyplanner.com • {IG_HANDLE}
        </p>
      </aside>

      {/* Right Login Form Panel (Adapts to Stitch Mobile Login on <= 900px) */}
      <main className="admin-login-main">
        {/* Mobile Top Contextual Bar */}
        <header className="admin-login-mob-header">
          <button
            type="button"
            className="m-circle-icon-btn"
            aria-label="Kembali ke katalog"
            onClick={onBackToCatalog}
          >
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
              <path d="m15 18-6-6 6-6" />
            </svg>
          </button>

          <span className="m-verified-chip">
            <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 2 9.2 4.1 5.7 3.8 5 7.2 2 9l1.3 3.3L2 15.6 5 17.4l.7 3.4 3.5-.3L12 22.6l2.8-2.1 3.5.3.7-3.4 3-1.8-1.3-3.3L22 9l-3-1.8-.7-3.4-3.5.3L12 2Zm-1.1 13.4-3.5-3.5 1.4-1.4 2.1 2.1 4.6-4.6 1.4 1.4-6 6Z" />
            </svg>
            <span>Portal Admin</span>
          </span>
        </header>

        <div className="admin-login-box">
          {/* Mobile Brand & Heading */}
          <section className="admin-login-mob-brand" aria-label="Identitas admin">
            <img
              src="/images/stitch-owner-hero.jpg"
              alt="Logo Darma Party Planner"
              width="80"
              height="80"
            />
            <div>
              <span className="admin-login-eyebrow">
                Darma Party Planner • Kota Padang
              </span>
              <h1 className="admin-login-mob-title">Masuk ke Dashboard</h1>
              <p className="admin-login-mob-sub">
                Kelola jadwal dekorasi dan katalog paket acara area Kota Padang.
              </p>
            </div>
          </section>

          {/* Desktop Heading */}
          <div className="admin-login-head">
            <span className="admin-login-eyebrow">Akses Admin</span>
            <h2 className="admin-login-title">Masuk ke Dashboard</h2>
            <p className="admin-login-sub">
              Masukkan username dan kata sandi admin untuk mulai mengelola katalog.
            </p>
          </div>

          {feedback && (
            <div
              role="status"
              aria-live="polite"
              className={`admin-login-feedback is-${feedback.type}`}
            >
              <span>{feedback.text}</span>
            </div>
          )}

          <form className="admin-login-card" onSubmit={handleSubmit}>
            <div className="admin-login-field">
              <label htmlFor="login-email">Email atau Username</label>
              <div className="admin-login-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <path d="M4 4h16c1.1 0 2 .9 2 2v12c0 1.1-.9 2-2 2H4c-1.1 0-2-.9-2-2V6c0-1.1.9-2 2-2z" />
                  <path d="m22 6-10 7L2 6" />
                </svg>
                <input
                  id="login-email"
                  type="text"
                  required
                  autoComplete="username"
                  placeholder="Username admin"
                  value={username}
                  onChange={(e) => setUsername(e.target.value)}
                />
              </div>
            </div>

            <div className="admin-login-field">
              <label htmlFor="login-password">Kata Sandi</label>
              <div className="admin-login-input-wrap">
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                  <rect x="3" y="11" width="18" height="11" rx="2" ry="2" />
                  <path d="M7 11V7a5 5 0 0 1 10 0v4" />
                </svg>
                <input
                  id="login-password"
                  type={showPassword ? "text" : "password"}
                  required
                  autoComplete="current-password"
                  placeholder="Masukkan kata sandi"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
                <button
                  type="button"
                  className="admin-pwd-toggle"
                  aria-label={showPassword ? "Sembunyikan kata sandi" : "Tampilkan kata sandi"}
                  aria-pressed={showPassword}
                  onClick={() => setShowPassword((prev) => !prev)}
                >
                  {showPassword ? "Sembunyikan" : "Lihat"}
                </button>
              </div>
            </div>

            <div className="admin-login-row">
              <label className="admin-remember">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                <span>Ingat perangkat ini</span>
              </label>
              <button
                type="button"
                className="admin-forgot-btn"
                onClick={handleForgot}
              >
                Lupa kata sandi?
              </button>
            </div>

            <button type="submit" className="admin-login-submit">
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="M15 3h4a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-4M10 17l5-5-5-5M15 12H3" />
              </svg>
              <span>Masuk ke Dashboard</span>
            </button>
          </form>

          {/* Desktop Back Link */}
          <div className="admin-login-back">
            <button type="button" onClick={onBackToCatalog}>
              <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" aria-hidden="true">
                <path d="m15 18-6-6 6-6" />
              </svg>
              <span>Kembali ke Katalog Pengunjung</span>
            </button>
          </div>
        </div>

        {/* Mobile Bottom Owner & Catalog Footer */}
        <footer className="admin-login-mob-footer">
          <div className="admin-mob-owner-card">
            <div className="admin-login-figure__owner">
              <img
                src="/images/stitch-owner-avatar.jpg"
                alt="Kak Darma — Owner"
                width="36"
                height="36"
              />
              <div>
                <strong>Kak Darma</strong>
                <span>Owner • Est. 2015</span>
              </div>
            </div>
            <a
              href={`https://wa.me/${WA_NUMBER}`}
              target="_blank"
              rel="noopener noreferrer"
              className="admin-mob-help-link"
            >
              Bantuan WA
            </a>
          </div>

          <button
            type="button"
            className="admin-mob-back-link"
            onClick={onBackToCatalog}
          >
            Kembali ke Katalog Pengunjung
          </button>
        </footer>
      </main>
    </div>
  );
}
