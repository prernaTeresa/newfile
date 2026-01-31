import { motion } from "motion/react";
import { Mail, Linkedin, MapPin } from "lucide-react";

export function Contact() {
  return (
    <section id="contact" className="py-24 md:py-32 px-6 md:px-12 bg-white">
      <div className="max-w-4xl mx-auto text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
        >
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-6">
            06 — Contact
          </span>
          <h2 className="text-4xl md:text-6xl font-medium text-gray-900 mb-8 tracking-tight">
            Ready to optimize <br /> your operations?
          </h2>
          <p className="text-xl text-gray-500 mb-12 max-w-2xl mx-auto">
            Currently available for consulting engagements and senior leadership roles globally.
          </p>
          
          <div className="flex flex-col md:flex-row justify-center gap-6 items-center">
            <a 
              href="mailto:rajesh.kumar@mining.com"
              className="group flex items-center gap-3 px-8 py-4 bg-gray-900 text-white rounded-full text-lg font-medium hover:bg-orange-600 transition-colors duration-300"
            >
              <Mail className="w-5 h-5" />
              <span>Email Me</span>
            </a>
            <a 
              href="#"
              className="group flex items-center gap-3 px-8 py-4 border border-gray-200 text-gray-900 rounded-full text-lg font-medium hover:border-black transition-colors duration-300"
            >
              <Linkedin className="w-5 h-5" />
              <span>LinkedIn</span>
            </a>
          </div>

          <div className="mt-20 pt-10 border-t border-gray-100 flex flex-col md:flex-row justify-between items-center text-sm text-gray-400">
            <div className="flex items-center gap-2 mb-4 md:mb-0">
              <MapPin className="w-4 h-4" />
              <span>Based in Odisha, India. Available Globally.</span>
            </div>
            <p>© 2024 Rajesh Kumar. All Rights Reserved.</p>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
