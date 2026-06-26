import { motion } from "framer-motion";
import { FaWhatsapp } from "react-icons/fa";

export default function MobileWhatsAppBar() {
  return (
    <motion.div
      initial={{ y: 100 }}
      animate={{ y: 0 }}
      transition={{ delay: 1.5 }}
      className="fixed bottom-0 left-0 right-0 z-40 md:hidden"
    >
      <div className="bg-white/95 backdrop-blur-md border-t border-border px-4 py-3 pb-safe dark:bg-black/95">
        <a
          href="https://wa.me/923173997115"
          target="_blank"
          rel="noopener noreferrer"
          className="flex items-center justify-center w-full h-12 bg-green-500 text-white rounded-full font-medium active:scale-95 transition-transform"
        >
          <FaWhatsapp className="w-5 h-5 mr-2" />
          Chat on WhatsApp
        </a>
      </div>
    </motion.div>
  );
}
