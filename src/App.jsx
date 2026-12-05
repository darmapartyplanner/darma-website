import { useRef, useState } from "react";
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

export default function App() {
  const [selectedMoment, setSelectedMoment] = useState("all");
  const [selectedVenue, setSelectedVenue] = useState("all");
  const [consultPrefill, setConsultPrefill] = useState(null);
  const nameInputRef = useRef(null);

  const handleSelectMomentCard = (momentId) => {
    const next = selectedMoment === momentId ? "all" : momentId;
    setSelectedMoment(next);
    if (next !== "all") {
      document.getElementById("galeri")?.scrollIntoView({ behavior: "smooth" });
    }
  };

  const handleResetFilters = () => {
    setSelectedMoment("all");
    setSelectedVenue("all");
  };

  const scrollToConsultAndFocus = () => {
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

  return (
    <MotionConfig reducedMotion="user">
      <SplashOverlay />

      <a href="#konten-utama" className="skip-link">
        Langsung ke konten utama
      </a>

      <NetworkBanner />
      <Navbar />

      <main id="konten-utama">
        {/* Mobile-App First Layout from Stitch (visible on <= 768px) */}
        <MobileHomeShell
          onPickPackage={handlePickPackage}
          onSelectMoment={handleSelectMomentCard}
        />

        {/* Desktop Editorial Layout (visible on > 768px) */}
        <div className="desktop-only-intro">
          <HeroSection />
          <StatsStrip />
          <MomentsSection
            selectedMoment={selectedMoment}
            onSelectMoment={handleSelectMomentCard}
          />
          <PackagesSection onPickPackage={handlePickPackage} />
        </div>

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
      </main>

      <Footer />
      <MobileBottomNav />
    </MotionConfig>
  );
}
