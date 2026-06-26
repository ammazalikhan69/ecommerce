import { motion } from "framer-motion";
import useEmblaCarousel from "embla-carousel-react";
import { FaStar, FaChevronLeft, FaChevronRight } from "react-icons/fa";
import { useCallback } from "react";

const reviews = [
  {
    name: "Ahmed R.",
    role: "Amazon Private Label Seller",
    text: "Ecommerce by Ghulam Rasool transformed our Amazon US operations. Their PPC strategies alone increased our ROAS by 45% in the first quarter. Truly professional management.",
  },
  {
    name: "Sarah K.",
    role: "TikTok Shop Brand Owner",
    text: "Getting approved and set up on TikTok Shop felt impossible until we hired this team. They handled everything perfectly. We're now doing $50k/month consistently.",
  },
  {
    name: "Omar M.",
    role: "Wholesale Distributor",
    text: "Their UAE 3PL solutions are unmatched. The 15 days free storage for Noon fulfillment drastically cut our overhead costs. Highly recommended for regional sellers.",
  },
  {
    name: "David L.",
    role: "E-commerce Entrepreneur",
    text: "From US LLC formation to complete Amazon account management, they provide a truly hands-off experience. They are the silent engine behind our 7-figure brand.",
  }
];

export default function Testimonials() {
  const [emblaRef, emblaApi] = useEmblaCarousel({ loop: true, align: "center" });

  const scrollPrev = useCallback(() => {
    if (emblaApi) emblaApi.scrollPrev();
  }, [emblaApi]);

  const scrollNext = useCallback(() => {
    if (emblaApi) emblaApi.scrollNext();
  }, [emblaApi]);

  return (
    <section id="testimonials" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl font-bold mb-6"
          >
            Client Success Stories
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-lg text-muted-foreground"
          >
            Don't just take our word for it. Hear from business owners who have scaled their operations with our expertise.
          </motion.p>
        </div>

        <div className="relative max-w-5xl mx-auto">
          <div className="overflow-hidden" ref={emblaRef}>
            <div className="flex">
              {reviews.map((review, index) => (
                <div key={index} className="flex-[0_0_100%] md:flex-[0_0_80%] lg:flex-[0_0_50%] min-w-0 px-2 md:px-4">
                  <div className="glass-card h-full p-5 md:p-8 rounded-2xl flex flex-col justify-between">
                    <div>
                      <div className="flex text-accent mb-4">
                        {[...Array(5)].map((_, i) => <FaStar key={i} />)}
                      </div>
                      <p className="text-base md:text-lg text-foreground italic mb-6 leading-relaxed">
                        "{review.text}"
                      </p>
                    </div>
                    <div className="flex items-center">
                      <div className="w-10 h-10 md:w-12 md:h-12 rounded-full bg-primary/20 flex items-center justify-center text-primary font-bold text-lg md:text-xl mr-4">
                        {review.name.charAt(0)}
                      </div>
                      <div>
                        <div className="font-bold text-foreground">{review.name}</div>
                        <div className="text-xs md:text-sm text-muted-foreground">{review.role}</div>
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <button 
            className="absolute hidden md:flex left-0 lg:-left-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-background border border-border shadow-md rounded-full items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors z-10"
            onClick={scrollPrev}
            aria-label="Previous testimonial"
          >
            <FaChevronLeft />
          </button>
          <button 
            className="absolute hidden md:flex right-0 lg:-right-12 top-1/2 -translate-y-1/2 w-12 h-12 bg-background border border-border shadow-md rounded-full items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors z-10"
            onClick={scrollNext}
            aria-label="Next testimonial"
          >
            <FaChevronRight />
          </button>

          <div className="flex md:hidden justify-center gap-4 mt-6">
            <button 
              className="w-10 h-10 rounded-full bg-background border border-border shadow flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
              onClick={scrollPrev}
              aria-label="Previous testimonial"
            >
              <FaChevronLeft />
            </button>
            <button 
              className="w-10 h-10 rounded-full bg-background border border-border shadow flex items-center justify-center text-foreground hover:bg-primary hover:text-primary-foreground hover:border-primary transition-colors"
              onClick={scrollNext}
              aria-label="Next testimonial"
            >
              <FaChevronRight />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
