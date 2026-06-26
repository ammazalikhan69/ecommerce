import { useEffect, useState } from "react";
import { motion, useMotionValue, animate } from "framer-motion";
import { useInView } from "../hooks/useInView";
import { FaBuilding, FaChartLine, FaSmile, FaGlobe } from "react-icons/fa";

function CountUp({ end, suffix, duration = 2 }: { end: number; suffix: string; duration?: number }) {
  const [ref, inView] = useInView<HTMLSpanElement>({ threshold: 0.1, triggerOnce: true });
  const count = useMotionValue(0);
  const [display, setDisplay] = useState(0);

  useEffect(() => {
    if (!inView) return;
    const controls = animate(count, end, {
      duration,
      ease: [0.16, 1, 0.3, 1],
      onUpdate: (v) => setDisplay(Math.floor(v)),
    });
    return controls.stop;
  }, [inView, end, duration]);

  return <span ref={ref}>{display}{suffix}</span>;
}

const stats = [
  {
    icon: FaChartLine,
    end: 110,
    suffix: "M+",
    label: "Revenue Generated",
    color: "#F9C435",
    border: "rgba(249,196,53,0.35)",
    glow: "rgba(249,196,53,0.12)",
    desc: "Across Amazon, Walmart, TikTok & eBay",
  },
  {
    icon: FaBuilding,
    end: 500,
    suffix: "+",
    label: "Brands Scaled",
    color: "#60a5fa",
    border: "rgba(96,165,250,0.35)",
    glow: "rgba(96,165,250,0.1)",
    desc: "To 6–7 figure businesses",
  },
  {
    icon: FaSmile,
    end: 95,
    suffix: "%",
    label: "Client Satisfaction",
    color: "#34d399",
    border: "rgba(52,211,153,0.35)",
    glow: "rgba(52,211,153,0.1)",
    desc: "5-star rating average",
  },
  {
    icon: FaGlobe,
    end: 15,
    suffix: "+",
    label: "Countries Served",
    color: "#c084fc",
    border: "rgba(192,132,252,0.35)",
    glow: "rgba(192,132,252,0.1)",
    desc: "Global reach expanding",
  },
];

function StatCard({ stat, index }: { stat: typeof stats[0]; index: number }) {
  const Icon = stat.icon;
  const [cardRef, inView] = useInView<HTMLDivElement>({ threshold: 0.1, triggerOnce: true });

  return (
    <motion.div
      ref={cardRef}
      initial={{ opacity: 0, y: 40 }}
      animate={inView ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 0.6, delay: index * 0.1, ease: [0.16, 1, 0.3, 1] }}
      className="relative group"
    >
      <div
        className="relative flex flex-col items-center text-center p-6 md:p-8 rounded-2xl h-full transition-transform duration-300 group-hover:-translate-y-2"
        style={{
          background: "linear-gradient(145deg, rgba(255,255,255,0.1) 0%, rgba(255,255,255,0.04) 100%)",
          border: `1px solid ${stat.border}`,
          boxShadow: `0 4px 24px rgba(0,0,0,0.3), inset 0 1px 0 rgba(255,255,255,0.1)`,
        }}
      >
        {/* Top radial glow */}
        <div
          className="absolute top-0 left-0 right-0 h-24 rounded-t-2xl pointer-events-none"
          style={{ background: `radial-gradient(ellipse at 50% 0%, ${stat.glow} 0%, transparent 70%)` }}
        />

        {/* Icon */}
        <div
          className="relative w-14 h-14 rounded-xl flex items-center justify-center mb-5 transition-transform duration-300 group-hover:scale-110"
          style={{
            background: `linear-gradient(135deg, ${stat.color}20, ${stat.color}08)`,
            border: `1px solid ${stat.border}`,
          }}
        >
          <Icon style={{ color: stat.color, fontSize: "1.4rem" }} />
        </div>

        {/* Counter */}
        <div
          className="text-4xl md:text-5xl font-black mb-2 tabular-nums leading-none"
          style={{ color: stat.color, textShadow: `0 0 20px ${stat.color}50` }}
        >
          {inView && <CountUp end={stat.end} suffix={stat.suffix} />}
        </div>

        {/* Label */}
        <div className="text-xs font-bold uppercase tracking-widest text-white mb-1">
          {stat.label}
        </div>

        {/* Desc */}
        <div className="text-xs text-white/40 leading-relaxed">{stat.desc}</div>

        {/* Bottom accent */}
        <motion.div
          className="absolute bottom-0 left-1/2 h-[2px] rounded-full"
          initial={{ width: 0 }}
          animate={inView ? { width: "60%" } : { width: 0 }}
          transition={{ duration: 1, delay: index * 0.1 + 0.4, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: `linear-gradient(90deg, transparent, ${stat.color}, transparent)`,
            transform: "translateX(-50%)",
          }}
        />
      </div>
    </motion.div>
  );
}

