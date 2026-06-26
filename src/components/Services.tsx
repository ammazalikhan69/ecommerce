import { motion } from "framer-motion";
import { FaAmazon, FaTiktok, FaEbay, FaBoxOpen, FaGlobeAmericas, FaChartBar, FaFileSignature, FaShippingFast, FaBriefcase, FaArrowRight } from "react-icons/fa";
import { SiWalmart } from "react-icons/si";
import { useInView } from "../hooks/useInView";

const services = [
  { icon: <FaAmazon />, title: "Amazon Account Management", desc: "End-to-end management of your Amazon Seller Central.", featured: true },
  { icon: <FaChartBar />, title: "Amazon PPC Management", desc: "Data-driven ad campaigns for maximum ROI.", featured: true },
  { icon: <FaBoxOpen />, title: "Amazon Product Research", desc: "Finding winning products with high demand.", featured: true },
  { icon: <FaFileSignature />, title: "Listing Optimization", desc: "SEO-optimized listings that convert visitors." },
  { icon: <FaBriefcase />, title: "Account Health Management", desc: "Keeping your seller metrics in perfect standing." },
  { icon: <FaEbay />, title: "eBay Account Management", desc: "Scale your presence on the global eBay marketplace." },
  { icon: <SiWalmart />, title: "Walmart Account Management", desc: "Tap into Walmart's massive growing audience." },
  { icon: <FaTiktok />, title: "TikTok Shop Management", desc: "Leverage social commerce for explosive sales." },
  { icon: <FaFileSignature />, title: "Brand Approval", desc: "Navigate brand registry and ungating easily." },
  { icon: <FaGlobeAmericas />, title: "USA LLC Formation", desc: "Complete business registration and EIN.", flag: "🇺🇸" },
  { icon: <FaGlobeAmericas />, title: "UK LTD Formation", desc: "Set up your UK corporate entity smoothly.", flag: "🇬🇧" },
  { icon: <FaBoxOpen />, title: "Italy 3PL", desc: "FBA prep and warehousing in Italy.", flag: "🇮🇹" },
  { icon: <FaBoxOpen />, title: "UAE 3PL", desc: "Fulfillment solutions for Noon and Amazon UAE.", flag: "🇦🇪" },
  { icon: <FaShippingFast />, title: "Amazon FBA", desc: "Complete FBA logistics handling." },
  { icon: <FaShippingFast />, title: "Noon FBN", desc: "Fulfilled by Noon management." },
  { icon: <FaBoxOpen />, title: "Warehouse Solutions", desc: "Global storage and prep services." },
  { icon: <FaShippingFast />, title: "Shipping Management", desc: "Cost-effective global logistics routing." },
  { icon: <FaBriefcase />, title: "Business Consultation", desc: "Expert guidance for scaling your operations." },
];

export default function Services() {
  const [titleRef, inView] = useInView<HTMLHeadingElement>({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="services" className="py-16 md:py-24 relative overflow-hidden bg-background mesh-gradient">
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="inline-flex items-center rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-sm text-primary mb-4"
          >
            Our Services
          </motion.div>
          <motion.h2 
            ref={titleRef}
            initial={{ opacity: 0, y: 20 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            className={`text-2xl md:text-5xl font-bold mb-6 title-underline ${inView ? 'in-view' : ''}`}
          >
            <span className="font-normal block text-xl md:text-3xl mb-2">Comprehensive</span>
            eCommerce Solutions
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2 }}
            className="text-lg text-muted-foreground"
          >
            From account management to global logistics, we provide everything needed to build, scale, and maintain a dominant eCommerce brand.
          </motion.p>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {services.map((service, i) => (
            <motion.a
              href="https://wa.me/923173997115"
              target="_blank"
              rel="noopener noreferrer"
              key={i}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: (i % 4) * 0.05, duration: 0.4 }}
              className="card-glow group block relative p-4 md:p-6 rounded-2xl bg-card border border-border transition-all duration-300 hover:-translate-y-1 overflow-hidden"
              style={{
                borderImage: "linear-gradient(to right, transparent, transparent) 1",
              }}
            >
              {/* Border Gradient overlay on hover */}
              <div className="absolute inset-0 rounded-2xl border-2 border-transparent bg-clip-border group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent opacity-0 group-hover:opacity-100 transition-opacity duration-300 pointer-events-none" style={{ WebkitMask: "linear-gradient(#fff 0 0) padding-box, linear-gradient(#fff 0 0)", WebkitMaskComposite: "xor", maskComposite: "exclude" }} />
              
              {service.featured && (
                <div className="absolute top-2 right-2 md:top-4 md:right-4 bg-accent/20 text-accent-foreground text-[10px] md:text-xs font-bold px-2 py-1 rounded-full shadow-sm">
                  Popular
                </div>
              )}
              
              <div className="relative z-10 flex flex-col h-full">
                <div className="w-10 h-10 md:w-12 md:h-12 rounded-xl bg-secondary flex items-center justify-center text-primary text-lg md:text-xl mb-3 md:mb-4 group-hover:scale-110 group-hover:bg-gradient-to-br group-hover:from-primary group-hover:to-accent group-hover:text-primary-foreground transition-all duration-300 shadow-sm relative overflow-hidden">
                  <div className="absolute inset-0 bg-white/20 -translate-x-full group-hover:animate-[shimmer-sweep_0.6s_ease_forwards]" />
                  <span className="relative z-10">{service.icon}</span>
                </div>
                <h3 className="text-sm md:text-lg font-bold text-foreground mb-1 md:mb-2 group-hover:text-primary transition-colors">
                  {service.title} {service.flag && <span className="ml-1">{service.flag}</span>}
                </h3>
                <p className="text-xs md:text-sm text-muted-foreground mb-3 md:mb-4 flex-grow">{service.desc}</p>
                <div className="flex items-center text-xs md:text-sm font-medium text-primary mt-auto">
                  Learn more <FaArrowRight className="ml-1 md:ml-2 w-3 h-3 group-hover:translate-x-1 transition-transform" />
                </div>
              </div>
            </motion.a>
          ))}
        </div>
      </div>
    </section>
  );
}
