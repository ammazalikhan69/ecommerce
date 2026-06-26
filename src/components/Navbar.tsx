import { useState, useEffect, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Link, useLocation } from "react-router-dom";
import { FaWhatsapp, FaChevronDown } from "react-icons/fa";
import gsap from "gsap";

const services = [
  { name: "Amazon Management", href: "/services/amazon" },
  { name: "Walmart Management", href: "/services/walmart" },
  { name: "TikTok Shop", href: "/services/tiktok" },
  { name: "eBay Management", href: "/services/ebay" },
  { name: "PPC Management", href: "/services/ppc" },
  { name: "Brand Approval", href: "/services/brand-approval" },
  { name: "USA LLC Formation", href: "/services/usa-llc", flag: "🇺🇸" },
  { name: "UK LTD Formation", href: "/services/uk-ltd", flag: "🇬🇧" },
  { name: "Italy 3PL", href: "/services/italy-3pl", flag: "🇮🇹" },
  { name: "UAE 3PL", href: "/services/uae-3pl", flag: "🇦🇪" },
];

const navLinks = [
  { name: "Home", href: "/" },
  { name: "About", href: "/about" },
  { name: "Services", href: "/services", hasDropdown: true },
  { name: "Contact", href: "/contact" },
];

export default function Navbar() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isOpen, setIsOpen] = useState(false);
  const [servicesOpen, setServicesOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const location = useLocation();
  const navRef = useRef<HTMLElement>(null);
  const logoRef = useRef<HTMLAnchorElement>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    setIsOpen(false);
    setServicesOpen(false);
    setMobileServicesOpen(false);
  }, [location.pathname]);

  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 20);
    window.addEventListener("scroll", handleScroll, { passive: true });
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  useEffect(() => {
    if (!logoRef.current) return;
    gsap.fromTo(
      logoRef.current,
      { opacity: 0, x: -20 },
      { opacity: 1, x: 0, duration: 0.6, ease: "power3.out", delay: 0.1 }
    );
  }, []);

  const isActive = (href: string) => {
    if (href === "/") return location.pathname === "/";
    return location.pathname.startsWith(href);
  };

  return (
    <>
      <nav
        ref={navRef}
        className={`fixed top-0 left-0 right-0 z-50 transition-all duration-500 ${
          isScrolled
            ? "bg-white/95 backdrop-blur-xl shadow-sm border-b border-border/50 py-3"
            : "bg-transparent py-5"
        }`}
      >
        <div className="container mx-auto px-4 md:px-6">
          <div className="flex items-center justify-between">
            {/* Logo */}
            <Link
              ref={logoRef}
              to="/"
              className="flex items-center gap-2.5"
              style={{ opacity: 0 }}
            >
              <img
                src="/icon.png"
                alt="GR"
                className="h-11 md:h-13 w-auto object-contain flex-shrink-0"
                draggable={false}
              />
              <span className="hidden sm:flex flex-col leading-tight">
                <span className="text-base md:text-lg font-extrabold tracking-tight" style={{ color: "#0344A9" }}>ECOMMERCE</span>
                <span className="text-[11px] md:text-xs font-bold tracking-wider" style={{ color: "#F9C435" }}>BY GHULAM RASOOL</span>
              </span>
            </Link>

            {/* Desktop Nav */}
            <div className="hidden lg:flex items-center space-x-1">
              {navLinks.map((link, i) => (
                <div key={link.name} className="relative">
                  {link.hasDropdown ? (
                    <div
                      className="relative"
                      onMouseEnter={() => setServicesOpen(true)}
                      onMouseLeave={() => setServicesOpen(false)}
                    >
                      <button
                        className={`relative flex items-center gap-1 px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                          isActive(link.href)
                            ? "text-primary bg-primary/8"
                            : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                        }`}
                      >
                        {link.name}
                        <FaChevronDown
                          className={`w-3 h-3 transition-transform duration-300 ${
                            servicesOpen ? "rotate-180" : ""
                          }`}
                        />
                      </button>

                      <AnimatePresence>
                        {servicesOpen && (
                          <motion.div
                            ref={dropdownRef}
                            initial={{ opacity: 0, y: 8, scale: 0.97 }}
                            animate={{ opacity: 1, y: 0, scale: 1 }}
                            exit={{ opacity: 0, y: 8, scale: 0.97 }}
                            transition={{ duration: 0.18, ease: "easeOut" }}
                            className="absolute top-full left-1/2 -translate-x-1/2 mt-2 w-64 bg-white/98 backdrop-blur-xl rounded-2xl border border-border/60 shadow-2xl p-2 overflow-hidden"
                          >
                            <div className="grid grid-cols-1 gap-0.5">
                              {services.map((svc) => (
                                <Link
                                  key={svc.href}
                                  to={svc.href}
                                  className={`flex items-center gap-2 px-3 py-2.5 rounded-xl text-sm text-foreground/80 hover:text-primary hover:bg-primary/5 transition-colors duration-200 ${
                                    location.pathname === svc.href ? "text-primary bg-primary/5 font-medium" : ""
                                  }`}
                                >
                                  {svc.flag && <span>{svc.flag}</span>}
                                  {svc.name}
                                </Link>
                              ))}
                            </div>
                          </motion.div>
                        )}
                      </AnimatePresence>
                    </div>
                  ) : (
                    <Link
                      to={link.href}
                      className={`relative px-4 py-2 text-sm font-medium rounded-full transition-all duration-300 ${
                        isActive(link.href)
                          ? "text-primary bg-primary/8"
                          : "text-foreground/80 hover:text-primary hover:bg-primary/5"
                      }`}
                    >
                      {link.name}
                    </Link>
                  )}
                </div>
              ))}

              <a
                href="https://wa.me/923173997115"
                target="_blank"
                rel="noopener noreferrer"
                className="ml-4 inline-flex items-center justify-center rounded-full bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground shadow-lg shadow-primary/25 transition-all duration-300 hover:bg-primary/90 hover:shadow-primary/40 hover:shadow-xl hover:-translate-y-0.5 group shimmer-btn"
              >
                <FaWhatsapp className="mr-2 h-4 w-4 text-green-300" />
                Chat on WhatsApp
              </a>
            </div>

            {/* Mobile Toggle */}
            <button
              className="lg:hidden p-2 z-50 relative w-10 h-10 flex flex-col justify-center items-center gap-1.5"
              onClick={() => setIsOpen(!isOpen)}
              aria-label="Toggle Menu"
            >
              <motion.span
                animate={isOpen ? { rotate: 45, y: 6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-6 h-0.5 bg-foreground rounded-full"
              />
              <motion.span
                animate={isOpen ? { opacity: 0, scaleX: 0 } : { opacity: 1, scaleX: 1 }}
                transition={{ duration: 0.2 }}
                className="block w-6 h-0.5 bg-foreground rounded-full"
              />
              <motion.span
                animate={isOpen ? { rotate: -45, y: -6 } : { rotate: 0, y: 0 }}
                transition={{ duration: 0.25 }}
                className="block w-6 h-0.5 bg-foreground rounded-full"
              />
            </button>
          </div>
        </div>
      </nav>

      {/* Mobile Nav Overlay */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            animate={{ opacity: 1, clipPath: "inset(0 0 0% 0)" }}
            exit={{ opacity: 0, clipPath: "inset(0 0 100% 0)" }}
            transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
            className="lg:hidden fixed inset-0 z-40 bg-white/98 backdrop-blur-xl flex flex-col pt-20"
          >
            <div className="container mx-auto px-6 py-6 flex flex-col h-full">
              <div className="mb-4 flex items-center gap-2.5">
                <img src="/icon.png" alt="GR" className="h-11 w-auto object-contain" draggable={false} />
                <span className="flex flex-col leading-tight">
                  <span className="text-base font-extrabold tracking-tight" style={{ color: "#0344A9" }}>ECOMMERCE</span>
                  <span className="text-[11px] font-bold tracking-wider" style={{ color: "#F9C435" }}>BY GHULAM RASOOL</span>
                </span>
              </div>
              <ul className="flex flex-col gap-1 mb-auto">
                {navLinks.map((link, i) => (
                  <li key={link.name}>
                    {link.hasDropdown ? (
                      <div>
                        <button
                          onClick={() => setMobileServicesOpen(!mobileServicesOpen)}
                          className="flex items-center justify-between w-full py-3 text-2xl font-bold text-foreground/80 hover:text-primary transition-colors"
                        >
                          {link.name}
                          <FaChevronDown
                            className={`text-base transition-transform duration-300 ${
                              mobileServicesOpen ? "rotate-180" : ""
                            }`}
                          />
                        </button>
                        <AnimatePresence>
                          {mobileServicesOpen && (
                            <motion.div
                              initial={{ height: 0, opacity: 0 }}
                              animate={{ height: "auto", opacity: 1 }}
                              exit={{ height: 0, opacity: 0 }}
                              transition={{ duration: 0.3 }}
                              className="overflow-hidden"
                            >
                              <div className="pl-4 py-2 grid grid-cols-2 gap-2">
                                {services.map((svc) => (
                                  <Link
                                    key={svc.href}
                                    to={svc.href}
                                    className="flex items-center gap-1.5 text-sm text-muted-foreground hover:text-primary py-1.5 transition-colors"
                                    onClick={() => setIsOpen(false)}
                                  >
                                    {svc.flag && <span className="text-base">{svc.flag}</span>}
                                    {svc.name}
                                  </Link>
                                ))}
                              </div>
                            </motion.div>
                          )}
                        </AnimatePresence>
                      </div>
                    ) : (
                      <Link
                        to={link.href}
                        className={`block py-3 text-2xl font-bold transition-colors ${
                          isActive(link.href) ? "text-primary" : "text-foreground/80 hover:text-primary"
                        }`}
                        onClick={() => setIsOpen(false)}
                      >
                        {link.name}
                      </Link>
                    )}
                  </li>
                ))}
              </ul>

              <div className="pb-8 pt-6 border-t border-border">
                <a
                  href="https://wa.me/923173997115"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="flex w-full items-center justify-center rounded-full bg-green-500 px-4 py-4 text-base font-bold text-white shadow-lg shadow-green-500/30 transition-all hover:bg-green-600 hover:shadow-xl"
                >
                  <FaWhatsapp className="mr-2 h-5 w-5" />
                  Chat on WhatsApp
                </a>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
