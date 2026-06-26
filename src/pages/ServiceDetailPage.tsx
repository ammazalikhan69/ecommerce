import { useEffect, useRef } from "react";
import { useParams, Link } from "react-router-dom";
import { motion } from "framer-motion";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import {
  FaCheckCircle, FaArrowRight, FaWhatsapp,
  FaAmazon, FaTiktok, FaEbay, FaBoxOpen,
  FaGlobeAmericas, FaChartBar, FaFileSignature,
  FaShieldAlt, FaBuilding
} from "react-icons/fa";
import { SiWalmart } from "react-icons/si";
import AnimatedBackground from "../components/AnimatedBackground";
import FinalCTA from "../components/FinalCTA";
import NotFound from "./not-found";

gsap.registerPlugin(ScrollTrigger);

const serviceData: Record<string, {
  title: string;
  subtitle: string;
  tagline: string;
  icon: React.ReactNode;
  color: string;
  heroGradient: string;
  features: string[];
  benefits: { title: string; desc: string }[];
  stats: { value: string; label: string }[];
  process: { step: string; title: string; desc: string }[];
  regions?: string[];
  whatsappMsg: string;
}> = {
  amazon: {
    title: "Amazon Account Management",
    subtitle: "End-to-End Amazon Growth",
    tagline: "From listing to logistics — we manage every aspect of your Amazon business so you can focus on scaling.",
    icon: <FaAmazon className="text-5xl" />,
    color: "#FF9900",
    heroGradient: "linear-gradient(135deg, #1a0a00 0%, #2d1600 60%, #1a0a00 100%)",
    features: [
      "Store Management & A-Z Handling",
      "Advanced Listing Optimization & SEO",
      "Inventory Management & FBA Logistics",
      "Amazon PPC Campaigns",
      "Brand Registry & IP Protection",
      "Account Health Monitoring",
      "Competitor Analysis & Repricing",
      "In-depth Analytics & Reporting",
    ],
    benefits: [
      { title: "Multi-Marketplace", desc: "We operate on Amazon USA, UAE, Saudi Arabia, and Australia." },
      { title: "FBA Expertise", desc: "Full FBA setup, prep, and logistics management included." },
      { title: "PPC Optimized", desc: "Every ad dollar optimized for maximum ACOS reduction." },
      { title: "24/7 Monitoring", desc: "Account health and listing rankings monitored around the clock." },
    ],
    stats: [
      { value: "+340%", label: "Average Revenue Growth" },
      { value: "−45%", label: "ACOS Reduction" },
      { value: "Top 3", label: "Average Ranking" },
      { value: "500+", label: "Clients Served" },
    ],
    process: [
      { step: "01", title: "Account Audit", desc: "We conduct a full audit of your current Amazon account to identify opportunities." },
      { step: "02", title: "Strategy Development", desc: "Custom growth roadmap for your specific niche and marketplace." },
      { step: "03", title: "Optimization", desc: "Listings, keywords, images, and pricing all optimized for conversion." },
      { step: "04", title: "PPC Launch", desc: "Data-driven ad campaigns launched and monitored continuously." },
      { step: "05", title: "Scale & Report", desc: "Ongoing growth with detailed monthly performance reports." },
    ],
    regions: ["🇺🇸 USA", "🇦🇪 UAE", "🇸🇦 Saudi Arabia", "🇦🇺 Australia"],
    whatsappMsg: "Hi! I'm interested in Amazon Account Management services.",
  },
  walmart: {
    title: "Walmart Account Management",
    subtitle: "Dominate Walmart Marketplace",
    tagline: "Tap into Walmart's 120M+ monthly visitors with expert account management and optimization.",
    icon: <SiWalmart className="text-5xl" />,
    color: "#0071CE",
    heroGradient: "linear-gradient(135deg, #000a1a 0%, #001f4a 60%, #000a1a 100%)",
    features: [
      "Walmart Seller Center Setup & Management",
      "Product Listing & Content Optimization",
      "Walmart Connect Advertising (PPC)",
      "Inventory & Pricing Management",
      "Buy Box Optimization",
      "Return & Dispute Management",
      "Performance Analytics & Reporting",
      "Customer Review Management",
    ],
    benefits: [
      { title: "Buy Box Mastery", desc: "We optimize pricing and metrics to dominate the Buy Box." },
      { title: "WFS Setup", desc: "Walmart Fulfillment Services setup and ongoing management." },
      { title: "Ad Campaigns", desc: "Walmart Connect advertising for maximum product visibility." },
      { title: "Compliance", desc: "Ensuring your account stays in good standing at all times." },
    ],
    stats: [
      { value: "+280%", label: "Sales Growth" },
      { value: "94%", label: "Buy Box Rate" },
      { value: "4.8★", label: "Average Rating" },
      { value: "120M+", label: "Monthly Visitors" },
    ],
    process: [
      { step: "01", title: "Account Setup", desc: "Full Walmart Seller account setup or takeover and audit." },
      { step: "02", title: "Listing Optimization", desc: "Product titles, descriptions, and images optimized for Walmart SEO." },
      { step: "03", title: "Advertising", desc: "Sponsored Products and Display campaigns for maximum reach." },
      { step: "04", title: "Inventory Sync", desc: "Real-time inventory management to prevent stockouts." },
      { step: "05", title: "Growth Reporting", desc: "Weekly performance dashboards and monthly strategy reviews." },
    ],
    regions: ["🇺🇸 USA", "🇨🇦 Canada"],
    whatsappMsg: "Hi! I'm interested in Walmart Account Management services.",
  },
  tiktok: {
    title: "TikTok Shop Management",
    subtitle: "Social Commerce at Scale",
    tagline: "Harness the viral power of TikTok Shop to drive explosive sales through content-driven commerce.",
    icon: <FaTiktok className="text-5xl" />,
    color: "#010101",
    heroGradient: "linear-gradient(135deg, #000000 0%, #0a0a0a 60%, #1a0020 100%)",
    features: [
      "TikTok Shop Account Setup & Management",
      "Product Listing & Catalogue Management",
      "Creator Affiliate Program Setup",
      "Live Shopping Events Management",
      "TikTok Ads & Spark Ads",
      "Content Strategy & Video Briefs",
      "Influencer Outreach & Collaboration",
      "Order & Fulfillment Management",
    ],
    benefits: [
      { title: "Viral Content Strategy", desc: "We develop video hooks and content briefs proven to go viral." },
      { title: "Creator Network", desc: "Access to our network of 1000+ TikTok creators and affiliates." },
      { title: "Live Shopping", desc: "Professional live streaming events that drive real-time conversions." },
      { title: "Ads Management", desc: "TikTok for Business ads optimized for ROAS and GMV growth." },
    ],
    stats: [
      { value: "+520%", label: "GMV Growth" },
      { value: "8.3%", label: "Conversion Rate" },
      { value: "10M+", label: "Viral Reach" },
      { value: "1000+", label: "Creator Partners" },
    ],
    process: [
      { step: "01", title: "Shop Setup", desc: "TikTok Shop account creation, verification, and catalogue upload." },
      { step: "02", title: "Creator Recruiting", desc: "We recruit relevant creators for your niche from our affiliate network." },
      { step: "03", title: "Content Planning", desc: "Monthly content calendar with video hooks and campaign themes." },
      { step: "04", title: "Live Events", desc: "Scheduled live shopping events with professional management." },
      { step: "05", title: "Scale", desc: "Continuous optimization based on GMV data and creator performance." },
    ],
    regions: ["🇺🇸 USA", "🇬🇧 UK", "🇸🇬 Singapore", "🇹🇭 Thailand"],
    whatsappMsg: "Hi! I'm interested in TikTok Shop Management services.",
  },
  ebay: {
    title: "eBay Account Management",
    subtitle: "Global eBay Growth",
    tagline: "Scale your eBay presence with expert management across the world's premier online marketplace.",
    icon: <FaEbay className="text-5xl" />,
    color: "#E53238",
    heroGradient: "linear-gradient(135deg, #1a0000 0%, #2d0000 60%, #1a0000 100%)",
    features: [
      "eBay Store Setup & Management",
      "Listing Creation & SEO Optimization",
      "Promoted Listings & Advertising",
      "Pricing Strategy & Competitor Monitoring",
      "Feedback & Reputation Management",
      "Returns & Dispute Resolution",
      "Multi-country eBay Management",
      "Shipping & Logistics Coordination",
    ],
    benefits: [
      { title: "Global Reach", desc: "We manage eBay accounts across USA, UK, Australia, and more." },
      { title: "100% Feedback", desc: "Our reputation management keeps your feedback score perfect." },
      { title: "Promoted Listings", desc: "eBay advertising campaigns optimized for maximum visibility." },
      { title: "Competitive Pricing", desc: "Dynamic pricing strategies to win sales at optimal margins." },
    ],
    stats: [
      { value: "92%", label: "Sell-Through Rate" },
      { value: "100%", label: "Positive Feedback" },
      { value: "$85K+", label: "Monthly Revenue" },
      { value: "15+", label: "Countries" },
    ],
    process: [
      { step: "01", title: "Store Audit", desc: "Full audit of existing eBay store or setup of new seller account." },
      { step: "02", title: "Listing Optimization", desc: "SEO-driven listing creation with optimized titles and descriptions." },
      { step: "03", title: "Promoted Listings", desc: "eBay advertising campaigns launched for maximum visibility." },
      { step: "04", title: "Pricing & Repricing", desc: "Dynamic pricing tools to stay competitive 24/7." },
      { step: "05", title: "Growth Management", desc: "Continuous monitoring and expansion to new eBay markets." },
    ],
    regions: ["🌍 Global", "🇺🇸 USA", "🇬🇧 UK", "🇦🇺 Australia"],
    whatsappMsg: "Hi! I'm interested in eBay Account Management services.",
  },
  ppc: {
    title: "PPC Management",
    subtitle: "Data-Driven Advertising",
    tagline: "Transform your ad spend into profitable revenue with our proven PPC strategies across all marketplaces.",
    icon: <FaChartBar className="text-5xl" />,
    color: "#0344A9",
    heroGradient: "linear-gradient(135deg, #020818 0%, #0a1628 60%, #0c1f3d 100%)",
    features: [
      "Amazon Sponsored Products & Brands",
      "Amazon DSP (Demand-Side Platform)",
      "Walmart Connect Advertising",
      "TikTok for Business Ads",
      "Keyword Research & Negative Keywords",
      "Bid Optimization & Budget Management",
      "A/B Testing for Ad Creatives",
      "Weekly Performance Reports",
    ],
    benefits: [
      { title: "ACOS Optimization", desc: "We systematically reduce your ACOS while maintaining sales velocity." },
      { title: "Full-Funnel", desc: "Top-of-funnel awareness to bottom-of-funnel conversion campaigns." },
      { title: "Data Analytics", desc: "Deep data analysis to find the highest-converting keywords." },
      { title: "ROI Focus", desc: "Every campaign built around your target ROAS and profitability goals." },
    ],
    stats: [
      { value: "4.2x", label: "Average ROAS" },
      { value: "−45%", label: "ACOS Reduction" },
      { value: "+180%", label: "Organic Rank Boost" },
      { value: "$2M+", label: "Ad Spend Managed" },
    ],
    process: [
      { step: "01", title: "Account Audit", desc: "Deep audit of existing campaigns to identify waste and opportunity." },
      { step: "02", title: "Keyword Research", desc: "Comprehensive keyword mining using multiple research tools." },
      { step: "03", title: "Campaign Build", desc: "Structured campaigns: exact, phrase, broad, auto, and branded." },
      { step: "04", title: "Optimization", desc: "Daily bid adjustments and weekly keyword harvesting cycles." },
      { step: "05", title: "Scaling", desc: "Aggressive scaling of winners and elimination of underperformers." },
    ],
    whatsappMsg: "Hi! I'm interested in PPC Management services.",
  },
  "brand-approval": {
    title: "Brand Approval",
    subtitle: "Navigate Ungating With Confidence",
    tagline: "Get your brand approved on Amazon, Walmart, and other restricted platforms with our expert compliance team.",
    icon: <FaShieldAlt className="text-5xl" />,
    color: "#7C3AED",
    heroGradient: "linear-gradient(135deg, #0d0518 0%, #1a0a2e 60%, #0d0518 100%)",
    features: [
      "Amazon Brand Registry Application",
      "Category & Brand Ungating",
      "IP Accelerator Program Support",
      "Walmart Brand Portal Setup",
      "Counterfeit & IP Infringement Removal",
      "Trademark & Patent Guidance",
      "Documentation & Compliance Support",
      "Review Management & Protection",
    ],
    benefits: [
      { title: "High Success Rate", desc: "Our documentation approach has a 95%+ approval success rate." },
      { title: "Fast Processing", desc: "We expedite the approval process with proper documentation." },
      { title: "Full Support", desc: "Guidance from application to approval, every step of the way." },
      { title: "IP Protection", desc: "Ongoing monitoring and enforcement of your brand's intellectual property." },
    ],
    stats: [
      { value: "95%+", label: "Approval Rate" },
      { value: "200+", label: "Brands Approved" },
      { value: "14 days", label: "Average Timeline" },
      { value: "50+", label: "Categories Unlocked" },
    ],
    process: [
      { step: "01", title: "Brand Assessment", desc: "Review of your brand's trademark status and eligibility." },
      { step: "02", title: "Documentation", desc: "We prepare all required invoices, documents, and proof of authenticity." },
      { step: "03", title: "Application", desc: "Expert submission of Brand Registry or ungating application." },
      { step: "04", title: "Follow-Up", desc: "Active communication with marketplace support teams." },
      { step: "05", title: "Approval & Protection", desc: "Brand approved and ongoing IP monitoring established." },
    ],
    whatsappMsg: "Hi! I'm interested in Brand Approval services.",
  },
  "usa-llc": {
    title: "USA LLC Formation",
    subtitle: "Start Selling in America",
    tagline: "Get your US company set up fast with EIN, business banking, and everything you need to sell legally.",
    icon: <span className="text-5xl">🇺🇸</span>,
    color: "#0344A9",
    heroGradient: "linear-gradient(135deg, #0a0015 0%, #000a40 60%, #0a0015 100%)",
    features: [
      "LLC Articles of Organization Filing",
      "Employer Identification Number (EIN)",
      "US Business Bank Account Setup",
      "Virtual US Business Address",
      "Amazon Seller Account Setup (USA)",
      "Registered Agent Service",
      "Operating Agreement Drafting",
      "Annual Report Filing Support",
    ],
    benefits: [
      { title: "Fast Formation", desc: "LLC formed in as little as 2-5 business days in most states." },
      { title: "Banking Access", desc: "We guide you through US business bank account opening remotely." },
      { title: "Sell Legally", desc: "Fully compliant US entity to sell on Amazon USA, Walmart, and more." },
      { title: "Tax Efficient", desc: "Optimal state selection for tax efficiency (Wyoming, Delaware, etc.)." },
    ],
    stats: [
      { value: "300+", label: "LLCs Formed" },
      { value: "2-5 days", label: "Formation Time" },
      { value: "50 States", label: "Coverage" },
      { value: "100%", label: "Success Rate" },
    ],
    process: [
      { step: "01", title: "State Selection", desc: "We advise on the best state for your LLC (Wyoming, Delaware, Florida)." },
      { step: "02", title: "Document Prep", desc: "All articles and operating agreements prepared professionally." },
      { step: "03", title: "Filing", desc: "We file directly with the Secretary of State on your behalf." },
      { step: "04", title: "EIN Application", desc: "Employer Identification Number obtained from the IRS." },
      { step: "05", title: "Banking & Setup", desc: "Bank account guidance and Amazon Seller account setup." },
    ],
    whatsappMsg: "Hi! I'm interested in USA LLC Formation services.",
  },
  "uk-ltd": {
    title: "UK LTD Formation",
    subtitle: "Enter the UK Market",
    tagline: "Establish your UK Limited Company quickly and start selling on Amazon UK, eBay UK, and beyond.",
    icon: <span className="text-5xl">🇬🇧</span>,
    color: "#012169",
    heroGradient: "linear-gradient(135deg, #000818 0%, #00082a 60%, #000818 100%)",
    features: [
      "Companies House Registration",
      "UK VAT Registration",
      "UK Business Bank Account",
      "Registered Office Address",
      "Director & Shareholder Setup",
      "Memorandum & Articles of Association",
      "Amazon UK Seller Account Setup",
      "Annual Filing Support",
    ],
    benefits: [
      { title: "24-Hour Formation", desc: "UK LTD companies can be incorporated within 24 hours." },
      { title: "VAT Registration", desc: "We handle UK VAT registration for marketplace compliance." },
      { title: "EU Access", desc: "UK company structure opens doors to EU marketplace expansion." },
      { title: "Fully Compliant", desc: "Fully Companies House and HMRC compliant structure." },
    ],
    stats: [
      { value: "150+", label: "LTDs Formed" },
      { value: "24hrs", label: "Formation Time" },
      { value: "£0", label: "Hidden Fees" },
      { value: "100%", label: "Compliance Rate" },
    ],
    process: [
      { step: "01", title: "Name Check", desc: "We verify your preferred company name availability with Companies House." },
      { step: "02", title: "Document Prep", desc: "Memorandum and Articles of Association prepared for filing." },
      { step: "03", title: "Incorporation", desc: "Filed with Companies House — typically approved within 24 hours." },
      { step: "04", title: "VAT & Tax", desc: "UK VAT registration and tax reference number obtained." },
      { step: "05", title: "Marketplace Ready", desc: "Amazon UK and eBay UK seller accounts set up and ready." },
    ],
    whatsappMsg: "Hi! I'm interested in UK LTD Formation services.",
  },
  "italy-3pl": {
    title: "Italy 3PL",
    subtitle: "European Fulfilment Hub",
    tagline: "Prep, store, and ship your Amazon FBA inventory from Italy with our professional 3PL facility.",
    icon: <span className="text-5xl">🇮🇹</span>,
    color: "#009246",
    heroGradient: "linear-gradient(135deg, #001a00 0%, #003300 60%, #001a00 100%)",
    features: [
      "Amazon FBA Prep & Labeling",
      "Inventory Storage & Management",
      "Returns Processing & Repackaging",
      "Quality Control & Inspection",
      "Pan-European FBA Support",
      "Forwarding to Amazon EU Warehouses",
      "Photography & Content Services",
      "Dangerous Goods Handling",
    ],
    benefits: [
      { title: "EU Compliance", desc: "All prep done to EU Amazon standards for seamless FBA delivery." },
      { title: "Fast Turnaround", desc: "24-48 hour prep turnaround on standard inventory." },
      { title: "Returns Handling", desc: "We inspect, repackage, and return items to sellable condition." },
      { title: "Competitive Rates", desc: "Transparent, affordable 3PL pricing with no hidden fees." },
    ],
    stats: [
      { value: "72hr", label: "Prep Turnaround" },
      { value: "99.8%", label: "Accuracy Rate" },
      { value: "50K+", label: "Units Processed" },
      { value: "7", label: "EU Countries Served" },
    ],
    process: [
      { step: "01", title: "Onboarding", desc: "Setup of your account and shipping address to our Italy facility." },
      { step: "02", title: "Inventory Receipt", desc: "Your products received, counted, and logged into our system." },
      { step: "03", title: "FBA Prep", desc: "Products labeled, bundled, and packaged to Amazon FBA standards." },
      { step: "04", title: "Quality Control", desc: "QC inspection before every shipment to Amazon warehouses." },
      { step: "05", title: "Forwarding", desc: "Shipments forwarded to Amazon EU fulfillment centers on schedule." },
    ],
    whatsappMsg: "Hi! I'm interested in Italy 3PL services.",
  },
  "uae-3pl": {
    title: "UAE 3PL",
    subtitle: "Middle East Fulfilment",
    tagline: "Fulfil orders for Amazon UAE, Noon, and regional customers from our UAE warehousing partner network.",
    icon: <span className="text-5xl">🇦🇪</span>,
    color: "#00732F",
    heroGradient: "linear-gradient(135deg, #001000 0%, #002800 60%, #001000 100%)",
    features: [
      "Noon FBN (Fulfilled by Noon) Prep",
      "Amazon UAE FBA Prep",
      "15 Days Free Storage for Noon",
      "Inventory Management System",
      "Quality Control & Inspection",
      "Returns Processing",
      "B2B & Wholesale Fulfillment",
      "Last-Mile Delivery Support",
    ],
    benefits: [
      { title: "15-Day Free Storage", desc: "Free storage for your first 15 days at our UAE facility for Noon sellers." },
      { title: "Dual Platform", desc: "We prep for both Amazon UAE and Noon from one facility." },
      { title: "GCC Access", desc: "Strategic location for reaching KSA, Kuwait, Bahrain, and Oman." },
      { title: "Customs Support", desc: "Import and customs clearance support for non-GCC sellers." },
    ],
    stats: [
      { value: "15 days", label: "Free Storage (Noon)" },
      { value: "48hr", label: "Prep Turnaround" },
      { value: "6", label: "GCC Countries" },
      { value: "2", label: "Platforms Supported" },
    ],
    process: [
      { step: "01", title: "Consultation", desc: "We assess your product category and marketplace requirements." },
      { step: "02", title: "Shipment Plan", desc: "Shipping plan created for Amazon UAE or Noon FBN." },
      { step: "03", title: "Receiving", desc: "Inventory received at our UAE facility and logged into WMS." },
      { step: "04", title: "Prep & Label", desc: "Products prepped to Noon or Amazon UAE standards." },
      { step: "05", title: "Forwarding", desc: "Same-day or next-day forwarding to marketplace warehouses." },
    ],
    whatsappMsg: "Hi! I'm interested in UAE 3PL services.",
  },
};

