import { motion } from "motion/react";

export function About() {
  return (
    <section id="about" className="py-24 md:py-32 px-6 md:px-12 border-t border-gray-100">
      <div className="max-w-7xl mx-auto grid md:grid-cols-12 gap-12 items-start">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6 }}
          className="md:col-span-4"
        >
          <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-4">
            01 — About
          </span>
          <h2 className="text-3xl font-medium text-gray-900">
            The balance of production and protection.
          </h2>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-10%" }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="md:col-span-8 space-y-8 text-lg md:text-xl text-gray-600 leading-relaxed font-light"
        >
          <p>
            Mining is more than extraction; it is a complex orchestration of logistics, engineering, and human capital. 
            My approach is rooted in the belief that the safest mines are also the most productive.
          </p>
          <p>
            With a background spanning from the frantic pace of shift supervision to the strategic oversight of 
            multi-site operations, I bring a holistic perspective to mining management. I specialize in turning around 
            underperforming assets, implementing rigorous safety standards (ISO 45001), and driving digital transformation 
            in traditional mining environments.
          </p>
          <div className="grid grid-cols-2 gap-8 pt-8">
            <div>
              <h3 className="text-4xl font-medium text-gray-900 mb-2">15+</h3>
              <p className="text-sm text-gray-500">Years Experience</p>
            </div>
            <div>
              <h3 className="text-4xl font-medium text-gray-900 mb-2">$200M</h3>
              <p className="text-sm text-gray-500">Budget Management</p>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
