import { FaArrowUp, FaWhatsapp } from "react-icons/fa";
import { Link } from "react-router-dom";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-zinc-950 text-zinc-400 py-10 md:py-16 pb-20 md:pb-0 border-t border-zinc-900">
      <div className="container mx-auto px-4 md:px-6">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-10 md:mb-12">

          {/* Brand column with official logo */}
          <div className="col-span-2 md:col-span-2">
            <Link to="/" className="inline-block mb-5">
              <img
                src="/logo.png"
                alt="Ecommerce by Ghulam Rasool"
                className="h-14 md:h-16 w-auto object-contain"
                style={{ filter: "brightness(1.05)" }}
                draggable={false}
              />
            </Link>
            <p className="max-w-sm text-sm md:text-base text-zinc-500 mb-6 leading-relaxed">
              Your premium growth partner for Amazon, Walmart, TikTok Shop, and eBay. We build and scale highly profitable ecommerce businesses globally.
            </p>
            <a
              href="https://wa.me/923173997115"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 px-4 py-2.5 rounded-full bg-green-500/10 text-green-400 border border-green-500/20 text-sm font-medium hover:bg-green-500/20 hover:text-green-300 transition-all duration-300"
            >
              <FaWhatsapp className="w-4 h-4" />
              Chat on WhatsApp
            </a>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 md:mb-4 uppercase tracking-wider text-xs md:text-sm">Quick Links</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><Link to="/" className="text-sm hover:text-white transition-colors">Home</Link></li>
              <li><Link to="/about" className="text-sm hover:text-white transition-colors">About Us</Link></li>
              <li><Link to="/services" className="text-sm hover:text-white transition-colors">Services</Link></li>
              <li><Link to="/contact" className="text-sm hover:text-white transition-colors">Contact</Link></li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-3 md:mb-4 uppercase tracking-wider text-xs md:text-sm">Services</h4>
            <ul className="space-y-2 md:space-y-3">
              <li><Link to="/services/amazon" className="text-sm hover:text-white transition-colors">Amazon Management</Link></li>
              <li><Link to="/services/walmart" className="text-sm hover:text-white transition-colors">Walmart & TikTok</Link></li>
              <li><Link to="/services/usa-llc" className="text-sm hover:text-white transition-colors">USA LLC Formation</Link></li>
              <li><Link to="/services/italy-3pl" className="text-sm hover:text-white transition-colors">Global 3PL & Warehousing</Link></li>
            </ul>
          </div>

        </div>

        <div className="pt-8 border-t border-zinc-800 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-zinc-600">
            &copy; {new Date().getFullYear()} Ecommerce by Ghulam Rasool. All rights reserved.
          </p>

          <button
            onClick={scrollToTop}
            className="w-10 h-10 rounded-full bg-zinc-900 flex items-center justify-center text-zinc-400 hover:bg-primary hover:text-white transition-all duration-300"
            aria-label="Back to top"
          >
            <FaArrowUp />
          </button>
        </div>
      </div>
    </footer>
  );
}
