import { useEffect, useRef } from "react";
import { motion } from "framer-motion";
import gsap from "gsap";
import {
  FaWhatsapp, FaEnvelope, FaMapMarkerAlt,
  FaInstagram, FaFacebook, FaLinkedin, FaArrowRight
} from "react-icons/fa";
import AnimatedBackground from "../components/AnimatedBackground";

const contactMethods = [
  {
    icon: <FaWhatsapp className="text-2xl" />,
    label: "WhatsApp",
    value: "+92 317 3997115",
    href: "https://wa.me/923173997115",
    color: "#25D366",
    bg: "rgba(37,211,102,0.1)",
    cta: "Send Message",
  },
  {
    icon: <FaEnvelope className="text-2xl" />,
    label: "Email",
    value: "ecommercebyghulamrasool@gmail.com",
    href: "mailto:ecommercebyghulamrasool@gmail.com",
    color: "#0344A9",
    bg: "rgba(3,68,169,0.1)",
    cta: "Send Email",
  },
  {
    icon: <FaMapMarkerAlt className="text-2xl" />,
    label: "Location",
    value: "Qasimabad, Hyderabad, Sindh, Pakistan",
    href: null,
    color: "#F9C435",
    bg: "rgba(249,196,53,0.1)",
    cta: null,
  },
];

const topics = [
  "Amazon Account Management",
  "Walmart Management",
  "TikTok Shop Setup",
  "eBay Management",
  "PPC Campaign Management",
  "Brand Approval",
  "USA LLC Formation",
  "UK LTD Formation",
  "Italy 3PL",
  "UAE 3PL",
  "General Inquiry",
];

export default function ContactPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll(".word");
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.8, stagger: 0.07, ease: "power4.out", delay: 0.2 }
        );
      }
    });
    return () => ctx.revert();
  }, []);

  return (
    <div className="w-full">
      {/* Hero */}
      <section
        className="relative min-h-[60vh] flex items-end pb-20 pt-40 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #020818 0%, #0a1628 60%, #0c1f3d 100%)" }}
      >
        <AnimatedBackground variant="dark" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Get In Touch
          </div>
          <h1 ref={titleRef} className="text-4xl md:text-7xl font-bold text-white leading-[1.05] mb-6 max-w-4xl">
            {["Let's", "Build", "Your", "Empire"].map((word) => (
              <span key={word} className="overflow-hidden inline-block mr-[0.25em]">
                <span className="word inline-block" style={{ transform: "translateY(110%)" }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            Ready to take your ecommerce business to the next level? We're here to help.
            Reach out via WhatsApp for the fastest response.
          </p>
        </div>
      </section>

      {/* Contact Cards */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-16">
            {contactMethods.map((method, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
              >
                {method.href ? (
                  <a
                    href={method.href}
                    target={method.href.startsWith("http") ? "_blank" : undefined}
                    rel={method.href.startsWith("http") ? "noopener noreferrer" : undefined}
                    className="block group p-8 rounded-2xl border border-border hover:border-transparent hover:-translate-y-2 hover:shadow-2xl transition-all duration-300"
                    style={{ background: method.bg }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6 group-hover:scale-110 transition-transform"
                      style={{ background: `${method.color}20`, color: method.color }}
                    >
                      {method.icon}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {method.label}
                    </div>
                    <div className="font-bold text-foreground mb-4 break-all">{method.value}</div>
                    {method.cta && (
                      <div
                        className="flex items-center gap-2 text-sm font-semibold group-hover:gap-3 transition-all"
                        style={{ color: method.color }}
                      >
                        {method.cta}
                        <FaArrowRight className="transition-transform group-hover:translate-x-1" />
                      </div>
                    )}
                  </a>
                ) : (
                  <div
                    className="p-8 rounded-2xl border border-border"
                    style={{ background: method.bg }}
                  >
                    <div
                      className="w-14 h-14 rounded-2xl flex items-center justify-center mb-6"
                      style={{ background: `${method.color}20`, color: method.color }}
                    >
                      {method.icon}
                    </div>
                    <div className="text-xs text-muted-foreground uppercase tracking-wider mb-1">
                      {method.label}
                    </div>
                    <div className="font-bold text-foreground">{method.value}</div>
                  </div>
                )}
              </motion.div>
            ))}
          </div>

          {/* Topics grid */}
          <div className="grid lg:grid-cols-2 gap-16 items-start">
            <div>
              <h2 className="text-2xl md:text-3xl font-bold mb-6">What Can We Help You With?</h2>
              <div className="flex flex-wrap gap-3">
                {topics.map((topic) => (
                  <a
                    key={topic}
                    href="https://wa.me/923173997115"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="group inline-flex items-center gap-2 px-4 py-2 rounded-full border border-border text-sm text-foreground hover:border-primary hover:text-primary hover:bg-primary/5 transition-all duration-200"
                  >
                    {topic}
                    <FaArrowRight className="w-3 h-3 opacity-0 group-hover:opacity-100 transition-all group-hover:translate-x-0.5" />
                  </a>
                ))}
              </div>
            </div>

            <div className="space-y-6">
              <h2 className="text-2xl md:text-3xl font-bold">Find Us Online</h2>
              <div className="flex flex-col gap-3">
                {[
                  {
                    icon: <FaInstagram className="text-xl" />,
                    label: "Instagram",
                    href: "https://www.instagram.com/ecommercebyghulamrasool",
                    color: "#E1306C",
                  },
                  {
                    icon: <FaFacebook className="text-xl" />,
                    label: "Facebook",
                    href: "https://www.facebook.com/ecommercebyghulamrasool",
                    color: "#1877F2",
                  },
                  {
                    icon: <FaLinkedin className="text-xl" />,
                    label: "LinkedIn",
                    href: "https://www.linkedin.com/company/sterling-commerce/",
                    color: "#0A66C2",
                  },
                ].map((social, i) => (
                  <motion.a
                    key={social.label}
                    href={social.href}
                    target="_blank"
                    rel="noopener noreferrer"
                    initial={{ opacity: 0, x: 20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="group flex items-center gap-4 p-4 rounded-xl border border-border hover:border-transparent hover:-translate-y-0.5 hover:shadow-lg transition-all duration-200"
                    style={{ background: `${social.color}08` }}
                  >
                    <div
                      className="w-10 h-10 rounded-xl flex items-center justify-center group-hover:scale-110 transition-transform"
                      style={{ background: `${social.color}20`, color: social.color }}
                    >
                      {social.icon}
                    </div>
                    <span className="font-medium">{social.label}</span>
                    <FaArrowRight
                      className="ml-auto text-muted-foreground group-hover:translate-x-1 transition-transform"
                      style={{ color: social.color }}
                    />
                  </motion.a>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="py-20 relative overflow-hidden" style={{ background: "linear-gradient(135deg, #0344A9 0%, #0a1628 100%)" }}>
        <div className="absolute top-0 right-0 w-96 h-96 bg-accent/20 rounded-full blur-[100px] -translate-y-1/2 translate-x-1/3" />
        <div className="container mx-auto px-6 md:px-12 relative z-10 text-center">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            The Fastest Way to Reach Us
          </h2>
          <p className="text-lg text-white/70 mb-10 max-w-xl mx-auto">
            Message us on WhatsApp for instant responses. We typically reply within minutes.
          </p>
          <a
            href="https://wa.me/923173997115"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-base font-bold text-primary shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaWhatsapp className="text-xl text-green-500" />
            Open WhatsApp Now
          </a>
        </div>
      </section>
    </div>
  );
}
