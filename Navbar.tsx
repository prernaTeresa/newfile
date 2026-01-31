import { motion } from "motion/react";

export function Navbar() {
  return (
    <motion.nav 
      initial={{ y: -100, opacity: 0 }}
      animate={{ y: 0, opacity: 1 }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className="fixed top-0 left-0 right-0 z-50 flex justify-between items-center px-6 md:px-12 py-6 bg-white/80 backdrop-blur-md border-b border-gray-100"
    >
      <div className="text-sm font-medium tracking-tight text-gray-900">
        RAJESH KUMAR
      </div>
      
      <div className="hidden md:flex gap-8 text-sm text-gray-500 font-medium">
        <a href="#about" className="hover:text-black transition-colors">About</a>
        <a href="#experience" className="hover:text-black transition-colors">Experience</a>
        <a href="#projects" className="hover:text-black transition-colors">Projects</a>
        <a href="#contact" className="hover:text-black transition-colors">Contact</a>
      </div>

      <a 
        href="mailto:rajesh.kumar@mining.com"
        className="text-sm font-medium text-gray-900 border border-gray-200 px-4 py-2 rounded-full hover:bg-black hover:text-white transition-all duration-300"
      >
        Get in touch
      </a>
    </motion.nav>
  );
}
