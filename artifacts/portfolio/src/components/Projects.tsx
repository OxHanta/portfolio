import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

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
  {
    id: 5,
    title: "Luminary Studio",
    date: "Feb 2024",
    category: "Visual Identity · Print",
    img: "project-2.png",
  },
  {
    id: 6,
    title: "Drift Collective",
    date: "Jun 2023",
    category: "Motion Design · Social",
    img: "project-3.png",
  },
  {
    id: 7,
    title: "Apex Wearables",
    date: "Sep 2023",
    category: "Product Design · App",
    img: "project-1.png",
  },
  {
    id: 8,
    title: "Terrain Maps",
    date: "Dec 2023",
    category: "Drone · Aerial Direction",
    img: "project-4.png",
  },
];

function ProjectCard({ project }: { project: typeof PROJECTS[number] }) {
  const { setLabel } = useCursor();

  return (
    <motion.div
      className="flex flex-col gap-4 cursor-none"
      onHoverStart={() => setLabel("View Case")}
      onHoverEnd={() => setLabel("")}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-60px" }}
      transition={{ duration: 0.6, ease: [0.25, 0, 0, 1] }}
    >
      <div
        className="relative overflow-hidden bg-[#1a1a1a] w-full"
        style={{ aspectRatio: "4/3", borderRadius: "16px" }}
      >
        <motion.img
          src={`${import.meta.env.BASE_URL}images/${project.img}`}
          alt={project.title}
          className="w-full h-full object-cover"
          whileHover={{ scale: 1.04 }}
          transition={{ duration: 0.5, ease: [0.25, 0, 0, 1] }}
        />
      </div>

      <div className="flex items-start justify-between gap-4">
        <h3
          style={{ fontFamily: "'Inter Tight', sans-serif" }}
          className="text-white font-semibold text-base leading-snug"
        >
          {project.title}
        </h3>
        <span
          style={{ fontFamily: "'DM Mono', monospace" }}
          className="text-white/35 text-[10px] shrink-0 mt-0.5"
        >
          {project.date}
        </span>
      </div>

      <p
        style={{ fontFamily: "'DM Mono', monospace" }}
        className="text-[#FF442B] text-[9px] uppercase tracking-widest -mt-2"
      >
        {project.category}
      </p>
    </motion.div>
  );
}

export function Projects() {
  const sectionRef = useRef<HTMLElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  // "Work that" drifts left, "Speaks Louder" drifts right — same split as Hero
  const rawLeft  = useTransform(scrollYProgress, [0, 1], [0, -120]);
  const rawRight = useTransform(scrollYProgress, [0, 1], [0,  120]);
  const leftX  = useSpring(rawLeft,  { stiffness: 80, damping: 20 });
  const rightX = useSpring(rawRight, { stiffness: 80, damping: 20 });

  return (
    <section
      id="projects"
      ref={sectionRef}
      className="relative bg-[#0D0D0D] border-t border-white/10 px-6 md:px-16 py-20 md:py-28 overflow-hidden"
    >
      <p className="absolute top-4 left-6 md:left-10 font-['DM_Mono'] text-[11px] uppercase tracking-widest text-[#FF442B]">
        Projects
      </p>

      <h2
        style={{ fontFamily: "'Inter Tight', sans-serif" }}
        className="text-white font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight mb-14 md:mb-16"
      >
        Work that<br />Speaks Louder
      </h2>

      {/* Row 1 — 3 cards, drifts left */}
      <motion.div style={{ x: leftX }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
        {PROJECTS.slice(0, 3).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>

      {/* Row 2 — 3 cards, drifts right */}
      <motion.div style={{ x: rightX }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-5">
        {PROJECTS.slice(3, 6).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>

      {/* Row 3 — remaining cards, drifts left */}
      <motion.div style={{ x: leftX }} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5">
        {PROJECTS.slice(6).map((project) => (
          <ProjectCard key={project.id} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
