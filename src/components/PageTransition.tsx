import { motion, AnimatePresence } from "framer-motion";
import { useLocation } from "react-router-dom";
import { ReactNode, useEffect, useRef } from "react";
import gsap from "gsap";

const overlayVariants = {
  initial: { scaleX: 0, transformOrigin: "left center" },
  enter: {
    scaleX: [0, 1, 1, 0],
    transformOrigin: ["left center", "left center", "right center", "right center"],
    transition: { duration: 0.7, times: [0, 0.4, 0.6, 1], ease: "anticipate" },
  },
};

const pageVariants = {
  initial: { opacity: 0, y: 20 },
  enter: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, delay: 0.35, ease: [0.22, 1, 0.36, 1] },
  },
  exit: {
    opacity: 0,
    y: -10,
    transition: { duration: 0.25, ease: "easeIn" },
  },
};

interface PageTransitionProps {
  children: ReactNode;
}

export default function PageTransition({ children }: PageTransitionProps) {
  const location = useLocation();
  const overlayRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: "instant" });
  }, [location.pathname]);

  return (
    <>
      <AnimatePresence mode="wait">
        <motion.div
          key={location.pathname}
          initial="initial"
          animate="enter"
          exit="exit"
          variants={pageVariants}
          className="w-full"
        >
          {children}
        </motion.div>
      </AnimatePresence>

      <AnimatePresence>
        <motion.div
          key={`overlay-${location.pathname}`}
          ref={overlayRef}
          className="fixed inset-0 z-[9990] pointer-events-none"
          style={{
            background: "linear-gradient(135deg, #0344A9 0%, #0a1628 60%, #F9C435 100%)",
            scaleX: 0,
            transformOrigin: "left center",
          }}
          initial={{ scaleX: 0, transformOrigin: "left center" }}
          animate={{
            scaleX: [0, 1, 1, 0],
            transformOrigin: [
              "left center",
              "left center",
              "right center",
              "right center",
            ],
          }}
          transition={{
            duration: 0.7,
            times: [0, 0.4, 0.6, 1],
            ease: "anticipate",
          }}
        />
      </AnimatePresence>
    </>
  );
}
