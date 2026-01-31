import { motion } from "motion/react";
import { useRef } from "react";

const experiences = [
  {
    years: "2019 — Present",
    phase: "Strategic Leadership & Expansion",
    role: "Director of Operations",
    company: "Bharat Mineral Resources",
    location: "Odisha, India",
    narrative: "Stepped into a role requiring vision beyond the daily grind. Focused on integrating Industry 4.0 technologies and reshaping safety culture across multiple sites to ensure long-term sustainability.",
    metric: "15% Throughput Increase",
    highlight: "Industry 4.0 Implementation"
  },
  {
    years: "2015 — 2019",
    phase: "Optimizing the Extraction",
    role: "Mine Superintendent",
    company: "CopperPeak Mining",
    location: "Rajasthan, India",
    narrative: "Managed the heartbeat of the mine. A period defined by the introduction of autonomous systems and the challenge of maintaining efficiency under high-pressure targets while prioritizing team safety.",
    metric: "12% Fuel Cost Reduction",
    highlight: "Autonomous Haulage Pilot"
  },
  {
    years: "2010 — 2015",
    phase: "Foundations of Engineering",
    role: "Senior Mining Engineer",
    company: "Deccan Mining Corp",
    location: "Karnataka, India",
    narrative: "Where theory met reality. Led planning teams to solve complex geometrical challenges, ensuring the mine's longevity through rigorous design and scheduling optimization.",
    metric: "3-Year Mine Life Extension",
    highlight: "'Safety First' Initiative Lead"
  }
];

export function Experience() {
  return (
    <section id="experience" className="bg-white text-gray-900 py-24 md:py-32 relative">
      <div className="max-w-7xl mx-auto px-6 md:px-12 flex flex-col md:flex-row gap-12 md:gap-24 relative">
        
        {/* Sticky Title Column */}
        <div className="md:w-1/3 flex-shrink-0">
          <div className="sticky top-32">
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-4">
              02 — Journey
            </span>
            <h2 className="text-3xl md:text-4xl font-medium text-gray-900">
              Career Trajectory
            </h2>
            <p className="mt-6 text-gray-500 max-w-xs text-lg font-light leading-relaxed hidden md:block">
              A timeline of growth, leadership, and operational milestones spanning two decades.
            </p>
          </div>
        </div>

        {/* Vertical Timeline Column */}
        <div className="md:w-2/3 relative">
          {/* Vertical Guide Line */}
          <div className="absolute left-0 top-4 bottom-0 w-px bg-gray-200 hidden md:block" />

          <div className="space-y-32 md:space-y-0">
            {experiences.map((exp, index) => (
              <CareerBlock key={index} data={exp} isLast={index === experiences.length - 1} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}

function CareerBlock({ data, isLast }: { data: any, isLast: boolean }) {
  const ref = useRef(null);

  return (
    <motion.div
      ref={ref}
      initial={{ opacity: 0, y: 50 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-20%" }}
      transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
      className={`relative md:pl-16 py-12 md:min-h-[70vh] flex flex-col justify-center ${!isLast ? 'border-l-0 border-gray-200 md:border-l-0' : ''}`}
    >
      {/* Timeline Dot (Desktop) */}
      <span className="absolute left-[-5px] top-24 w-2.5 h-2.5 bg-orange-600 rounded-full hidden md:block ring-4 ring-white" />

      {/* Year Label */}
      <motion.span 
        className="text-sm font-semibold text-gray-400 uppercase tracking-widest block mb-6"
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        transition={{ duration: 0.6, delay: 0.2 }}
      >
        {data.years}
      </motion.span>

      {/* Phase Title */}
      <h3 className="text-4xl md:text-5xl font-medium text-gray-900 mb-4 leading-tight">
        {data.phase}
      </h3>

      {/* Role & Company */}
      <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-4 mb-8 text-xl text-gray-500 font-light">
        <span className="text-gray-900 font-normal">{data.role}</span>
        <span className="hidden sm:inline w-1.5 h-1.5 rounded-full bg-gray-300" />
        <span>{data.company}</span>
      </div>

      {/* Narrative */}
      <p className="text-lg md:text-xl text-gray-600 leading-relaxed max-w-2xl mb-10">
        {data.narrative}
      </p>

      {/* Metrics / Highlights */}
      <div className="flex flex-col sm:flex-row gap-8 pt-6 border-t border-gray-100 max-w-2xl">
        <div>
          <span className="block text-xs font-bold text-orange-600 uppercase tracking-wider mb-2">Key Impact</span>
          <span className="text-2xl font-medium text-gray-900">{data.metric}</span>
        </div>
        <div>
          <span className="block text-xs font-bold text-gray-400 uppercase tracking-wider mb-2">Highlight</span>
          <span className="text-lg text-gray-700">{data.highlight}</span>
        </div>
      </div>
    </motion.div>
  );
}
