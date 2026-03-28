import { motion } from "framer-motion";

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

export function Projects() {
  return (
    <section id="projects" className="relative bg-[#0D0D0D] py-24 px-6 md:px-16">
      <p className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-[#FF442B] mb-16">
        // Projects
      </p>

      <div className="max-w-6xl mx-auto flex flex-col">
        {PROJECTS.map((project, idx) => {
          const flip = idx % 2 === 1;
          return (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-80px" }}
              transition={{ duration: 0.7, ease: [0.16, 1, 0.3, 1] }}
              className={`flex flex-col ${flip ? "lg:flex-row-reverse" : "lg:flex-row"} gap-10 items-center border-t border-white/10 py-16 group`}
            >
              {/* Image */}
              <div className="w-full lg:w-3/5 overflow-hidden bg-[#1a1a1a] aspect-video">
                <img
                  src={`${import.meta.env.BASE_URL}images/${project.img}`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>

              {/* Text */}
              <div className={`w-full lg:w-2/5 flex flex-col justify-center ${flip ? "lg:pr-10" : "lg:pl-4"}`}>
                <span
                  style={{ fontFamily: "'DM Mono', monospace" }}
                  className="text-[11px] uppercase tracking-widest text-white/30 mb-4"
                >
                  ({project.year})
                </span>
                <h3
                  style={{ fontFamily: "'Inter Tight', sans-serif" }}
                  className="text-4xl md:text-5xl font-bold text-white mb-5 leading-tight group-hover:text-[#FF442B] transition-colors duration-300"
                >
                  {project.title}
                </h3>
                <p
                  style={{ fontFamily: "'Inter', sans-serif" }}
                  className="text-white/50 text-base leading-relaxed mb-8"
                >
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      style={{ fontFamily: "'DM Mono', monospace" }}
                      className="px-3 py-1.5 border border-white/15 text-white/50 text-[10px] uppercase tracking-widest"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          );
        })}
      </div>
    </section>
  );
}
