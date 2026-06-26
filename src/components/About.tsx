import { motion } from "framer-motion";
import { FaChartLine, FaCheckCircle, FaUsers, FaHeadset } from "react-icons/fa";
import { useInView } from "../hooks/useInView";

const stats = [
  { icon: <FaUsers className="w-6 h-6" />, value: "500+", label: "Businesses" },
  { icon: <FaCheckCircle className="w-6 h-6" />, value: "1000+", label: "Projects" },
  { icon: <FaChartLine className="w-6 h-6" />, value: "95%", label: "Satisfaction" },
  { icon: <FaHeadset className="w-6 h-6" />, value: "24/7", label: "Support" },
];

const bullets = [
  "Years of expertise in global marketplaces",
  "Complete A-Z management",
  "International logistics & 3PL",
  "Brand scaling specialists",
  "Trusted by 500+ sellers globally"
];

export default function About() {
  const [titleRef, inView] = useInView<HTMLHeadingElement>({ threshold: 0.1, triggerOnce: true });

  return (
    <section id="about" className="py-16 md:py-24 bg-[#FAFAFA] relative overflow-hidden">
      <div className="absolute left-0 top-0 bottom-0 w-1/3 bg-gradient-to-r from-primary/5 to-transparent -z-10" />
      
      <div className="container mx-auto px-4 md:px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-12 lg:gap-20 items-center">
          
          <div className="space-y-8">
            <div className="mb-8">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="w-12 h-1 bg-primary mb-6"
              />
              <motion.h2 
                ref={titleRef}
                initial={{ opacity: 0, y: 20 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                className={`text-3xl md:text-4xl lg:text-5xl font-bold mb-6 title-underline ${inView ? 'in-view' : ''}`}
              >
                <span className="font-normal block text-2xl md:text-3xl mb-2">Your Professional</span>
                Ecommerce Growth Partner
              </motion.h2>
              <motion.p 
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.1 }}
                className="text-lg text-muted-foreground leading-relaxed"
              >
                We don't just manage accounts; we build sustainable, high-revenue ecommerce empires. Our data-driven strategies and hands-on approach ensure your business scales safely in an ever-changing landscape.
              </motion.p>
            </div>

            <ul className="space-y-4">
              {bullets.map((bullet, i) => (
                <motion.li 
                  key={i}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.2 + (i * 0.1) }}
                  className="flex items-center text-foreground font-medium text-lg"
                >
                  <FaCheckCircle className="text-primary mr-4 text-xl flex-shrink-0" />
                  {bullet}
                </motion.li>
              ))}
            </ul>
          </div>

          <div className="grid grid-cols-2 md:gap-6 gap-4">
            {stats.map((stat, i) => (
              <motion.div
                key={i}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1, duration: 0.5 }}
                className="glass-card rounded-2xl p-4 md:p-8 text-center border-t-[3px] border-t-transparent hover:border-t-primary transition-all duration-300 hover:-translate-y-2 group bg-white shadow-lg relative overflow-hidden"
                style={{
                  borderImage: "linear-gradient(to right, #0344A9, #F9C435) 1"
                }}
              >
                <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-[#0344A9] to-[#F9C435]" />
                
                <div className="mx-auto w-10 h-10 md:w-14 md:h-14 rounded-full bg-primary/10 flex items-center justify-center text-primary mb-4 group-hover:scale-110 group-hover:bg-primary group-hover:text-white transition-all duration-300">
                  {stat.icon}
                </div>
                <h3 className="text-2xl md:text-3xl lg:text-4xl font-bold text-foreground mb-2">{stat.value}</h3>
                <p className="text-xs md:text-sm font-medium text-muted-foreground uppercase tracking-wider">{stat.label}</p>
              </motion.div>
            ))}
          </div>

        </div>
      </div>
    </section>
  );
}
