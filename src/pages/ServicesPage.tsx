import { useEffect, useRef } from "react";
import { Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaAmazon, FaTiktok, FaEbay, FaBoxOpen, FaGlobeAmericas,
  FaChartBar, FaFileSignature, FaShippingFast, FaBriefcase, FaArrowRight
} from "react-icons/fa";
import { SiWalmart } from "react-icons/si";
import AnimatedBackground from "../components/AnimatedBackground";
import FinalCTA from "../components/FinalCTA";

gsap.registerPlugin(ScrollTrigger);

const serviceCategories = [
  {
    category: "Marketplace Management",
    color: "#0344A9",
    services: [
      {
        icon: <FaAmazon />, title: "Amazon Management", href: "/services/amazon",
        desc: "End-to-end Amazon Seller Central management across USA, UAE, KSA, and Australia.",
        featured: true,
      },
      {
        icon: <SiWalmart />, title: "Walmart Management", href: "/services/walmart",
        desc: "Tap into Walmart's massive growing audience with full account management.",
      },
      {
        icon: <FaTiktok />, title: "TikTok Shop", href: "/services/tiktok",
        desc: "Leverage social commerce for explosive viral sales growth.",
      },
      {
        icon: <FaEbay />, title: "eBay Management", href: "/services/ebay",
        desc: "Scale your global presence on the world's premier auction marketplace.",
      },
    ],
  },
  {
    category: "Advertising & Growth",
    color: "#F9C435",
    services: [
      {
        icon: <FaChartBar />, title: "PPC Management", href: "/services/ppc",
        desc: "Data-driven ad campaigns engineered for maximum ROI and ACOS reduction.",
        featured: true,
      },
      {
        icon: <FaFileSignature />, title: "Listing Optimization", href: "/services/amazon",
        desc: "SEO-optimized listings with keyword research that convert visitors to buyers.",
      },
      {
        icon: <FaFileSignature />, title: "Brand Approval", href: "/services/brand-approval",
        desc: "Navigate brand registry, ungating, and IP compliance with expert support.",
      },
    ],
  },
  {
    category: "Company Formation & Logistics",
    color: "#0344A9",
    services: [
      {
        icon: <FaGlobeAmericas />, title: "USA LLC Formation", href: "/services/usa-llc",
        flag: "🇺🇸",
        desc: "Complete US company registration with EIN, banking setup, and compliance.",
      },
      {
        icon: <FaGlobeAmericas />, title: "UK LTD Formation", href: "/services/uk-ltd",
        flag: "🇬🇧",
        desc: "Fast, affordable UK company registration for global ecommerce sellers.",
      },
      {
        icon: <FaBoxOpen />, title: "Italy 3PL", href: "/services/italy-3pl",
        flag: "🇮🇹",
        desc: "FBA prep, warehousing, and returns processing from Italy.",
      },
      {
        icon: <FaBoxOpen />, title: "UAE 3PL", href: "/services/uae-3pl",
        flag: "🇦🇪",
        desc: "Fulfillment solutions for Noon and Amazon UAE with 15-day free storage.",
      },
      {
        icon: <FaShippingFast />, title: "Global Shipping", href: "/services/amazon",
        desc: "Cost-effective international logistics routing across all major markets.",
      },
    ],
  },
];

export default function ServicesPage() {
  const titleRef = useRef<HTMLHeadingElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll(".word");
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.8, stagger: 0.06, ease: "power4.out", delay: 0.2 }
        );
      }

      gsap.utils.toArray<HTMLElement>(".svc-card").forEach((card, i) => {
        gsap.fromTo(
          card,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.5,
            ease: "power3.out",
            scrollTrigger: {
              trigger: card,
              start: "top 88%",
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
        className="relative min-h-[60vh] flex items-end pb-20 pt-40 overflow-hidden"
        style={{ background: "linear-gradient(135deg, #020818 0%, #0a1628 60%, #0c1f3d 100%)" }}
      >
        <AnimatedBackground variant="dark" />
        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <div className="inline-flex items-center gap-2 rounded-full border border-primary/30 bg-primary/10 px-4 py-1.5 text-sm text-primary mb-6">
            <span className="w-1.5 h-1.5 rounded-full bg-primary animate-pulse" />
            Full-Service Agency
          </div>
          <h1 ref={titleRef} className="text-4xl md:text-7xl font-bold text-white leading-[1.05] mb-6 max-w-4xl">
            {["Everything", "You", "Need", "to", "Scale"].map((word) => (
              <span key={word} className="overflow-hidden inline-block mr-[0.25em]">
                <span className="word inline-block" style={{ transform: "translateY(110%)" }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>
          <p className="text-lg text-white/60 max-w-2xl">
            From account management to global company formation and logistics — all under one roof.
          </p>
        </div>
      </section>

      {/* Services by Category */}
      {serviceCategories.map((cat, ci) => (
        <section
          key={cat.category}
          className={`py-20 ${ci % 2 === 0 ? "bg-white" : "bg-secondary/20"}`}
        >
          <div className="container mx-auto px-6 md:px-12">
            <div className="flex items-center gap-4 mb-12">
              <div className="w-1 h-10 rounded-full" style={{ background: cat.color }} />
              <h2 className="text-2xl md:text-3xl font-bold">{cat.category}</h2>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-5">
              {cat.services.map((svc, si) => (
                <Link
                  key={si}
                  to={svc.href}
                  className="svc-card group relative block p-6 rounded-2xl bg-white border border-border hover:border-primary/40 hover:-translate-y-1.5 hover:shadow-2xl hover:shadow-primary/10 transition-all duration-300 overflow-hidden"
                >
                  <div className="absolute inset-0 bg-gradient-to-br from-primary/0 to-primary/0 group-hover:from-primary/3 group-hover:to-transparent transition-all duration-500" />

                  {svc.featured && (
                    <div className="absolute top-4 right-4 bg-accent/20 text-accent-foreground text-[10px] font-bold px-2 py-1 rounded-full">
                      Popular
                    </div>
                  )}

                  <div
                    className="w-12 h-12 rounded-xl flex items-center justify-center text-xl mb-4 transition-all duration-300 group-hover:scale-110 group-hover:shadow-lg"
                    style={{
                      background: `${cat.color}15`,
                      color: cat.color,
                    }}
                  >
                    {svc.flag && <span className="mr-0.5 text-base">{svc.flag}</span>}
                    {svc.icon}
                  </div>

                  <h3 className="font-bold text-foreground mb-2 group-hover:text-primary transition-colors">
                    {svc.title}
                  </h3>
                  <p className="text-sm text-muted-foreground mb-4 leading-relaxed">{svc.desc}</p>

                  <div
                    className="flex items-center gap-1.5 text-sm font-semibold"
                    style={{ color: cat.color }}
                  >
                    Learn more
                    <FaArrowRight className="w-3 h-3 transition-transform duration-300 group-hover:translate-x-1.5" />
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      ))}

      <FinalCTA />
    </div>
  );
}
