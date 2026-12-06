import { lazy, Suspense, useEffect, useRef, useState } from "react";
import { MotionConfig } from "framer-motion";
import SplashOverlay from "./components/SplashOverlay";
import NetworkBanner from "./components/NetworkBanner";
import Navbar from "./components/Navbar";
import HeroSection from "./components/HeroSection";
import StatsStrip from "./components/StatsStrip";
import MomentsSection from "./components/MomentsSection";
import PackagesSection from "./components/PackagesSection";
import GallerySection from "./components/GallerySection";
import VenuesBanner from "./components/VenuesBanner";
import AboutSection from "./components/AboutSection";
import TestimonialsSection from "./components/TestimonialsSection";
import StepsSection from "./components/StepsSection";
import FaqSection from "./components/FaqSection";
import ConsultSection from "./components/ConsultSection";
import Footer from "./components/Footer";
import MobileBottomNav from "./components/MobileBottomNav";
import MobileHomeShell from "./components/MobileHomeShell";
import MobileDetailPage from "./components/MobileDetailPage";
import MobileAboutPage from "./components/MobileAboutPage";
import { PACKAGES } from "./data/content";
import {
  changePasswordApi,
  createBookingApi,
  deleteBookingApi,
  deletePackageApi,
  fetchAdminBootstrap,
  fetchBootstrap,
  savePackageApi,
  saveProfileApi,
  setAdminToken,
  updateBookingStatusApi,
} from "./utils/api";

const AdminAddPackagePage = lazy(() => import("./components/AdminAddPackagePage"));
const AdminLoginPage = lazy(() => import("./components/AdminLoginPage"));

const FAV_STORAGE_KEY = "darma_fav_packages_v1";
const CUSTOM_PKG_KEY = "darma_custom_packages_v1";
const HIDDEN_PKG_KEY = "darma_hidden_packages_v1";
const ADMIN_AUTH_KEY = "darma_admin_auth_v1";

function isAdminPath() {
  if (typeof window === "undefined") return false;
  const p = window.location.pathname.replace(/\/+$/, "");
  return p === "/admin" || window.location.hash === "#/admin";
}

function loadAdminAuth() {
  try {
    return (
      window.localStorage.getItem(ADMIN_AUTH_KEY) === "1" ||
      window.sessionStorage.getItem(ADMIN_AUTH_KEY) === "1"
    );
  } catch {
    return false;
  }
}

