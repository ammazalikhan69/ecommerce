import { useEffect, useRef, useState } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { FaAmazon, FaArrowRight, FaChartLine, FaBox } from "react-icons/fa";
import { SiWalmart, SiTiktok, SiEbay } from "react-icons/si";

gsap.registerPlugin(ScrollTrigger);

const marketplaces = [
  {
    id: "amazon",
    name: "Amazon",
    tagline: "The World's Largest Marketplace",
    icon: <FaAmazon className="text-4xl" />,
    color: "#FF9900",
    dark: false,
    bg: "linear-gradient(135deg, #fff8ee 0%, #fff3dc 100%)",
    border: "rgba(255,153,0,0.25)",
    accentBg: "rgba(255,153,0,0.1)",
    stats: [
      { label: "Revenue Growth", value: "+340%" },
      { label: "ACOS Reduction", value: "−45%" },
      { label: "Rank", value: "Top 3" },
    ],
    services: ["Account Management", "PPC Campaigns", "Listing SEO", "FBA Logistics"],
    regions: ["🇺🇸 USA", "🇦🇪 UAE", "🇸🇦 KSA", "🇦🇺 AUS"],
  },
  {
    id: "walmart",
    name: "Walmart",
    tagline: "America's Retail Giant",
    icon: <SiWalmart className="text-4xl" />,
    color: "#0071CE",
    dark: false,
    bg: "linear-gradient(135deg, #eef6ff 0%, #ddeeff 100%)",
    border: "rgba(0,113,206,0.2)",
    accentBg: "rgba(0,113,206,0.08)",
    stats: [
      { label: "Sales Growth", value: "+280%" },
      { label: "Buy Box Rate", value: "94%" },
      { label: "Review Score", value: "4.8★" },
    ],
    services: ["Seller Setup", "Inventory Sync", "Ad Campaigns", "Content Optimization"],
    regions: ["🇺🇸 USA", "🇨🇦 Canada"],
  },
  {
    id: "tiktok",
    name: "TikTok Shop",
    tagline: "Social Commerce Revolution",
    icon: <SiTiktok className="text-4xl" />,
    color: "#fe2c55",
    dark: true,
    bg: "linear-gradient(135deg, #0d0d0d 0%, #1a0a14 100%)",
    border: "rgba(254,44,85,0.3)",
    accentBg: "rgba(254,44,85,0.12)",
    stats: [
      { label: "Viral Reach", value: "10M+" },
      { label: "Conversion Rate", value: "8.3%" },
      { label: "GMV Growth", value: "+520%" },
    ],
    services: ["Shop Setup", "Creator Partnerships", "Live Selling", "Content Strategy"],
    regions: ["🇺🇸 USA", "🇬🇧 UK", "🌏 SEA"],
  },
  {
    id: "ebay",
    name: "eBay",
    tagline: "Global Selling Made Simple",
    icon: <SiEbay className="text-4xl" />,
    color: "#E53238",
    dark: false,
    bg: "linear-gradient(135deg, #fff2f2 0%, #ffe8e9 100%)",
    border: "rgba(229,50,56,0.2)",
    accentBg: "rgba(229,50,56,0.07)",
    stats: [
      { label: "Sell-Through Rate", value: "92%" },
      { label: "Feedback Score", value: "100%" },
      { label: "Monthly Revenue", value: "$85K+" },
    ],
    services: ["Store Management", "Listing Creation", "Promoted Listings", "Shipping Solutions"],
    regions: ["🌍 Global", "🇺🇸 USA", "🇬🇧 UK", "🇦🇺 AUS"],
  },
  {
    id: "logistics",
    name: "Global Logistics",
    tagline: "3PL & Fulfillment Networks",
    icon: <FaBox className="text-4xl" />,
    color: "#0344A9",
    dark: true,
    bg: "linear-gradient(135deg, #020c24 0%, #061230 100%)",
    border: "rgba(3,68,169,0.4)",
    accentBg: "rgba(3,68,169,0.15)",
    stats: [
      { label: "Countries Served", value: "15+" },
      { label: "Fulfillment Speed", value: "48hr" },
      { label: "Client Savings", value: "35%" },
    ],
    services: ["Italy 3PL", "UAE 3PL", "FBA Prep", "Returns Processing"],
    regions: ["🇮🇹 Italy", "🇦🇪 UAE", "🇵🇰 Pakistan", "🇺🇸 USA"],
  },
];

