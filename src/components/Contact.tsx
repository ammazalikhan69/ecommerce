import { motion } from "framer-motion";
import { FaWhatsapp, FaEnvelope, FaMapMarkerAlt, FaInstagram, FaFacebook, FaLinkedin } from "react-icons/fa";

export default function Contact() {
  return (
    <section id="contact" className="py-16 md:py-24 bg-background">
      <div className="container mx-auto px-4 md:px-6">
        <div className="text-center max-w-3xl mx-auto mb-12 md:mb-16">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-2xl md:text-5xl font-bold mb-4 md:mb-6"
          >
            Get In Touch
          </motion.h2>
          <motion.p 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="text-base md:text-lg text-muted-foreground"
          >
            We're ready to answer your questions and start building your ecommerce empire.
          </motion.p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 items-stretch">
          <div className="space-y-4 md:space-y-6">
            <motion.a
              href="https://wa.me/923173997115"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              className="flex items-center p-4 md:p-6 bg-secondary/30 rounded-2xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-green-100 dark:bg-green-900/30 text-green-600 flex items-center justify-center text-xl md:text-2xl mr-4 md:mr-6 group-hover:scale-110 transition-transform">
                <FaWhatsapp />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground">WhatsApp</h3>
                <p className="text-sm md:text-base text-muted-foreground">+92 317 3997115</p>
              </div>
            </motion.a>

            <motion.a
              href="mailto:ecommercebyghulamrasool@gmail.com"
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.1 }}
              className="flex items-center p-4 md:p-6 bg-secondary/30 rounded-2xl border border-border hover:border-primary/50 transition-colors group"
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl md:text-2xl mr-4 md:mr-6 group-hover:scale-110 transition-transform">
                <FaEnvelope />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground">Email</h3>
                <p className="text-sm md:text-base text-muted-foreground break-all">ecommercebyghulamrasool@gmail.com</p>
              </div>
            </motion.a>

            <motion.div
              initial={{ opacity: 0, x: -20 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2 }}
              className="flex items-center p-4 md:p-6 bg-secondary/30 rounded-2xl border border-border"
            >
              <div className="w-11 h-11 md:w-14 md:h-14 rounded-full bg-primary/10 text-primary flex items-center justify-center text-xl md:text-2xl mr-4 md:mr-6">
                <FaMapMarkerAlt />
              </div>
              <div>
                <h3 className="text-lg md:text-xl font-bold text-foreground">Location</h3>
                <p className="text-sm md:text-base text-muted-foreground">Qasimabad, Hyderabad, Sindh, Pakistan</p>
              </div>
            </motion.div>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3 }}
              className="flex space-x-4 pt-4"
            >
              <a href="https://www.instagram.com/ecommercebyghulamrasool" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <FaInstagram className="text-xl" />
              </a>
              <a href="https://www.facebook.com/ecommercebyghulamrasool" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <FaFacebook className="text-xl" />
              </a>
              <a href="https://www.linkedin.com/company/sterling-commerce/" target="_blank" rel="noopener noreferrer" className="w-12 h-12 rounded-full bg-secondary flex items-center justify-center text-foreground hover:bg-primary hover:text-white transition-colors">
                <FaLinkedin className="text-xl" />
              </a>
            </motion.div>
          </div>

          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            whileInView={{ opacity: 1, scale: 1 }}
            viewport={{ once: true }}
            className="w-full h-full min-h-[220px] md:min-h-[300px] rounded-3xl overflow-hidden border border-border relative bg-secondary/50 flex items-center justify-center"
          >
            {/* Map Placeholder */}
            <div className="absolute inset-0 bg-[radial-gradient(#80808030_1px,transparent_1px)] [background-size:20px_20px] opacity-50"></div>
            <div className="text-center z-10 p-6">
              <FaMapMarkerAlt className="text-5xl text-primary mx-auto mb-4 opacity-50" />
              <p className="font-semibold text-lg text-foreground">Global Reach, Local Expertise</p>
              <p className="text-muted-foreground">Operating from Hyderabad, scaling globally.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
