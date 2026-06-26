import { useRef, useState } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { FaWhatsapp, FaArrowRight } from "react-icons/fa";
import { useInView } from "../hooks/useInView";

function MagneticButton() {
  const btnRef = useRef<HTMLAnchorElement>(null);
  const [isHovered, setIsHovered] = useState(false);
  const [ripples, setRipples] = useState<{ x: number; y: number; id: number }[]>([]);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);
  const springX = useSpring(mouseX, { stiffness: 200, damping: 20 });
  const springY = useSpring(mouseY, { stiffness: 200, damping: 20 });

  function handleMouseMove(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = btnRef.current!.getBoundingClientRect();
    const cx = rect.left + rect.width / 2;
    const cy = rect.top + rect.height / 2;
    mouseX.set((e.clientX - cx) * 0.35);
    mouseY.set((e.clientY - cy) * 0.35);
  }

  function handleMouseLeave() {
    mouseX.set(0);
    mouseY.set(0);
    setIsHovered(false);
  }

  function handleClick(e: React.MouseEvent<HTMLAnchorElement>) {
    const rect = btnRef.current!.getBoundingClientRect();
    const id = Date.now();
    setRipples((prev) => [...prev, { x: e.clientX - rect.left, y: e.clientY - rect.top, id }]);
    setTimeout(() => setRipples((prev) => prev.filter((r) => r.id !== id)), 800);
  }

  return (
    <motion.a
      ref={btnRef}
      href="https://wa.me/923173997115"
      target="_blank"
      rel="noopener noreferrer"
      style={{
        x: springX,
        y: springY,
        background: "linear-gradient(135deg, #25D366 0%, #128C7E 100%)",
        boxShadow: isHovered
          ? "0 0 60px rgba(37,211,102,0.7), 0 0 120px rgba(37,211,102,0.3), 0 20px 60px rgba(0,0,0,0.4)"
          : "0 0 30px rgba(37,211,102,0.4), 0 10px 40px rgba(0,0,0,0.3)",
        color: "#fff",
        transition: "box-shadow 0.4s ease",
      }}
      onMouseMove={handleMouseMove}
      onMouseEnter={() => setIsHovered(true)}
      onMouseLeave={handleMouseLeave}
      onClick={handleClick}
      className="relative inline-flex items-center gap-3 px-8 md:px-12 py-4 md:py-5 rounded-full font-bold text-base md:text-lg overflow-hidden select-none"
      whileTap={{ scale: 0.96 }}
    >
      {/* Ripple effects */}
      {ripples.map((r) => (
        <motion.div
          key={r.id}
          className="absolute rounded-full pointer-events-none"
          initial={{ width: 0, height: 0, opacity: 0.5, x: r.x, y: r.y, translateX: 0, translateY: 0 }}
          animate={{ width: 400, height: 400, opacity: 0, translateX: -200, translateY: -200 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{ background: "rgba(255,255,255,0.3)", left: 0, top: 0 }}
        />
      ))}

      <motion.div
        animate={isHovered ? { rotate: [0, -10, 10, 0], scale: 1.2 } : { rotate: 0, scale: 1 }}
        transition={{ duration: 0.4 }}
      >
        <FaWhatsapp className="text-2xl" />
      </motion.div>

      <span className="relative z-10">Connect With Us Instantly</span>

      <motion.div
        animate={isHovered ? { x: 5, opacity: 1 } : { x: 0, opacity: 0.7 }}
        transition={{ duration: 0.3 }}
      >
        <FaArrowRight className="text-sm" />
      </motion.div>
    </motion.a>
  );
}

