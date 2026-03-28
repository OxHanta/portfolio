import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "Formula Vintage",
    date: "Jan 2024",
    category: "Landing Page · Mobile App",
    img: "project-1.png",
  },
  {
    id: 2,
    title: "Sprey Zest",
    date: "Mar 2024",
    category: "Website Design · Branding",
    img: "project-2.png",
  },
  {
    id: 3,
    title: "Super Pro",
    date: "Aug 2020",
    category: "Desktop App · Mobile App",
    img: "project-3.png",
  },
  {
    id: 4,
    title: "Architech Buildings",
    date: "Nov 2024",
    category: "Branding · Website Design",
    img: "project-4.png",
  },
];

function ProjectCard({ project }: { project: typeof PROJECTS[number] }) {
  const [hovered, setHovered] = useState(false);

  return (
    <motion.div
      className="flex flex-col gap-4 cursor-pointer"
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      initial={{ opacity: 0, y: 32 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.6, ease: [0.25, 0, 0, 1] }}
    >
      {/* Image container */}
      <div className="relative overflow-hidden bg-[#1a1a1a]" style={{ aspectRatio: "4/3", borderRadius: "18px" }}>
        <motion.img
          src={`${import.meta.env.BASE_URL}images/${project.img}`}
          alt={project.title}
          className="w-full h-full object-cover"
          animate={{ scale: hovered ? 1.04 : 1 }}
          transition={{ duration: 0.5, ease: [0.25, 0, 0, 1] }}
        />

        {/* View case overlay */}
        <AnimatePresence>
          {hovered && (
            <motion.div
              className="absolute inset-0 flex items-center justify-center bg-black/40"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.25 }}
            >
              <motion.span
                className="px-5 py-2.5 bg-white text-black text-[11px] uppercase tracking-widest font-semibold"
                style={{ fontFamily: "'DM Mono', monospace" }}
                initial={{ scale: 0.88, opacity: 0 }}
                animate={{ scale: 1, opacity: 1 }}
                exit={{ scale: 0.88, opacity: 0 }}
                transition={{ duration: 0.2 }}
              >
                View Case
              </motion.span>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Meta row */}
      <div className="flex items-start justify-between gap-4">
        <h3
          style={{ fontFamily: "'Inter Tight', sans-serif" }}
          className="text-white font-semibold text-lg leading-snug"
        >
          {project.title}
        </h3>
        <span
          style={{ fontFamily: "'DM Mono', monospace" }}
          className="text-white/35 text-[11px] shrink-0 mt-0.5"
        >
          {project.date}
        </span>
      </div>

      {/* Category */}
      <p
        style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-[#FF442B] text-[10px] uppercase tracking-widest -mt-2"
      >
        {project.category}
      </p>
    </motion.div>
  );
}

export function Projects() {
  return (
    <section
      id="projects"
      className="bg-[#0D0D0D] border-t border-white/10 px-6 md:px-16 py-20 md:py-28"
    >
      {/* Header */}
      <div className="mb-14 md:mb-20 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
        <div>
          <p
            style={{ fontFamily: "'DM Mono', monospace" }}
            className="text-[#FF442B] text-[11px] uppercase tracking-widest mb-5"
          >
            // Selected Work
          </p>
          <h2
            style={{ fontFamily: "'Inter Tight', sans-serif" }}
            className="text-white font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
          >
            Work that<br />Speaks Louder
          </h2>
        </div>

        <p
          style={{ fontFamily: "'Inter', sans-serif" }}
          className="text-white/40 text-sm leading-relaxed max-w-[240px] md:text-right"
        >
          Discover a portfolio where creativity meets impact, shaping
          industries with bold, innovative designs.
        </p>
      </div>

      {/* Asymmetric grid — mobile: 1 col; md+: 5 cols with [2|3] / [3|2] rows */}
      <div className="grid gap-4 md:gap-5 grid-cols-1 md:grid-cols-5">
        {PROJECTS.map((project, i) => {
          const colSpan =
            i === 0 ? "md:col-span-2" :
            i === 1 ? "md:col-span-3" :
            i === 2 ? "md:col-span-3" :
                      "md:col-span-2";
          return (
            <div key={project.id} className={colSpan}>
              <ProjectCard project={project} />
            </div>
          );
        })}
      </div>
    </section>
  );
}
