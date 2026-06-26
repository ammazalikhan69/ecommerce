import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaUsers, FaCheckCircle, FaChartLine, FaHeadset,
  FaGlobe, FaAward, FaHandshake, FaBolt, FaWhatsapp
} from "react-icons/fa";
import AnimatedBackground from "../components/AnimatedBackground";
import FinalCTA from "../components/FinalCTA";

gsap.registerPlugin(ScrollTrigger);

const stats = [
  { icon: <FaUsers />, value: "500+", label: "Businesses Scaled", color: "#0344A9" },
  { icon: <FaCheckCircle />, value: "1000+", label: "Projects Completed", color: "#F9C435" },
  { icon: <FaChartLine />, value: "95%", label: "Client Satisfaction", color: "#0344A9" },
  { icon: <FaHeadset />, value: "24/7", label: "Support Available", color: "#F9C435" },
  { icon: <FaGlobe />, value: "15+", label: "Countries Served", color: "#0344A9" },
  { icon: <FaAward />, value: "7+", label: "Years Experience", color: "#F9C435" },
];

const values = [
  {
    icon: <FaHandshake className="text-3xl" />,
    title: "Integrity First",
    desc: "We treat your business like our own. Transparent reporting, honest communication, and real results.",
  },
  {
    icon: <FaBolt className="text-3xl" />,
    title: "Agile Execution",
    desc: "Fast response to market changes. We pivot strategies in real-time to protect and maximize your sales.",
  },
  {
    icon: <FaChartLine className="text-3xl" />,
    title: "Data-Driven Growth",
    desc: "Every decision backed by analytics. We use hard data to drive profitable, sustainable scaling.",
  },
  {
    icon: <FaGlobe className="text-3xl" />,
    title: "Global Perspective",
    desc: "Operating across 15+ countries, we bring international marketplace expertise to every client.",
  },
];

const journey = [
  { year: "2017", title: "Founded", desc: "Started with Amazon USA account management for first 10 clients." },
  { year: "2019", title: "Expanded", desc: "Added Walmart, eBay, and launched PPC management division." },
  { year: "2021", title: "Global Reach", desc: "Opened 3PL partnerships in Italy and UAE. 100+ active clients." },
  { year: "2023", title: "TikTok Era", desc: "First agency to integrate TikTok Shop management at scale." },
  { year: "2025", title: "500+ Clients", desc: "Scaled to 500+ businesses globally with a dedicated team." },
];

export default function AboutPage() {
  const heroRef = useRef<HTMLDivElement>(null);
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll(".word");
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          {
            y: "0%",
            opacity: 1,
            duration: 0.8,
            stagger: 0.07,
            ease: "power4.out",
            delay: 0.2,
          }
        );
      }

      gsap.utils.toArray<HTMLElement>(".about-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.7,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 85%",
              toggleActions: "play none none none",
            },
          }
        );
      });
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      {/* Hero */}
      <section
        ref={heroRef}
        className="relative min-h-[70vh] flex items-end pb-20 pt-40 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #020818 0%, #0a1628 60%, #0c1f3d 100%)" }}
      >
        <AnimatedBackground variant="dark" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Our Story
          </div>

          <h1 ref={titleRef} className="text-4xl md:text-7xl font-bold text-white leading-[1.05] mb-8 max-w-4xl overflow-hidden">
            {["Your", "Ecommerce", "Growth", "Partner"].map((word) => (
              <span key={word} className="overflow-hidden inline-block mr-[0.25em]">
                <span className="word inline-block" style={{ transform: "translateY(110%)" }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed">
            We build sustainable, high-revenue ecommerce empires. Our data-driven strategies
            and hands-on approach ensure your business scales safely across every marketplace.
          </p>
        </div>
      </section>

      {/* Stats Grid */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                className="about-reveal text-center p-6 rounded-2xl border border-border hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mx-auto mb-4 text-xl group-hover:scale-110 transition-transform"
                  style={{ background: `${stat.color}15`, color: stat.color }}
                >
                  {stat.icon}
                </div>
                <div className="text-2xl font-bold text-foreground mb-1">{stat.value}</div>
                <div className="text-xs text-muted-foreground">{stat.label}</div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Mission */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="about-reveal space-y-6">
              <div className="w-12 h-1 bg-primary" />
              <h2 className="text-3xl md:text-5xl font-bold leading-tight">
                We Don't Just
                <br />
                <span className="gradient-text">Manage Accounts</span>
                <br />
                We Build Empires
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Founded with a singular mission: to be the most trustworthy ecommerce partner for
                sellers worldwide. We've grown from a small Amazon agency to a full-spectrum
                ecommerce powerhouse operating across 15+ countries and 5 major marketplaces.
              </p>
              <ul className="space-y-3">
                {[
                  "End-to-end account management on all major platforms",
                  "International company formation (USA LLC, UK LTD)",
                  "Global logistics with Italy & UAE 3PL networks",
                  "Advanced PPC management with proven ROAS",
                  "Brand approvals and ungating expertise",
                ].map((item, i) => (
                  <li key={i} className="flex items-start gap-3 text-foreground">
                    <FaCheckCircle className="text-primary mt-0.5 flex-shrink-0" />
                    {item}
                  </li>
                ))}
              </ul>

              <a
                href="https://wa.me/923173997115"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-full bg-primary px-6 py-3 text-sm font-bold text-white shadow-lg shadow-primary/25 hover:bg-primary/90 hover:shadow-xl hover:-translate-y-0.5 transition-all"
              >
                <FaWhatsapp className="text-green-300" />
                Start Your Journey
              </a>
            </div>

            <div className="grid grid-cols-2 gap-4 about-reveal">
              {values.map((v, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, scale: 0.93 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1 }}
                  className="bg-white rounded-2xl p-6 border border-border hover:border-primary/30 hover:-translate-y-1 transition-all duration-300 group"
                >
                  <div className="text-primary mb-4 group-hover:scale-110 transition-transform">
                    {v.icon}
                  </div>
                  <h3 className="font-bold text-foreground mb-2">{v.title}</h3>
                  <p className="text-sm text-muted-foreground">{v.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Journey Timeline */}
      <section className="py-20 bg-white overflow-hidden">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 about-reveal">
            <h2 className="text-3xl md:text-5xl font-bold mb-4">Our Journey</h2>
            <p className="text-lg text-muted-foreground">
              From a single client to 500+ businesses scaled globally.
            </p>
          </div>

          <div className="relative">
            <div className="absolute left-6 md:left-1/2 top-0 bottom-0 w-px bg-border" />

            <div className="space-y-12">
              {journey.map((item, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.6, ease: "power3.out" }}
                  className={`relative flex flex-col md:flex-row items-start md:items-center gap-6 ${
                    i % 2 === 0 ? "md:flex-row" : "md:flex-row-reverse"
                  }`}
                >
                  <div
                    className={`flex-1 ${
                      i % 2 === 0 ? "md:text-right md:pr-12" : "md:text-left md:pl-12"
                    } pl-12 md:pl-0`}
                  >
                    <div className="text-xs font-mono text-primary/60 tracking-widest mb-1">
                      {item.year}
                    </div>
                    <h3 className="text-xl font-bold mb-2">{item.title}</h3>
                    <p className="text-muted-foreground">{item.desc}</p>
                  </div>

                  <div className="absolute left-4 md:left-1/2 md:-translate-x-1/2 w-5 h-5 rounded-full bg-primary border-4 border-white shadow-[0_0_0_2px_#0344A9] flex-shrink-0" />

                  <div className="flex-1 hidden md:block" />
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      <FinalCTA />
    </div>
  );
}