export default function ServiceDetailPage() {
  const { serviceId } = useParams<{ serviceId: string }>();
  const titleRef = useRef<HTMLHeadingElement>(null);
  const statsRef = useRef<HTMLDivElement>(null);

  const service = serviceId ? serviceData[serviceId] : null;

  useEffect(() => {
    if (!service) return;

    const ctx = gsap.context(() => {
      if (titleRef.current) {
        const words = titleRef.current.querySelectorAll(".word");
        gsap.fromTo(
          words,
          { y: "110%", opacity: 0 },
          { y: "0%", opacity: 1, duration: 0.8, stagger: 0.06, ease: "power4.out", delay: 0.2 }
        );
      }

      gsap.utils.toArray<HTMLElement>(".svc-reveal").forEach((el) => {
        gsap.fromTo(
          el,
          { opacity: 0, y: 40 },
          {
            opacity: 1,
            y: 0,
            duration: 0.6,
            ease: "power3.out",
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
          }
        );
      });

      if (statsRef.current) {
        const statItems = statsRef.current.querySelectorAll(".stat-item");
        gsap.fromTo(
          statItems,
          { opacity: 0, scale: 0.85 },
          {
            opacity: 1,
            scale: 1,
            duration: 0.5,
            stagger: 0.1,
            ease: "back.out(1.4)",
            scrollTrigger: {
              trigger: statsRef.current,
              start: "top 80%",
              toggleActions: "play none none none",
            },
          }
        );
      }
    });

    return () => ctx.revert();
  }, [service, serviceId]);

  if (!service) return <NotFound />;

  const waLink = `https://wa.me/923173997115?text=${encodeURIComponent(service.whatsappMsg)}`;

  return (
    <div className="w-full">
      {/* Hero */}
      <section
        className="relative min-h-[70vh] flex items-end pb-20 pt-40 overflow-hidden"
        style={{ background: service.heroGradient }}
      >
        <AnimatedBackground variant="dark" />

        <div className="container mx-auto px-6 md:px-12 relative z-10">
          <Link
            to="/services"
            className="inline-flex items-center gap-2 text-sm text-white/50 hover:text-white/80 transition-colors mb-8 group"
          >
            <FaArrowRight className="rotate-180 transition-transform group-hover:-translate-x-1" />
            All Services
          </Link>

          <div
            className="inline-flex items-center justify-center w-20 h-20 rounded-2xl mb-6"
            style={{ background: `${service.color}20`, border: `1px solid ${service.color}40` }}
          >
            <span style={{ color: service.color }}>{service.icon}</span>
          </div>

          <h1 ref={titleRef} className="text-4xl md:text-6xl lg:text-7xl font-bold text-white leading-[1.05] mb-6 max-w-4xl">
            {service.title.split(" ").map((word) => (
              <span key={word} className="overflow-hidden inline-block mr-[0.25em]">
                <span className="word inline-block" style={{ transform: "translateY(110%)" }}>
                  {word}
                </span>
              </span>
            ))}
          </h1>

          <p className="text-lg md:text-xl text-white/60 max-w-2xl leading-relaxed mb-8">
            {service.tagline}
          </p>

          {service.regions && (
            <div className="flex flex-wrap gap-3 mb-8">
              {service.regions.map((region) => (
                <span
                  key={region}
                  className="text-sm px-3 py-1.5 rounded-full text-white/70"
                  style={{ background: "rgba(255,255,255,0.1)", border: "1px solid rgba(255,255,255,0.15)" }}
                >
                  {region}
                </span>
              ))}
            </div>
          )}

          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-bold text-primary shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaWhatsapp className="text-green-500" />
            Get Started on WhatsApp
          </a>
        </div>
      </section>

      {/* Stats */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div ref={statsRef} className="grid grid-cols-2 md:grid-cols-4 gap-6">
            {service.stats.map((stat, i) => (
              <div
                key={i}
                className="stat-item text-center p-6 rounded-2xl border border-border"
              >
                <div
                  className="text-3xl md:text-4xl font-bold mb-2"
                  style={{ color: service.color }}
                >
                  {stat.value}
                </div>
                <div className="text-sm text-muted-foreground">{stat.label}</div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Features + Benefits */}
      <section className="py-20 bg-secondary/20">
        <div className="container mx-auto px-6 md:px-12">
          <div className="grid lg:grid-cols-2 gap-16">
            {/* Features */}
            <div className="svc-reveal">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 rounded-full" style={{ background: service.color }} />
                <h2 className="text-2xl font-bold">What's Included</h2>
              </div>
              <ul className="space-y-4">
                {service.features.map((feature, i) => (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.05 }}
                    className="flex items-center gap-3 text-foreground"
                  >
                    <FaCheckCircle style={{ color: service.color }} className="flex-shrink-0" />
                    {feature}
                  </motion.li>
                ))}
              </ul>
            </div>

            {/* Benefits */}
            <div className="svc-reveal">
              <div className="flex items-center gap-3 mb-8">
                <div className="w-1 h-8 rounded-full" style={{ background: service.color }} />
                <h2 className="text-2xl font-bold">Why It Works</h2>
              </div>
              <div className="grid grid-cols-1 gap-4">
                {service.benefits.map((benefit, i) => (
                  <motion.div
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.08 }}
                    className="p-5 rounded-2xl bg-white border border-border hover:border-opacity-50 hover:-translate-y-0.5 transition-all duration-200"
                    style={{ borderColor: `${service.color}30` }}
                  >
                    <h3 className="font-bold mb-1" style={{ color: service.color }}>
                      {benefit.title}
                    </h3>
                    <p className="text-sm text-muted-foreground">{benefit.desc}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Process */}
      <section className="py-20 bg-white">
        <div className="container mx-auto px-6 md:px-12">
          <div className="text-center mb-16 svc-reveal">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Our Process</h2>
            <p className="text-lg text-muted-foreground">
              A proven, systematic approach to growing your {service.title.toLowerCase()}.
            </p>
          </div>

          <div className="relative">
            <div className="hidden lg:block absolute top-8 left-0 right-0 h-px bg-border" />
            <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 lg:gap-4">
              {service.process.map((step, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 30 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.12, duration: 0.5 }}
                  className="flex flex-col items-center text-center relative"
                >
                  <div
                    className="w-16 h-16 rounded-full border-4 border-white flex items-center justify-center text-white font-bold text-sm mb-4 shadow-lg relative z-10"
                    style={{ background: service.color }}
                  >
                    {step.step}
                  </div>
                  <h3 className="font-bold mb-2">{step.title}</h3>
                  <p className="text-sm text-muted-foreground">{step.desc}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* CTA */}
      <section
        className="py-20 relative overflow-hidden text-center"
        style={{ background: service.heroGradient }}
      >
        <div className="absolute top-0 right-0 w-96 h-96 rounded-full blur-[120px] -translate-y-1/2"
          style={{ background: `${service.color}30` }}
        />
        <div className="container mx-auto px-6 relative z-10">
          <h2 className="text-3xl md:text-5xl font-bold text-white mb-6">
            Ready to Get Started?
          </h2>
          <p className="text-lg text-white/60 mb-10 max-w-xl mx-auto">
            Contact us on WhatsApp today and let's discuss your {service.title} strategy.
          </p>
          <a
            href={waLink}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-14 items-center gap-3 rounded-full bg-white px-8 text-base font-bold text-primary shadow-2xl hover:scale-105 transition-all duration-300"
          >
            <FaWhatsapp className="text-xl text-green-500" />
            Start on WhatsApp
          </a>
        </div>
      </section>
    </div>
  );
}
