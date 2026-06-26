import { useEffect, useRef, useState } from "react";
import { BrowserRouter, Routes, Route, useLocation } from "react-router-dom";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { AnimatePresence, motion } from "framer-motion";

import LoadingScreen from "./components/LoadingScreen";
import Navbar from "./components/Navbar";
import Footer from "./components/Footer";
import FloatingWhatsApp from "./components/FloatingWhatsApp";
import ScrollProgress from "./components/ScrollProgress";
import CustomCursor from "./components/CustomCursor";
import MobileWhatsAppBar from "./components/MobileWhatsAppBar";

import HomePage from "./pages/HomePage";
import AboutPage from "./pages/AboutPage";
import ServicesPage from "./pages/ServicesPage";
import ServiceDetailPage from "./pages/ServiceDetailPage";
import ContactPage from "./pages/ContactPage";
import NotFoundPage from "./pages/not-found";

gsap.registerPlugin(ScrollTrigger);

function PageWrapper({ children }: { children: React.ReactNode }) {
  const location = useLocation();
  const isFirst = useRef(true);

  useEffect(() => {
    if (isFirst.current) {
      isFirst.current = false;
      return;
    }
    window.scrollTo({ top: 0, behavior: "instant" });
    setTimeout(() => ScrollTrigger.refresh(), 100);
  }, [location.pathname]);

  return <>{children}</>;
}

function AppContent() {
  const [loading, setLoading] = useState(true);
  const location = useLocation();
  const prevPath = useRef<string | null>(null);
  const [showOverlay, setShowOverlay] = useState(false);

  useEffect(() => {
    document.title = "Ecommerce by Ghulam Rasool | Amazon & eCommerce Agency";
    let metaDesc = document.querySelector('meta[name="description"]');
    if (!metaDesc) {
      metaDesc = document.createElement("meta");
      metaDesc.setAttribute("name", "description");
      document.head.appendChild(metaDesc);
    }
    metaDesc.setAttribute(
      "content",
      "Professional ecommerce growth agency for Amazon, Walmart, TikTok Shop, and eBay end-to-end management."
    );
  }, []);

  useEffect(() => {
    if (prevPath.current !== null && prevPath.current !== location.pathname) {
      setShowOverlay(true);
      window.scrollTo({ top: 0, behavior: "instant" });
      setTimeout(() => {
        setShowOverlay(false);
        setTimeout(() => ScrollTrigger.refresh(), 50);
      }, 700);
    }
    prevPath.current = location.pathname;
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence>
        {loading && <LoadingScreen onComplete={() => setLoading(false)} />}
      </AnimatePresence>

      {!loading && (
        <div className="relative w-full overflow-x-hidden selection:bg-primary selection:text-white">
          <CustomCursor />
          <ScrollProgress />
          <Navbar />

          {/* Page transition overlay — only shows on navigate, not on initial load */}
          <AnimatePresence>
            {showOverlay && (
              <motion.div
                key="page-overlay"
                className="fixed inset-0 z-[9990] pointer-events-none"
                style={{
                  background: "linear-gradient(135deg, #0344A9 0%, #020818 60%, #F9C435 100%)",
                  transformOrigin: "left center",
                }}
                initial={{ scaleX: 0 }}
                animate={{ scaleX: 1 }}
                exit={{ scaleX: 0, transformOrigin: "right center" }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              />
            )}
          </AnimatePresence>

          <AnimatePresence mode="wait">
            <motion.div
              key={location.pathname}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="w-full"
            >
              <Routes>
                <Route path="/" element={<PageWrapper><HomePage /></PageWrapper>} />
                <Route path="/about" element={<PageWrapper><AboutPage /></PageWrapper>} />
                <Route path="/services" element={<PageWrapper><ServicesPage /></PageWrapper>} />
                <Route path="/services/:serviceId" element={<PageWrapper><ServiceDetailPage /></PageWrapper>} />
                <Route path="/contact" element={<PageWrapper><ContactPage /></PageWrapper>} />
                <Route path="*" element={<PageWrapper><NotFoundPage /></PageWrapper>} />
              </Routes>
            </motion.div>
          </AnimatePresence>

          <Footer />
          <FloatingWhatsApp />
          <MobileWhatsAppBar />
        </div>
      )}
    </>
  );
}

function App() {
  return (
    <BrowserRouter>
      <AppContent />
    </BrowserRouter>
  );
}

export default App;