export default function FinalCTA() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.05, triggerOnce: true });

  /* Only 4 particles — static positions, simple CSS-like motion */
  const particles = [
    { x: 8,  y: 20, delay: 0,   color: "rgba(249,196,53,0.5)",  size: 3 },
    { x: 85, y: 15, delay: 1.2, color: "rgba(249,196,53,0.4)",  size: 4 },
    { x: 12, y: 72, delay: 0.6, color: "rgba(3,68,169,0.45)",   size: 5 },
    { x: 88, y: 68, delay: 1.8, color: "rgba(255,255,255,0.25)", size: 3 },
  ];

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-24 md:py-40"
    >
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{
          background: "linear-gradient(160deg, #020818 0%, #061230 30%, #0a1628 60%, #020818 100%)",
        }}
      />

      {/* Two static ambient orbs — no continuous animation */}
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "600px", height: "600px",
          top: "-200px", left: "-150px",
          background: "radial-gradient(circle, rgba(3,68,169,0.3) 0%, transparent 70%)",
          filter: "blur(60px)",
        }}
      />
      <div
        className="absolute rounded-full pointer-events-none"
        style={{
          width: "500px", height: "500px",
          bottom: "-100px", right: "-100px",
          background: "radial-gradient(circle, rgba(249,196,53,0.15) 0%, transparent 70%)",
          filter: "blur(80px)",
        }}
      />

      {/* Grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,1) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,1) 1px, transparent 1px)",
          backgroundSize: "80px 80px",
        }}
      />

      {/* Diagonal accent lines — animate once on enter */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {[0, 1, 2].map((i) => (
          <motion.div
            key={i}
            className="absolute h-px"
            initial={{ scaleX: 0, opacity: 0 }}
            animate={inView ? { scaleX: 1, opacity: 1 } : {}}
            transition={{ duration: 2, delay: 0.5 + i * 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: `linear-gradient(90deg, transparent, rgba(249,196,53,${0.12 - i * 0.03}), transparent)`,
              width: "100%",
              top: `${30 + i * 20}%`,
              transformOrigin: "left",
            }}
          />
        ))}
      </div>

      {/* 4 gentle floating particles — staggered, slow */}
      {particles.map((p, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full pointer-events-none"
          style={{ left: `${p.x}%`, top: `${p.y}%`, background: p.color, width: p.size, height: p.size }}
          animate={{ y: [0, -20, 0], opacity: [0.3, 0.7, 0.3] }}
          transition={{ duration: 6 + p.delay, repeat: Infinity, delay: p.delay, ease: "easeInOut" }}
        />
      ))}

      {/* Content */}
      <div className="container mx-auto px-4 md:px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 60 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          className="max-w-4xl mx-auto"
        >
          {/* Badge */}
          <motion.div
            initial={{ opacity: 0, scale: 0.8 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-5 py-2 text-sm text-white/60 font-medium mb-8 backdrop-blur-sm"
          >
            <span className="w-2 h-2 rounded-full bg-green-400" />
            Available Now — Free Strategy Call
          </motion.div>

          {/* Heading */}
          <motion.h2
            initial={{ opacity: 0, y: 40 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.8, delay: 0.15 }}
            className="text-4xl md:text-7xl font-extrabold text-white mb-6 leading-tight tracking-tight"
          >
            Ready to Scale Your{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #F9C435 0%, #f59e0b 40%, #F9C435 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              eCommerce
            </span>{" "}
            Business?
          </motion.h2>

          {/* Subtitle */}
          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.7, delay: 0.3 }}
            className="text-base md:text-xl text-white/55 mb-12 max-w-2xl mx-auto leading-relaxed"
          >
            Stop leaving money on the table. Let's build a custom growth strategy for massive ROI — across Amazon, Walmart, TikTok Shop, and eBay.
          </motion.p>

          {/* CTA */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={inView ? { opacity: 1, scale: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.4 }}
          >
            <MagneticButton />
          </motion.div>

          {/* Trust indicators */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.6, delay: 0.6 }}
            className="flex flex-wrap justify-center gap-6 mt-10 text-sm text-white/35"
          >
            {["No commitment required", "Free strategy session", "Reply within 24 hours"].map((item) => (
              <div key={item} className="flex items-center gap-2">
                <div className="w-1.5 h-1.5 rounded-full bg-accent" />
                {item}
              </div>
            ))}
          </motion.div>
        </motion.div>
      </div>

      {/* Country flags */}
      {[
        { flag: "🇺🇸", x: "8%",  y: "20%", delay: 0   },
        { flag: "🇬🇧", x: "88%", y: "25%", delay: 1   },
        { flag: "🇦🇪", x: "12%", y: "72%", delay: 0.5 },
        { flag: "🇮🇹", x: "80%", y: "68%", delay: 1.5 },
        { flag: "🇵🇰", x: "48%", y: "88%", delay: 0.8 },
      ].map(({ flag, x, y, delay }) => (
        <motion.div
          key={flag}
          className="absolute hidden md:block text-3xl pointer-events-none"
          style={{ left: x, top: y }}
          animate={{ y: [0, -14, 0] }}
          transition={{ duration: 6 + delay, repeat: Infinity, delay, ease: "easeInOut" }}
        >
          <span style={{ opacity: 0.2 }}>{flag}</span>
        </motion.div>
      ))}
    </section>
  );
}
