import { motion } from "framer-motion";
import { FaCheckCircle, FaAmazon, FaShieldAlt } from "react-icons/fa";

export default function DetailedServices() {
  return (
    <section className="py-24 relative overflow-hidden bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        {/* Amazon Management Deep Dive */}
        <div className="grid lg:grid-cols-2 gap-12 items-center mb-24">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="space-y-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center text-primary text-3xl mb-6">
              <FaAmazon />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Complete Amazon Account Management</h2>
            <p className="text-lg text-muted-foreground">
              We handle the complexity of selling on Amazon so you can focus on the big picture. From daily operations to long-term scaling strategy.
            </p>
            <ul className="space-y-3">
              {[
                "Store Management & A-Z Handling",
                "Listing Optimization & SEO",
                "Inventory Management",
                "Advanced PPC Campaigns",
                "In-depth Analytics & Reporting",
                "Amazon USA, UAE, Saudi, Australia"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-foreground font-medium">
                  <FaCheckCircle className="text-primary mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden glass-card flex items-center justify-center bg-gradient-to-br from-primary/5 to-accent/5 border border-primary/10"
          >
            <div className="absolute inset-0 bg-[linear-gradient(to_right,#80808012_1px,transparent_1px),linear-gradient(to_bottom,#80808012_1px,transparent_1px)] bg-[size:24px_24px]"></div>
            {/* Abstract visual for Amazon Management */}
            <div className="relative z-10 w-3/4 h-3/4 flex flex-col justify-center items-center">
               <div className="w-full h-12 bg-white dark:bg-black rounded-lg shadow-sm border border-border mb-4 flex items-center px-4">
                 <div className="w-4 h-4 bg-green-500 rounded-full mr-2"></div>
                 <div className="h-2 w-1/3 bg-muted rounded"></div>
               </div>
               <div className="w-full h-24 bg-white dark:bg-black rounded-lg shadow-sm border border-border mb-4 flex gap-4 p-4">
                 <div className="h-full w-1/4 bg-primary/20 rounded"></div>
                 <div className="h-full w-full bg-muted/20 rounded"></div>
               </div>
               <div className="w-full flex gap-4">
                 <div className="h-16 w-1/2 bg-white dark:bg-black rounded-lg shadow-sm border border-border"></div>
                 <div className="h-16 w-1/2 bg-white dark:bg-black rounded-lg shadow-sm border border-border"></div>
               </div>
            </div>
          </motion.div>
        </div>

        {/* Brand Approval & Formation */}
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="order-2 lg:order-1 relative h-[400px] lg:h-[500px] w-full rounded-3xl overflow-hidden glass-card flex items-center justify-center bg-gradient-to-tr from-accent/5 to-primary/5 border border-accent/10"
          >
            <div className="absolute inset-0 bg-[radial-gradient(#80808020_1px,transparent_1px)] [background-size:16px_16px]"></div>
            <div className="relative z-10 w-64 h-64 border-4 border-primary/20 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(var(--primary),0.1)]">
               <div className="w-48 h-48 border-4 border-accent/30 rounded-full flex items-center justify-center animate-[spin_10s_linear_infinite]">
                 <div className="w-32 h-32 bg-background rounded-full shadow-lg border border-border flex items-center justify-center animate-[spin_10s_linear_infinite_reverse]">
                   <FaShieldAlt className="text-4xl text-primary" />
                 </div>
               </div>
            </div>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="order-1 lg:order-2 space-y-6"
          >
            <div className="w-16 h-16 rounded-2xl bg-accent/10 flex items-center justify-center text-accent-foreground text-3xl mb-6">
              <FaShieldAlt className="text-accent" />
            </div>
            <h2 className="text-3xl md:text-4xl font-bold">Brand Approval, LLC & 3PL</h2>
            <p className="text-lg text-muted-foreground">
              We pave the way for your global expansion. Get approved, incorporated, and logistically ready across the US, UK, and UAE.
            </p>
            <ul className="space-y-3">
              {[
                "Brand Approval: Documents, Compliance & Support",
                "USA LLC Formation: EIN & Banking Setup",
                "UK LTD Registration",
                "Italy 3PL: FBA Prep & Returns Processing",
                "UAE 3PL: 15 Days Free Storage for Noon"
              ].map((item, i) => (
                <li key={i} className="flex items-center text-foreground font-medium">
                  <FaCheckCircle className="text-accent mr-3" />
                  {item}
                </li>
              ))}
            </ul>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