export default function Stats() {
  const [sectionRef, inView] = useInView<HTMLElement>({ threshold: 0.05, triggerOnce: true });

  return (
    <section
      ref={sectionRef}
      className="relative overflow-hidden py-20 md:py-32"
      style={{
        background: "linear-gradient(160deg, #020818 0%, #061230 40%, #0a1628 70%, #020818 100%)",
      }}
    >
      {/* Single static ambient layer — no animation */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background: "radial-gradient(ellipse at 30% 50%, rgba(3,68,169,0.2) 0%, transparent 55%), radial-gradient(ellipse at 70% 50%, rgba(249,196,53,0.08) 0%, transparent 55%)",
        }}
      />

      {/* Subtle grid */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.03]"
        style={{
          backgroundImage: "linear-gradient(rgba(255,255,255,0.8) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.8) 1px, transparent 1px)",
          backgroundSize: "60px 60px",
        }}
      />

      {/* Connecting line — animates once on enter */}
      <div className="hidden md:block absolute top-1/2 left-[8%] right-[8%] h-px pointer-events-none" style={{ zIndex: 0, transform: "translateY(20px)" }}>
        <motion.div
          className="h-full"
          initial={{ scaleX: 0 }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 1.4, delay: 0.5, ease: [0.16, 1, 0.3, 1] }}
          style={{
            background: "linear-gradient(90deg, transparent, rgba(249,196,53,0.3), rgba(3,68,169,0.5), rgba(249,196,53,0.3), transparent)",
            transformOrigin: "left",
          }}
        />
        {/* Single travelling dot — CSS animation for efficiency */}
        <motion.div
          className="absolute top-1/2 w-2 h-2 rounded-full -translate-y-1/2"
          animate={inView ? { left: ["0%", "100%"], opacity: [0, 1, 1, 0] } : {}}
          transition={{ duration: 3, delay: 1.5, repeat: Infinity, ease: "linear" }}
          style={{ background: "#F9C435", boxShadow: "0 0 6px #F9C435" }}
        />
      </div>

      <div className="container mx-auto px-4 relative z-10">
        {/* Header */}
        <div className="text-center mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.5 }}
            className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-4 py-1.5 text-xs text-white/60 font-medium mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-accent" />
            Our Proven Track Record
          </motion.div>

          <motion.h2
            initial={{ opacity: 0, y: 24 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.6, delay: 0.08 }}
            className="text-4xl md:text-6xl font-extrabold text-white leading-tight"
          >
            Numbers That{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #F9C435 0%, #f59e0b 50%, #F9C435 100%)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Speak
            </span>
          </motion.h2>

          <motion.p
            initial={{ opacity: 0 }}
            animate={inView ? { opacity: 1 } : {}}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="text-white/50 mt-4 text-base md:text-lg max-w-xl mx-auto"
          >
            Real results delivered for real businesses across every marketplace.
          </motion.p>
        </div>

        {/* Stats grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-6 relative z-10">
          {stats.map((stat, i) => (
            <StatCard key={stat.label} stat={stat} index={i} />
          ))}
        </div>
      </div>
    </section>
  );
}