function loadFavorites() {
  try {
    const raw = window.localStorage.getItem(FAV_STORAGE_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

function loadCustomPackages() {
  try {
    const raw = window.localStorage.getItem(CUSTOM_PKG_KEY);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
}

export default function App() {
  const [selectedMoment, setSelectedMoment] = useState("all");
  const [selectedVenue, setSelectedVenue] = useState("all");
  const [consultPrefill, setConsultPrefill] = useState(null);
  const nameInputRef = useRef(null);

  const [isMobileView, setIsMobileView] = useState(() =>
    typeof window !== "undefined"
      ? window.matchMedia("(max-width: 768px)").matches
      : false
  );
  const [mobilePage, setMobilePage] = useState("home"); // 'home' | 'paket' | 'galeri' | 'tentang' | 'detail'
  const [prevMobilePage, setPrevMobilePage] = useState("home");
  const [detailPkg, setDetailPkg] = useState(null);
  const [favorites, setFavorites] = useState(loadFavorites);
  const [customPackages, setCustomPackages] = useState(loadCustomPackages);
  const [hiddenPackageIds, setHiddenPackageIds] = useState(() => {
    try {
      const raw = window.localStorage.getItem(HIDDEN_PKG_KEY);
      return raw ? JSON.parse(raw) : [];
    } catch {
      return [];
    }
  });
  const [inAdminRoute, setInAdminRoute] = useState(isAdminPath);
  const [adminAuthed, setAdminAuthed] = useState(loadAdminAuth);
  const [serverBookings, setServerBookings] = useState([]);
  const [serverProfile, setServerProfile] = useState(null);

  useEffect(() => {
    const onPopState = () => setInAdminRoute(isAdminPath());
    window.addEventListener("popstate", onPopState);
    window.addEventListener("hashchange", onPopState);
    return () => {
      window.removeEventListener("popstate", onPopState);
      window.removeEventListener("hashchange", onPopState);
    };
  }, []);

  const enterAdminRoute = () => {
    try {
      window.history.pushState({}, "", "/admin");
    } catch {
      window.location.hash = "#/admin";
    }
    setInAdminRoute(true);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const exitAdminRoute = () => {
    try {
      window.history.pushState({}, "", "/");
    } catch {
      window.location.hash = "";
    }
    setInAdminRoute(false);
    setMobilePage("home");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleAdminLoginSuccess = ({ rememberMe, token }) => {
    if (token) setAdminToken(token, rememberMe);
    setAdminAuthed(true);
    try {
      if (rememberMe) {
        window.localStorage.setItem(ADMIN_AUTH_KEY, "1");
      } else {
        window.sessionStorage.setItem(ADMIN_AUTH_KEY, "1");
      }
    } catch {
      // ignore
    }
  };

  const handleAdminLogout = () => {
    setAdminToken("", false);
    setAdminAuthed(false);
    try {
      window.localStorage.removeItem(ADMIN_AUTH_KEY);
      window.sessionStorage.removeItem(ADMIN_AUTH_KEY);
    } catch {
      // ignore
    }
  };

  const handleDeleteCustomPackage = (pkgId) => {
    const isCustom = customPackages.some((p) => p.id === pkgId);
    if (isCustom) {
      setCustomPackages((prev) => {
        const next = prev.filter((p) => p.id !== pkgId);
        try {
          window.localStorage.setItem(CUSTOM_PKG_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    } else {
      setHiddenPackageIds((prev) => {
        if (prev.includes(pkgId)) return prev;
        const next = [...prev, pkgId];
        try {
          window.localStorage.setItem(HIDDEN_PKG_KEY, JSON.stringify(next));
        } catch {
          // ignore
        }
        return next;
      });
    }
    deletePackageApi(pkgId);
  };

  const handleUpdateBookingStatus = (bookingId, nextStatus) => {
    setServerBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              status: nextStatus,
              statusLabel:
                nextStatus === "confirmed"
                  ? "Terkonfirmasi"
                  : nextStatus === "done"
                  ? "Selesai"
                  : "Menunggu DP",
            }
          : b
      )
    );
    updateBookingStatusApi(bookingId, nextStatus);
  };

  const handleSaveProfile = (profile) => {
    setServerProfile(profile);
    saveProfileApi(profile);
  };

  const handleDeleteBooking = (bookingId) => {
    setServerBookings((prev) => prev.filter((b) => b.id !== bookingId));
    deleteBookingApi(bookingId);
  };

  const handleCreateBooking = async (bookingInput) => {
    const optimistic = {
      id: `bk-${Date.now()}`,
      ...bookingInput,
      statusLabel:
        bookingInput.status === "confirmed"
          ? "Terkonfirmasi"
          : bookingInput.status === "done"
          ? "Selesai"
          : "Menunggu DP",
      actionLabel:
        bookingInput.status === "done"
          ? "Lunas"
          : bookingInput.status === "confirmed"
          ? "Chat Klien"
          : "Follow Up WA",
      actionType:
        bookingInput.status === "done"
          ? "muted"
          : bookingInput.status === "confirmed"
          ? "primary"
          : "secondary",
    };
    setServerBookings((prev) => [optimistic, ...prev]);
    const saved = await createBookingApi(optimistic);
    if (saved) {
      setServerBookings((prev) => prev.map((b) => (b.id === optimistic.id ? saved : b)));
    }
  };

  const allPackages = [
    ...customPackages.filter((p) => p.published !== false),
    ...PACKAGES.filter((p) => !hiddenPackageIds.includes(p.id)),
  ];

  useEffect(() => {
    let active = true;
    fetchBootstrap().then((data) => {
      if (!active || !data) return;
      if (Array.isArray(data.packages)) {
        setCustomPackages(data.packages);
        try {
          window.localStorage.setItem(CUSTOM_PKG_KEY, JSON.stringify(data.packages));
        } catch {
          // ignore
        }
      }
      if (Array.isArray(data.hiddenIds)) {
        setHiddenPackageIds(data.hiddenIds);
        try {
          window.localStorage.setItem(HIDDEN_PKG_KEY, JSON.stringify(data.hiddenIds));
        } catch {
          // ignore
        }
      }
    });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    if (!adminAuthed) return undefined;
    let active = true;
    fetchAdminBootstrap().then((data) => {
      if (!active || !data) return;
      if (Array.isArray(data.bookings)) {
        setServerBookings(data.bookings);
      }
      if (data.profile) {
        setServerProfile(data.profile);
        try {
          window.localStorage.setItem("darma_admin_profile_v1", JSON.stringify(data.profile));
        } catch {
          // ignore
        }
      }
    });
    return () => {
      active = false;
    };
  }, [adminAuthed]);

  useEffect(() => {
    const mq = window.matchMedia("(max-width: 768px)");
    const sync = () => setIsMobileView(mq.matches);
    sync();
    mq.addEventListener("change", sync);
    return () => mq.removeEventListener("change", sync);
  }, []);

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

  const handleSaveCustomPackage = (newPkg) => {
    setCustomPackages((prev) => {
      const next = [newPkg, ...prev.filter((p) => p.id !== newPkg.id)];
      try {
        window.localStorage.setItem(CUSTOM_PKG_KEY, JSON.stringify(next));
      } catch {
        // ignore
      }
      return next;
    });
    savePackageApi(newPkg);
  };

  const navigateMobilePage = (page) => {
    setMobilePage(page);
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const openMobileDetail = (pkg) => {
    setPrevMobilePage(mobilePage === "detail" ? "home" : mobilePage);
    setDetailPkg(pkg);
    setMobilePage("detail");
    window.scrollTo({ top: 0, behavior: "instant" });
  };

  const handleSelectMomentCard = (momentId) => {
    const next = selectedMoment === momentId ? "all" : momentId;
    setSelectedMoment(next);
    if (isMobileView) {
      navigateMobilePage("galeri");
      return;
    }
    if (next !== "all") {
      document.getElementById("galeri")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleResetFilters = () => {
    setSelectedMoment("all");
    setSelectedVenue("all");
  };

  const scrollToConsultAndFocus = () => {
    if (isMobileView) {
      setMobilePage("paket");
      window.setTimeout(() => {
        document.getElementById("konsultasi")?.scrollIntoView({ behavior: "smooth" });
        nameInputRef.current?.focus();
      }, 120);
      return;
    }
    document.getElementById("konsultasi")?.scrollIntoView({ behavior: "smooth" });
    window.setTimeout(() => nameInputRef.current?.focus(), 450);
  };

  const handlePickPackage = ({ packageOption, moment }) => {
    setConsultPrefill({
      packageOption,
      moment,
      ts: Date.now(),
    });
    scrollToConsultAndFocus();
  };

  const handleInquireConcept = ({ concept, moment }) => {
    setConsultPrefill({
      packageOption: "Tema Custom sesuai Galeri / Referensi",
      moment,
      notes: `Tertarik dengan tema galeri: "${concept}". Mohon info jadwal & kisaran harga.`,
      ts: Date.now(),
    });
    scrollToConsultAndFocus();
  };

  const renderMobileSubHeader = (title) => (
    <header className="m-ctx-header">
      <span className="m-ctx-header__spacer" aria-hidden="true" />
      <h1 className="m-ctx-header__title">{title}</h1>
      <span className="m-ctx-header__spacer" aria-hidden="true" />
    </header>
  );

  if (inAdminRoute) {
    return (
      <MotionConfig reducedMotion="user">
        <NetworkBanner />
        <Suspense fallback={null}>
          {!adminAuthed ? (
            <AdminLoginPage
              onLoginSuccess={handleAdminLoginSuccess}
              onBackToCatalog={exitAdminRoute}
            />
          ) : (
            <div className="admin-portal-wrap">
              <AdminAddPackagePage
                customPackages={customPackages}
                hiddenPackageIds={hiddenPackageIds}
                serverBookings={serverBookings}
                serverProfile={serverProfile}
                onBack={exitAdminRoute}
                onSavePackage={handleSaveCustomPackage}
                onDeletePackage={handleDeleteCustomPackage}
                onCreateBooking={handleCreateBooking}
                onUpdateBookingStatus={handleUpdateBookingStatus}
                onDeleteBooking={handleDeleteBooking}
                onChangePassword={changePasswordApi}
                onSaveProfile={handleSaveProfile}
                onLogout={handleAdminLogout}
              />
            </div>
          )}
        </Suspense>
      </MotionConfig>
    );
  }

  return (
    <MotionConfig reducedMotion="user">
      <SplashOverlay />

      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <NetworkBanner />
      {!isMobileView && <Navbar />}

      <main id="konten-utama">
        {isMobileView ? (
          <div className="mobile-pages-root">
            {mobilePage === "home" && (
              <MobileHomeShell
                packages={allPackages}
                favorites={favorites}
                onToggleFavorite={toggleFavorite}
                onOpenDetail={openMobileDetail}
                onNavigatePage={navigateMobilePage}
              />
            )}

            {mobilePage === "paket" && (
              <div className="stitch-mobile-page">
                {renderMobileSubHeader("Paket & Booking")}
                <PackagesSection
                  packages={allPackages}
                  onPickPackage={handlePickPackage}
                  onOpenDetail={openMobileDetail}
                />
                <StepsSection />
                <ConsultSection prefill={consultPrefill} nameInputRef={nameInputRef} />
              </div>
            )}

            {mobilePage === "galeri" && (
              <div className="stitch-mobile-page">
                {renderMobileSubHeader("Galeri & Venue")}
                <GallerySection
                  selectedMoment={selectedMoment}
                  selectedVenue={selectedVenue}
                  onChangeMoment={setSelectedMoment}
                  onChangeVenue={setSelectedVenue}
                  onResetFilters={handleResetFilters}
                  onInquireConcept={handleInquireConcept}
                />
                <VenuesBanner />
              </div>
            )}

            {mobilePage === "tentang" && (
              <MobileAboutPage
                onBack={() => navigateMobilePage("home")}
                onOpenAdmin={enterAdminRoute}
              />
            )}

            {mobilePage === "detail" && (
              <MobileDetailPage
                pkg={detailPkg}
                isFavorite={detailPkg ? favorites.includes(detailPkg.id) : false}
                onToggleFavorite={toggleFavorite}
                onBack={() => navigateMobilePage(prevMobilePage)}
              />
            )}
          </div>
        ) : (
          <>
            <HeroSection />
            <StatsStrip />
            <MomentsSection
              selectedMoment={selectedMoment}
              onSelectMoment={handleSelectMomentCard}
            />
            <PackagesSection
              packages={allPackages}
              onPickPackage={handlePickPackage}
            />
            <GallerySection
              selectedMoment={selectedMoment}
              selectedVenue={selectedVenue}
              onChangeMoment={setSelectedMoment}
              onChangeVenue={setSelectedVenue}
              onResetFilters={handleResetFilters}
              onInquireConcept={handleInquireConcept}
            />
            <VenuesBanner />
            <AboutSection />
            <TestimonialsSection />
            <StepsSection />
            <FaqSection />
            <ConsultSection prefill={consultPrefill} nameInputRef={nameInputRef} />
          </>
        )}
      </main>

      {!isMobileView && <Footer />}
      {isMobileView && mobilePage !== "detail" && mobilePage !== "admin" && (
        <MobileBottomNav
          activePage={mobilePage}
          onNavigate={navigateMobilePage}
        />
      )}
    </MotionConfig>
  );
}
