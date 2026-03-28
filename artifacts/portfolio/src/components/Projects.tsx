import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring, MotionValue } from "framer-motion";

const PROJECTS = [
  {
    id: 1,
    title: "Formula Vintage",
    year: "2024",
    desc: "Crafted a design that honors the rich heritage of classic cars.",
    tags: ["Landing Page", "Mobile App", "Redesign"],
    img: "project-1.png",
  },
  {
    id: 2,
    title: "Sprey Zest",
    year: "2024",
    desc: "Playful, bold approach to packaging and branding.",
    tags: ["Website Design", "Branding"],
    img: "project-2.png",
  },
  {
    id: 3,
    title: "Super Pro",
    year: "2020",
    desc: "Redefined what it means to be a professional.",
    tags: ["Desktop App", "Mobile App"],
    img: "project-3.png",
  },
  {
    id: 4,
    title: "Architech Buildings",
    year: "2024",
    desc: "Redefined the concept of modern living.",
    tags: ["Mobile App", "Branding", "Website Design"],
    img: "project-4.png",
  },
];

const CARD_VW = 82;
const GAP_VW = 4;

// Isolated component so useTransform isn't called inside a map
function SegmentBar({
  progress,
  index,
  total,
}: {
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const scaleX = useTransform(progress, [index / total, (index + 1) / total], [0, 1]);
  return (
    <div className="h-[2px] bg-white/15 overflow-hidden flex-1">
      <motion.div className="h-full bg-[#FF442B] origin-left" style={{ scaleX }} />
    </div>
  );
}

export function Projects() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  // Translate the strip: 0 → -(n-1) * (CARD_VW + GAP_VW)vw
  const rawX = useTransform(
    scrollYProgress,
    [0, 1],
    ["0vw", `-${(PROJECTS.length - 1) * (CARD_VW + GAP_VW)}vw`]
  );
  const x = useSpring(rawX, { stiffness: 60, damping: 20, mass: 0.8 });

  return (
    <section
      id="projects"
      ref={containerRef}
      // Total scroll height = n sections of 100vh
      style={{ height: `${PROJECTS.length * 100}vh` }}
      className="relative"
    >
      {/* Sticky viewport */}
      <div className="sticky top-0 h-screen bg-[#0D0D0D] overflow-hidden flex flex-col justify-between py-10 px-6 md:px-16">

        {/* Header row */}
        <div className="flex items-center justify-between">
          <p style={{ fontFamily: "'DM Mono', monospace" }} className="text-[11px] uppercase tracking-widest text-[#FF442B]">
            // Projects
          </p>
          <p style={{ fontFamily: "'DM Mono', monospace" }} className="text-[11px] uppercase tracking-widest text-white/25">
            {PROJECTS.length} works
          </p>
        </div>

        {/* Horizontal strip */}
        <motion.div
          style={{ x }}
          className="flex items-end gap-[4vw] will-change-transform"
        >
          {PROJECTS.map((project, idx) => (
            <div
              key={project.id}
              style={{ width: `${CARD_VW}vw`, flexShrink: 0 }}
              className="flex flex-col gap-6"
            >
              {/* Image */}
              <div
                className="overflow-hidden bg-[#1a1a1a] w-full"
                style={{ height: "58vh" }}
              >
                <img
                  src={`${import.meta.env.BASE_URL}images/${project.img}`}
                  alt={project.title}
                  className="w-full h-full object-cover"
                />
              </div>

              {/* Info row */}
              <div className="flex items-end justify-between">
                <div>
                  <span
                    style={{ fontFamily: "'DM Mono', monospace" }}
                    className="text-[10px] uppercase tracking-widest text-white/25 block mb-2"
                  >
                    {String(idx + 1).padStart(2, "0")} / {project.year}
                  </span>
                  <h3
                    style={{ fontFamily: "'Inter Tight', sans-serif" }}
                    className="text-3xl md:text-4xl font-bold text-white leading-tight"
                  >
                    {project.title}
                  </h3>
                </div>

                <div className="flex flex-wrap gap-2 justify-end max-w-[40%]">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{ fontFamily: "'DM Mono', monospace" }}
                      className="px-3 py-1.5 border border-white/15 text-white/40 text-[10px] uppercase tracking-widest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </motion.div>

        {/* Progress bars */}
        <div className="flex items-center gap-2">
          {PROJECTS.map((_, i) => (
            <SegmentBar
              key={i}
              progress={scrollYProgress}
              index={i}
              total={PROJECTS.length}
            />
          ))}
        </div>

      </div>
    </section>
  );
}
