import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

type Category = "All" | "Graphic Design" | "Video Edits" | "Drone Footage" | "Vibe Coded";

const PROJECTS = [
  { id: 1, title: "Neon Genesis", category: "Graphic Design", img: "project-1.png" },
  { id: 2, title: "Midnight Flight", category: "Drone Footage", img: "project-2.png" },
  { id: 3, title: "Ethereal Echoes", category: "Vibe Coded", img: "project-3.png" },
  { id: 4, title: "Noir Fashion", category: "Video Edits", img: "project-4.png" },
  { id: 5, title: "Brutal Interface", category: "Graphic Design", img: "project-5.png" },
  { id: 6, title: "Shadow Gradients", category: "Vibe Coded", img: "project-6.png" },
];

const CATEGORIES: Category[] = ["All", "Graphic Design", "Video Edits", "Drone Footage", "Vibe Coded"];

export function Projects() {
  const [activeCategory, setActiveCategory] = useState<Category>("All");

  const filteredProjects = PROJECTS.filter(
    (p) => activeCategory === "All" || p.category === activeCategory
  );

  return (
    <section id="work" className="py-32 px-6 md:px-12 bg-background">
      <div className="max-w-7xl mx-auto">
        
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-8">
          <motion.h2 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-5xl md:text-7xl font-display uppercase"
          >
            Selected <br/><span className="italic text-muted-foreground">Works</span>
          </motion.h2>

          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="flex flex-wrap gap-4"
          >
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setActiveCategory(cat)}
                className={`text-sm tracking-widest uppercase transition-all duration-300 pb-1 border-b-2 ${
                  activeCategory === cat 
                    ? "border-white text-white" 
                    : "border-transparent text-muted-foreground hover:text-white/80"
                }`}
              >
                {cat}
              </button>
            ))}
          </motion.div>
        </div>

        <motion.div layout className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project) => (
              <motion.div
                key={project.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.5 }}
                className="group relative aspect-[4/5] overflow-hidden rounded-xl cursor-pointer bg-card"
              >
                <img 
                  src={`${import.meta.env.BASE_URL}images/${project.img}`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-110 opacity-80 group-hover:opacity-100"
                />
                
                {/* Hover overlay */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/90 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8">
                  <span className="text-xs uppercase tracking-[0.2em] text-white/70 mb-2 transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500 delay-100">
                    {project.category}
                  </span>
                  <h3 className="text-3xl font-display text-white transform translate-y-4 group-hover:translate-y-0 transition-transform duration-500">
                    {project.title}
                  </h3>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>

      </div>
    </section>
  );
}
