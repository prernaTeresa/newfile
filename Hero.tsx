import { motion } from "motion/react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

export function Hero() {
  return (
    <section className="min-h-screen flex flex-col md:flex-row items-center justify-between px-6 md:px-12 pt-32 pb-20 max-w-7xl mx-auto gap-12">
      <motion.div
        initial="hidden"
        animate="visible"
        variants={{
          hidden: { opacity: 0 },
          visible: {
            opacity: 1,
            transition: {
              staggerChildren: 0.15,
              delayChildren: 0.2,
            },
          },
        }}
        className="max-w-2xl flex-1"
      >
        <motion.div 
          variants={{
            hidden: { y: 20, opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
          }}
          className="mb-6 flex items-center gap-3"
        >
          <span className="w-2 h-2 rounded-full bg-orange-600"></span>
          <span className="text-sm font-medium text-gray-500 uppercase tracking-widest">Mining Operations Leader</span>
        </motion.div>

        <motion.h1 
          variants={{
            hidden: { y: 40, opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { duration: 0.9, ease: [0.16, 1, 0.3, 1] } }
          }}
          className="text-5xl md:text-7xl font-medium text-gray-900 leading-[1.1] mb-8 tracking-tight"
        >
          Building safe, efficient, <br className="hidden md:block" />
          and sustainable <span className="text-gray-400">extraction systems.</span>
        </motion.h1>

        <motion.p 
          variants={{
            hidden: { y: 20, opacity: 0 },
            visible: { y: 0, opacity: 1, transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] } }
          }}
          className="text-xl text-gray-500 max-w-xl leading-relaxed"
        >
          Over 20 years of experience optimizing open-pit and underground operations across India and Australia. 
          Focusing on operational excellence, safety culture, and environmental stewardship.
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ opacity: 0, scale: 0.95 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 1, delay: 0.5, ease: "easeOut" }}
        className="relative w-full md:w-[400px] aspect-[3/4] flex-shrink-0"
      >
        <div className="absolute inset-0 bg-gray-200 rounded-lg overflow-hidden">
           <ImageWithFallback
             src="https://images.unsplash.com/photo-1752858710722-768eee64b6dd?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080"
             alt="Rajesh Kumar - Mining Manager"
             className="w-full h-full object-cover grayscale hover:grayscale-0 transition-all duration-700"
           />
        </div>
        {/* Decorative elements */}
        <div className="absolute -bottom-6 -right-6 w-24 h-24 bg-orange-50 -z-10 rounded-full blur-2xl opacity-60" />
        <div className="absolute -top-6 -left-6 w-32 h-32 bg-gray-100 -z-10 rounded-full blur-xl opacity-60" />
      </motion.div>
    </section>
  );
}
