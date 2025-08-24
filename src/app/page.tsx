// pages/index.tsx or app/page.tsx
"use client";
import { useEffect, useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

// Import components
import LoadingScreen from "./components/loadingScreen";
import Logo from "./components/logo";
import MobileMenu from "./components/mobileMenu";
import Navigation from "./components/navigation";
import Header from "./components/header";
import IntroSection from "./components/sections/introSection";
import WorkSection from "./components/sections/workSection";
import BackgroundSection from "./components/sections/backgroundSection";
import AboutSection from "./components/sections/aboutSection";
import ContactSection from "./components/sections/contactSection";
import Footer from "./components/footer";

const sections = [
  { id: "intro", title: "Intro" },
  { id: "work", title: "Work" },
  { id: "background", title: "Background" },
  { id: "about", title: "About" },
  { id: "contact", title: "Contact" },
];

type AudienceType = "anyone" | "recruiters";

export default function Home() {
  const [loading, setLoading] = useState(true);
  const [activeSection, setActiveSection] = useState("intro");
  const [selectedAudience, setSelectedAudience] =
    useState<AudienceType>("anyone");
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const scrollContainerRef = useRef<HTMLDivElement>(null);
  const [scrollPosition, setScrollPosition] = useState(0);

  useEffect(() => {
    setTimeout(() => {
      setLoading(false);
    }, 2500);
  }, []);

  useEffect(() => {
    const handleScroll = () => {
      const sections = document.querySelectorAll("section");
      const scrollPosition = window.scrollY;

      sections.forEach((section) => {
        const sectionTop = section.offsetTop - 100;
        const sectionBottom = sectionTop + section.offsetHeight;

        if (scrollPosition >= sectionTop && scrollPosition < sectionBottom) {
          setActiveSection(section.id);
        }
      });
    };

    window.addEventListener("scroll", handleScroll);
    return () => {
      window.removeEventListener("scroll", handleScroll);
    };
  }, []);

  const handleHorizontalScroll = () => {
    if (scrollContainerRef.current) {
      setScrollPosition(scrollContainerRef.current.scrollLeft);
    }
  };

  useEffect(() => {
    const container = scrollContainerRef.current;
    if (container) {
      container.addEventListener("scroll", handleHorizontalScroll);
      return () =>
        container.removeEventListener("scroll", handleHorizontalScroll);
    }
  }, []);

  const scrollToSection = (sectionId: string) => {
    const section = document.getElementById(sectionId);
    if (section) {
      const offset = sectionId === "intro" ? 0 : section.offsetTop;
      window.scrollTo({
        top: offset,
        behavior: "smooth",
      });
      setIsMenuOpen(false);
    }
  };

  const handleLogoClick = () => {
    window.location.reload();
  };

  return (
    <div className={` bg-black text-[#fefeff] flex flex-col min-h-screen`}>
      <AnimatePresence mode="wait">
        {loading ? (
          <LoadingScreen />
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="flex-grow"
          >
            {/* Logo */}
            <Logo onLogoClick={handleLogoClick} />

            {/* Mobile Menu */}
            <MobileMenu
              isMenuOpen={isMenuOpen}
              setIsMenuOpen={setIsMenuOpen}
              sections={sections}
              activeSection={activeSection}
              scrollToSection={scrollToSection}
            />

            {/* Header */}
            <Header
              scrollPosition={scrollPosition}
              selectedAudience={selectedAudience}
              setSelectedAudience={setSelectedAudience}
            />

            {/* Desktop Navigation */}
            <Navigation
              sections={sections}
              activeSection={activeSection}
              scrollToSection={scrollToSection}
            />

            {/* Main Content */}
            <main className="flex-grow">
              <IntroSection selectedAudience={selectedAudience} />
              <WorkSection />
              <BackgroundSection />
              <AboutSection />
              <ContactSection />
            </main>

            {/* Footer */}
            <Footer />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