export default function HorizontalMarketplace() {
  const sectionRef = useRef<HTMLDivElement>(null);
  const scrollRef = useRef<HTMLDivElement>(null);
  const progressRef = useRef<HTMLDivElement>(null);
  const progressDotRef = useRef<HTMLDivElement>(null);
  const [activeIndex, setActiveIndex] = useState(0);

  // Drive progress bar from native scroll position — no GSAP involvement
  useEffect(() => {
    const el = scrollRef.current;
    if (!el) return;

    const onScroll = () => {
      const max = el.scrollWidth - el.clientWidth;
      if (max <= 0) return;
      const p = el.scrollLeft / max;
      if (progressRef.current) progressRef.current.style.width = `${p * 100}%`;
      if (progressDotRef.current) progressDotRef.current.style.left = `${p * 100}%`;
      const idx = Math.round(p * (marketplaces.length - 1));
      setActiveIndex(idx);
    };

    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  // Fade-in cards as the section scrolls into view (viewport animation only — no pin)
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    const ctx = gsap.context(() => {
      gsap.from(".hmp-card", {
        opacity: 0,
        y: 40,
        duration: 0.6,
        ease: "power3.out",
        stagger: 0.1,
        scrollTrigger: {
          trigger: sectionRef.current,
          start: "top 80%",
          toggleActions: "play none none none",
        },
      });
    }, sectionRef);

    return () => ctx.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative py-16 md:py-24"
      style={{ background: "linear-gradient(180deg, #eef3ff 0%, #f8faff 50%, #f0f4ff 100%)" }}
    >
      {/* Header */}
      <div className="px-6 md:px-12 mb-8">
        <div className="flex items-end justify-between">
          <div>
            <div className="inline-flex items-center gap-2 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs text-primary font-medium mb-3">
              <span className="w-1.5 h-1.5 rounded-full bg-primary" />
              Marketplace Expertise
            </div>
            <h2 className="text-3xl md:text-5xl font-extrabold text-foreground">
              Dominate Every{" "}
              <span
                style={{
                  background: "linear-gradient(135deg, #0344A9, #0a52cc)",
                  WebkitBackgroundClip: "text",
                  WebkitTextFillColor: "transparent",
                  backgroundClip: "text",
                }}
              >
                Marketplace
              </span>
            </h2>
            <p className="text-muted-foreground mt-2 max-w-lg">
              End-to-end account management across every major ecommerce platform.
            </p>
          </div>

          {/* Step indicators — desktop */}
          <div className="hidden md:flex items-center gap-2 pb-1">
            {marketplaces.map((mp, i) => (
              <button
                key={mp.id}
                onClick={() => {
                  const el = scrollRef.current;
                  if (!el) return;
                  const cardWidth = el.scrollWidth / (marketplaces.length + 1);
                  el.scrollTo({ left: cardWidth * i, behavior: "smooth" });
                }}
                className="transition-all duration-300"
                style={{
                  width: i === activeIndex ? 28 : 10,
                  height: 8,
                  borderRadius: 4,
                  background: i === activeIndex ? mp.color : "rgba(0,0,0,0.12)",
                }}
                aria-label={mp.name}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Native horizontal scroll container — no JS scroll hijacking */}
      <div
        ref={scrollRef}
        className="flex gap-4 md:gap-6 overflow-x-auto px-6 md:px-12 pb-6"
        style={{
          scrollSnapType: "x mandatory",
          scrollbarWidth: "none",
          msOverflowStyle: "none",
          WebkitOverflowScrolling: "touch",
        }}
      >
        {marketplaces.map((mp) => {
          const textColor = mp.dark ? "rgba(255,255,255,0.9)" : "var(--color-foreground)";
          const subColor = mp.dark ? "rgba(255,255,255,0.5)" : "var(--color-muted-foreground)";

          return (
            <div
              key={mp.id}
              className="hmp-card flex-shrink-0 w-[300px] md:w-[380px]"
              style={{ scrollSnapAlign: "start" }}
            >
              <div
                className="group block h-full rounded-3xl p-6 md:p-8 flex flex-col transition-all duration-300 hover:shadow-2xl hover:-translate-y-1 cursor-pointer"
                style={{
                  background: mp.bg,
                  border: `1.5px solid ${mp.border}`,
                  minHeight: 520,
                }}
                onClick={() => window.location.href = `/services/${mp.id === "logistics" ? "italy-3pl" : mp.id}`}
              >
                {/* Icon + name */}
                <div className="mb-5">
                  <div
                    className="w-16 h-16 rounded-2xl flex items-center justify-center mb-4 transition-transform duration-300 group-hover:scale-110"
                    style={{ background: mp.accentBg, border: `1.5px solid ${mp.border}` }}
                  >
                    <span style={{ color: mp.color }}>{mp.icon}</span>
                  </div>
                  <h3 className="text-2xl font-bold" style={{ color: textColor }}>{mp.name}</h3>
                  <p className="text-sm mt-1" style={{ color: subColor }}>{mp.tagline}</p>
                </div>

                {/* Stats */}
                <div className="grid grid-cols-3 gap-2 mb-5">
                  {mp.stats.map((stat) => (
                    <div
                      key={stat.label}
                      className="rounded-xl p-3 text-center"
                      style={{ background: mp.accentBg, border: `1px solid ${mp.border}` }}
                    >
                      <div className="text-base md:text-lg font-extrabold" style={{ color: mp.color }}>
                        {stat.value}
                      </div>
                      <div className="text-[9px] md:text-[10px] leading-tight mt-1" style={{ color: subColor }}>
                        {stat.label}
                      </div>
                    </div>
                  ))}
                </div>

                {/* Services */}
                <div className="mb-5 flex-grow">
                  <div className="text-[10px] font-bold uppercase tracking-widest mb-3" style={{ color: subColor }}>
                    Services Included
                  </div>
                  <ul className="space-y-2">
                    {mp.services.map((svc) => (
                      <li key={svc} className="flex items-center text-sm" style={{ color: textColor }}>
                        <span className="w-1.5 h-1.5 rounded-full mr-2 flex-shrink-0" style={{ background: mp.color }} />
                        {svc}
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Regions */}
                <div className="flex flex-wrap gap-1.5 mb-5">
                  {mp.regions.map((region) => (
                    <span
                      key={region}
                      className="text-[10px] px-2 py-1 rounded-full"
                      style={{ background: mp.accentBg, border: `1px solid ${mp.border}`, color: textColor }}
                    >
                      {region}
                    </span>
                  ))}
                </div>

                {/* CTA */}
                <div
                  className="flex items-center gap-2 text-sm font-bold group-hover:gap-3 transition-all duration-300"
                  style={{ color: mp.color }}
                >
                  Learn More
                  <FaArrowRight className="transition-transform duration-300 group-hover:translate-x-1" />
                </div>
              </div>
            </div>
          );
        })}

        {/* Final CTA card */}
        <div className="flex-shrink-0 w-[280px] md:w-[340px]" style={{ scrollSnapAlign: "start" }}>
          <a
            href="https://wa.me/923173997115"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex flex-col items-center justify-center h-full rounded-3xl p-8 text-center transition-all duration-300 hover:-translate-y-1 hover:shadow-2xl"
            style={{
              background: "linear-gradient(135deg, #0344A9 0%, #020c24 100%)",
              border: "1.5px solid rgba(3,68,169,0.5)",
              minHeight: 520,
            }}
          >
            <div className="w-16 h-16 rounded-full flex items-center justify-center mx-auto mb-6"
              style={{ background: "rgba(249,196,53,0.15)", border: "1.5px solid rgba(249,196,53,0.3)" }}
            >
              <FaChartLine className="text-2xl text-white" />
            </div>
            <h3 className="text-xl font-bold text-white mb-3">Ready to Scale?</h3>
            <p className="text-white/60 text-sm mb-8">
              Start your ecommerce journey with a free strategy call.
            </p>
            <div className="inline-flex items-center gap-2 bg-white rounded-full px-5 py-2.5 text-primary text-sm font-bold transition-all duration-300 group-hover:gap-3">
              Get Started
              <FaArrowRight className="transition-transform group-hover:translate-x-1" />
            </div>
          </a>
        </div>

        {/* Right padding spacer */}
        <div className="flex-shrink-0 w-6 md:w-12" />
      </div>

      {/* Progress bar — driven by native scroll */}
      <div className="mx-6 md:mx-12 mt-4 h-0.5 bg-black/8 rounded-full overflow-visible relative">
        <div
          ref={progressRef}
          className="h-full rounded-full relative transition-none"
          style={{ background: "linear-gradient(90deg, #0344A9, #F9C435)", width: "0%" }}
        >
          <div
            ref={progressDotRef}
            className="absolute right-0 top-1/2 w-3 h-3 rounded-full -translate-y-1/2 translate-x-1/2"
            style={{ background: "#F9C435", boxShadow: "0 0 8px rgba(249,196,53,0.8)" }}
          />
        </div>
      </div>

      {/* Mobile hint */}
      <p className="text-center text-xs text-muted-foreground mt-4 md:hidden">
        ← Swipe to explore all marketplaces →
      </p>
    </section>
  );
}
