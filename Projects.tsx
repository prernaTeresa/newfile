import { motion } from "motion/react";
import { ArrowDown } from "lucide-react";
import { useState } from "react";
import { ImageWithFallback } from "@/app/components/figma/ImageWithFallback";

const allProjects = [
  {
    title: "Project Alpha Expansion",
    category: "Infrastructure",
    location: "Odisha Region",
    image: "https://images.unsplash.com/photo-1511978702894-1ab5932da2b6?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Expansion of processing facility capacity by 40% within 18 months."
  },
  {
    title: "Safety Cultural Overhaul",
    category: "Management",
    location: "Global Operations",
    image: "https://images.unsplash.com/photo-1688841747582-41097036109d?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Implemented 'SafeHome' initiative across 3 continents, reducing incidents by 60%."
  },
  {
    title: "Autonomous Fleet Integration",
    category: "Technology",
    location: "Rajasthan Site",
    image: "https://images.unsplash.com/photo-1767349985797-cfb63c6984cf?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Deployment of 12 autonomous haul trucks in a live production environment."
  },
  {
    title: "Deep Shaft Ventilation Upgrade",
    category: "Engineering",
    location: "Kolar Gold Fields",
    image: "https://images.unsplash.com/photo-1548967173-1a383fe69a80?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Modernization of ventilation systems for 2km deep underground operations."
  },
  {
    title: "Sustainable Water Management",
    category: "Environment",
    location: "Karnataka",
    image: "https://images.unsplash.com/photo-1647485938389-91df46750f1b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Closed-loop water recycling system reducing freshwater withdrawal by 85%."
  },
  {
    title: "Remote Operations Center",
    category: "Digital Transformation",
    location: "Bangalore HQ",
    image: "https://images.unsplash.com/photo-1559772231-531616a5950b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&q=80&w=1080",
    description: "Centralized control room for real-time monitoring of 3 remote mine sites."
  }
];

export function Projects() {
  const [visibleCount, setVisibleCount] = useState(3);
  const visibleProjects = allProjects.slice(0, visibleCount);
  const hasMore = visibleCount < allProjects.length;

  return (
    <section id="projects" className="py-24 md:py-32 px-6 md:px-12">
      <div className="max-w-7xl mx-auto">
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="mb-16 flex justify-between items-end"
        >
          <div>
            <span className="text-xs font-semibold text-gray-400 uppercase tracking-widest block mb-4">
              03 — Selected Works
            </span>
            <h2 className="text-3xl font-medium text-gray-900">Operational Highlights</h2>
          </div>
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8 mb-16">
          {visibleProjects.map((project, index) => (
            <motion.div
              key={project.title} // Use unique key based on title instead of index to prevent re-render issues
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-5%" }}
              transition={{ duration: 0.8, delay: (index % 3) * 0.15, ease: [0.16, 1, 0.3, 1] }}
              className="group cursor-pointer"
            >
              <div className="aspect-[4/3] overflow-hidden bg-gray-100 mb-6 relative">
                 <motion.div className="w-full h-full">
                  <ImageWithFallback 
                    src={project.image} 
                    alt={project.title}
                    className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                  />
                </motion.div>
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>
              
              <div className="flex justify-between items-start">
                <div>
                  <h3 className="text-xl font-medium text-gray-900 mb-1 group-hover:underline decoration-1 underline-offset-4 decoration-gray-300">
                    {project.title}
                  </h3>
                  <p className="text-sm text-gray-500">{project.category} — {project.location}</p>
                </div>
              </div>
              <p className="mt-3 text-gray-600 text-sm leading-relaxed opacity-0 group-hover:opacity-100 transition-opacity duration-500 transform translate-y-2 group-hover:translate-y-0">
                {project.description}
              </p>
            </motion.div>
          ))}
        </div>

        {hasMore && (
          <div className="flex justify-center">
            <button 
              onClick={() => setVisibleCount(prev => Math.min(prev + 3, allProjects.length))}
              className="group flex flex-col items-center gap-2 text-sm font-medium text-gray-500 hover:text-black transition-colors duration-300"
            >
              <span>View More Projects</span>
              <div className="w-10 h-10 rounded-full border border-gray-200 flex items-center justify-center group-hover:bg-gray-50 transition-colors">
                <ArrowDown className="w-4 h-4 transition-transform duration-300 group-hover:translate-y-0.5" />
              </div>
            </button>
          </div>
        )}
      </div>
    </section>
  );
}
