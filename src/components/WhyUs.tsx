import { motion } from "framer-motion";
import { FaUserTie, FaCogs, FaHandshake, FaBolt, FaComments, FaGlobe, FaChartLine, FaPercentage, FaUserShield, FaCrown } from "react-icons/fa";

const features = [
  { title: "Professional Team", icon: FaUserTie, desc: "Industry veterans managing your account.", color: "#0344A9" },
  { title: "Complete Solutions", icon: FaCogs, desc: "A-to-Z management under one roof.", color: "#7C3AED" },
  { title: "Trusted Process", icon: FaHandshake, desc: "Transparent, proven strategies that work.", color: "#059669" },
  { title: "Fast Response", icon: FaBolt, desc: "Agile action on every market change.", color: "#F9C435" },
  { title: "Transparent Comms", icon: FaComments, desc: "Clear reporting and direct access.", color: "#0ea5e9" },
  { title: "Global Support", icon: FaGlobe, desc: "Expertise across USA, UK, UAE & beyond.", color: "#0344A9" },
  { title: "Long-Term Growth", icon: FaChartLine, desc: "Sustainable scaling, not short-term hacks.", color: "#16a34a" },
  { title: "High ROI", icon: FaPercentage, desc: "Optimized ad spend for maximum profit.", color: "#dc2626" },
  { title: "Dedicated Mgmt", icon: FaUserShield, desc: "Your business treated like our own.", color: "#7C3AED" },
  { title: "Premium Consulting", icon: FaCrown, desc: "Expert advice tailored to your goals.", color: "#F9C435" },
];

export default function WhyUs() {
  return (
    <section id="why-us" className="py-20 md:py-32 bg-background relative overflow-hidden">
      {/* Subtle bg pattern */}
      <div
        className="absolute inset-0 pointer-events-none opacity-[0.025]"
        style={{
          backgroundImage: "radial-gradient(circle, #0344A9 1px, transparent 1px)",
          backgroundSize: "40px 40px",
        }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs text-primary font-medium mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Our Competitive Edge
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold mb-5 tracking-tight"
          >
            Why{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0344A9, #0a52cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Choose Us
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base md:text-lg text-muted-foreground"
          >
            We set the standard for ecommerce agency performance. No excuses, just data-driven results.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-5 gap-3 md:gap-4">
          {features.map((feature, i) => {
            const Icon = feature.icon;
            return (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                whileHover={{ y: -6, scale: 1.02 }}
                className="relative group rounded-2xl p-4 md:p-5 border cursor-default overflow-hidden transition-shadow duration-300 hover:shadow-lg"
                style={{
                  background: "rgba(255,255,255,0.6)",
                  borderColor: "rgba(0,0,0,0.08)",
                  backdropFilter: "blur(10px)",
                }}
              >
                {/* Hover color wash */}
                <motion.div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{
                    background: `linear-gradient(135deg, ${feature.color}08 0%, ${feature.color}04 100%)`,
                  }}
                />
                {/* Hover border accent */}
                <div
                  className="absolute inset-0 rounded-2xl opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none"
                  style={{ border: `1.5px solid ${feature.color}30` }}
                />

                <motion.div
                  className="w-9 h-9 md:w-11 md:h-11 rounded-xl flex items-center justify-center mb-3 transition-all duration-300"
                  style={{
                    background: `${feature.color}15`,
                    color: feature.color,
                  }}
                  whileHover={{ rotate: [0, -8, 8, 0], scale: 1.1 }}
                  transition={{ duration: 0.4 }}
                >
                  <Icon className="text-lg md:text-xl" />
                </motion.div>

                <h3 className="text-sm md:text-[15px] font-bold text-foreground mb-1 leading-tight">{feature.title}</h3>
                <p className="text-[11px] md:text-xs text-muted-foreground leading-relaxed">{feature.desc}</p>

                {/* Bottom accent */}
                <div
                  className="absolute bottom-0 left-0 h-[2px] w-0 group-hover:w-full rounded-b-2xl transition-all duration-400"
                  style={{ background: `linear-gradient(90deg, transparent, ${feature.color}80, transparent)` }}
                />
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
