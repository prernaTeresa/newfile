import { motion } from "motion/react";

const skills = [
  "Strategic Mine Planning",
  "Budgeting & Cost Control",
  "HSE Leadership (ISO 45001)",
  "Stakeholder Engagement",
  "Team Development",
  "Process Optimization",
  "Regulatory Compliance",
  "Emergency Response Mgmt"
];

const certs = [
  "Registered Professional Engineer (PE)",
  "Project Management Professional (PMP)",
  "First Class Mine Manager's Certificate",
  "Lean Six Sigma Black Belt"
];

export function Expertise() {
  return (
    <section className="py-24 md:py-32 px-6 md:px-12 border-t border-gray-100 bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto grid md:grid-cols-2 gap-20">
        
        {/* Skills Column */}
        <div>
          <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-8"
          >
            04 — Expertise
          </motion.span>
          
          <div className="space-y-4">
            {skills.map((skill, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.05 }}
                className="flex items-center gap-4 py-3 border-b border-gray-800"
              >
                <div className="w-1.5 h-1.5 bg-orange-500 rounded-full" />
                <span className="text-lg md:text-xl font-light tracking-wide text-gray-200">{skill}</span>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Certifications Column */}
        <div>
           <motion.span 
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-xs font-semibold text-gray-500 uppercase tracking-widest block mb-8"
          >
            05 — Credentials
          </motion.span>

          <div className="space-y-8">
            {certs.map((cert, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: 0.2 + (index * 0.1) }}
                className="group"
              >
                <h4 className="text-xl font-medium text-white mb-2 group-hover:text-orange-400 transition-colors">
                  {cert}
                </h4>
                <p className="text-sm text-gray-500">Verified Credential</p>
              </motion.div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}
