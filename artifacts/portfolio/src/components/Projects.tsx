import {
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
  motion,
} from "framer-motion";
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
];

// 4 copies → seamless infinite loop
const TRACK = [...PROJECTS, ...PROJECTS, ...PROJECTS, ...PROJECTS];

function ProjectCard({ project }: { project: typeof PROJECTS[number] }) {
  const { setLabel } = useCursor();

  return (
    <motion.div
      className="flex flex-col gap-4 cursor-none shrink-0"
      // Each card ~32vw wide with a 1.5vw gap handled by the flex gap
      style={{ width: "31vw" }}
      onHoverStart={() => setLabel("View Case")}
      onHoverEnd={() => setLabel("")}
    >
      {/* Image */}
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

      {/* Meta */}
      <div className="flex items-start justify-between gap-4 px-1">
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
        className="text-[#FF442B] text-[9px] uppercase tracking-widest -mt-2 px-1"
      >
        {project.category}
      </p>
    </motion.div>
  );
}

export function Projects() {
  // Mirror the Ticker's velocity-driven marquee
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 300 });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-3000, 0, 3000],
    [-6, 0, 6],
    { clamp: false }
  );

  // One set of 4 cards = 25% of the total 4-copy track → wrap between -25% and 0%
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const BASE_SPEED = -0.8; // slower than text ticker; negative = left

  useAnimationFrame((_t, delta) => {
    const vf = velocityFactor.get();
    const moveBy = BASE_SPEED * (delta / 1000) * (1 + vf);
    baseX.set(baseX.get() + moveBy);
  });

  return (
    <section
      id="projects"
      className="bg-[#0D0D0D] border-t border-white/10 py-20 md:py-28 overflow-hidden"
    >
      {/* Header */}
      <div className="px-6 md:px-16 mb-14 md:mb-16 flex flex-col md:flex-row md:items-end md:justify-between gap-6">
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

      {/* Scrolling track */}
      <motion.div
        style={{ x }}
        className="flex gap-[2vw] items-start w-max"
      >
        {TRACK.map((project, i) => (
          <ProjectCard key={`${project.id}-${i}`} project={project} />
        ))}
      </motion.div>
    </section>
  );
}
