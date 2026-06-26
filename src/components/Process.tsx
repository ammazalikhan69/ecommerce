import { useRef } from "react";
import { motion, useInView } from "framer-motion";

const steps = [
  { num: "01", title: "Consultation", desc: "We analyze your current standing and business goals.", color: "#0344A9" },
  { num: "02", title: "Strategy", desc: "Custom roadmap for your specific marketplace.", color: "#7C3AED" },
  { num: "03", title: "Execution", desc: "Implementation of optimization, logistics, and PPC.", color: "#059669" },
  { num: "04", title: "Optimization", desc: "Continuous refinement based on real-time data.", color: "#F9C435" },
  { num: "05", title: "Growth", desc: "Scaling operations and maximizing profitability.", color: "#0344A9" },
];

export default function Process() {
  const lineRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(lineRef, { once: true, margin: "-100px" });

  return (
    <section id="process" className="py-20 md:py-32 relative overflow-hidden">
      {/* Background */}
      <div
        className="absolute inset-0"
        style={{ background: "linear-gradient(180deg, #f8faff 0%, #eef3ff 50%, #f8faff 100%)" }}
      />

      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16 md:mb-24">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-4 py-1.5 text-xs text-primary font-medium mb-5"
          >
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            How We Work
          </motion.div>
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-3xl md:text-5xl font-extrabold mb-5 tracking-tight"
          >
            Our Working{" "}
            <span
              style={{
                background: "linear-gradient(135deg, #0344A9, #0a52cc)",
                WebkitBackgroundClip: "text",
                WebkitTextFillColor: "transparent",
              }}
            >
              Process
            </span>
          </motion.h2>
          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.15 }}
            className="text-base md:text-lg text-muted-foreground"
          >
            A systematic, predictable approach to scaling your ecommerce brand safely.
          </motion.p>
        </div>

        {/* Desktop timeline */}
        <div className="hidden lg:block relative" ref={lineRef}>
          {/* Base line */}
          <div className="absolute top-[52px] left-[10%] right-[10%] h-0.5 bg-border" />
          {/* Animated fill */}
          <motion.div
            className="absolute top-[52px] left-[10%] h-0.5 rounded-full"
            initial={{ width: 0 }}
            animate={isInView ? { width: "80%" } : { width: 0 }}
            transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{ background: "linear-gradient(90deg, #0344A9, #7C3AED, #059669, #F9C435, #0344A9)" }}
          />

          {/* Travelling dot */}
          <motion.div
            className="absolute top-[44px] w-4 h-4 rounded-full"
            initial={{ left: "10%" }}
            animate={isInView ? { left: "90%" } : { left: "10%" }}
            transition={{ duration: 1.8, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
            style={{
              background: "radial-gradient(circle, #F9C435, #0344A9)",
              boxShadow: "0 0 12px rgba(249,196,53,0.8)",
            }}
          />

          <div className="grid grid-cols-5 gap-4 relative z-10">
            {steps.map((step, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.15 + 0.3, duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                className="flex flex-col items-center text-center group"
              >
                {/* Step circle */}
                <motion.div
                  whileHover={{ scale: 1.12 }}
                  className="relative w-[104px] h-[104px] flex items-center justify-center mb-6"
                >
                  {/* Glow ring */}
                  <motion.div
                    className="absolute inset-0 rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    style={{
                      boxShadow: `0 0 0 8px ${step.color}20, 0 0 0 16px ${step.color}10`,
                    }}
                  />
                  <div
                    className="w-[72px] h-[72px] rounded-full flex items-center justify-center font-extrabold text-xl shadow-lg transition-shadow duration-300 group-hover:shadow-xl"
                    style={{
                      background: `linear-gradient(135deg, ${step.color}15, ${step.color}05)`,
                      border: `2.5px solid ${step.color}`,
                      color: step.color,
                    }}
                  >
                    {step.num}
                  </div>
                </motion.div>

                <h3 className="text-lg font-bold mb-2 text-foreground">{step.title}</h3>
                <p className="text-sm text-muted-foreground leading-relaxed">{step.desc}</p>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Mobile — vertical timeline */}
        <div className="lg:hidden space-y-0">
          {steps.map((step, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: i * 0.1, duration: 0.5 }}
              className="flex gap-5 relative"
            >
              {/* Vertical line */}
              {i < steps.length - 1 && (
                <div
                  className="absolute left-[22px] top-[52px] w-0.5 h-full"
                  style={{ background: `linear-gradient(180deg, ${step.color}60, ${steps[i + 1].color}60)` }}
                />
              )}

              {/* Circle */}
              <div
                className="flex-shrink-0 w-11 h-11 rounded-full flex items-center justify-center font-extrabold text-sm z-10 mb-8"
                style={{
                  background: `${step.color}15`,
                  border: `2px solid ${step.color}`,
                  color: step.color,
                }}
              >
                {step.num}
              </div>

              <div className="pt-2 pb-8">
                <h3 className="text-base font-bold text-foreground mb-1">{step.title}</h3>
                <p className="text-sm text-muted-foreground">{step.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
