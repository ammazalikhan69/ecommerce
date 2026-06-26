import { motion, AnimatePresence } from "framer-motion";
import { useState } from "react";
import { FaPlus, FaMinus } from "react-icons/fa";

const faqs = [
  {
    q: "How long does account management take to show results?",
    a: "While immediate improvements in listing health can be seen within days, significant revenue scaling through PPC optimization and rank building typically takes 3-6 weeks to mature."
  },
  {
    q: "Can you manage multiple marketplaces simultaneously?",
    a: "Absolutely. We specialize in cross-channel growth, seamlessly managing Amazon, Walmart, TikTok Shop, and eBay under one unified strategy for your brand."
  },
  {
    q: "How does Amazon PPC work and what ROI can I expect?",
    a: "We use data-driven keyword targeting and bid optimization to maximize sales while lowering ACoS (Advertising Cost of Sales). Expected ROI varies by niche, but our goal is always sustainable, profitable growth."
  },
  {
    q: "Do you offer free consultations before starting?",
    a: "Yes. We offer a comprehensive initial consultation to audit your current standing, discuss goals, and determine if we are the right fit to scale your business."
  },
  {
    q: "Can you help brand-new sellers with zero experience?",
    a: "Yes! We provide A-Z services including LLC formation, product research, brand approval, and initial launch strategies for new entrepreneurs."
  },
  {
    q: "How long does USA LLC registration take?",
    a: "Standard LLC formation with EIN and banking setup usually takes 10-15 business days depending on the state chosen and IRS processing times."
  },
  {
    q: "Do you provide 3PL and logistics for international shipments?",
    a: "Yes. We operate 3PL facilities in Italy and the UAE, handling FBA prep, FBM fulfillment, and Noon fulfillment (with 15 days free storage in the UAE)."
  }
];

export default function FAQ() {
  const [openIndex, setOpenIndex] = useState<number | null>(0);

  return (
    <section id="faq" className="py-16 md:py-24 bg-secondary/20">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl font-bold mb-6"
          >
            Frequently Asked Questions
          </motion.h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3 md:space-y-4">
          {faqs.map((faq, index) => (
            <motion.div 
              key={index}
              initial={{ opacity: 0, y: 10 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.05 }}
              className="border border-border rounded-xl bg-background overflow-hidden"
            >
              <button
                className="w-full px-4 py-4 md:px-6 md:py-5 text-left flex justify-between items-center focus:outline-none"
                onClick={() => setOpenIndex(openIndex === index ? null : index)}
              >
                <span className="font-semibold text-base md:text-lg text-foreground pr-4 md:pr-8">{faq.q}</span>
                <span className="text-primary flex-shrink-0">
                  {openIndex === index ? <FaMinus /> : <FaPlus />}
                </span>
              </button>
              
              <AnimatePresence>
                {openIndex === index && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: "auto", opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    transition={{ duration: 0.3 }}
                  >
                    <div className="px-4 pb-4 md:px-6 md:pb-5 text-sm md:text-base text-muted-foreground border-t border-border/50 pt-4">
                      {faq.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
