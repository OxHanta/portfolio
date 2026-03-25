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
    <section id="projects" className="py-24 px-6 md:px-12 bg-white relative z-10">
      <div className="max-w-7xl mx-auto">
        <div className="border-t border-border pt-8 mb-16">
          <p className="font-mono text-sm text-black uppercase tracking-widest">
            // Projects
          </p>
        </div>

        <div className="flex flex-col gap-24">
          {PROJECTS.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: 0.1 }}
              className="flex flex-col lg:flex-row gap-12 items-center group cursor-pointer"
            >
              <div className="w-full lg:w-7/12 overflow-hidden bg-[#f5f5f5] aspect-[4/3] md:aspect-[16/9] lg:aspect-[4/3]">
                <img
                  src={`${import.meta.env.BASE_URL}images/${project.img}`}
                  alt={project.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
              </div>
              <div className="w-full lg:w-5/12 flex flex-col justify-center">
                <span className="font-mono text-sm text-muted-foreground mb-4">({project.year})</span>
                <h3 className="text-4xl md:text-5xl font-display font-bold text-black mb-6 group-hover:text-primary transition-colors">
                  {project.title}
                </h3>
                <p className="text-lg text-muted-foreground font-sans mb-8">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-4 py-2 bg-black text-white text-xs font-mono uppercase tracking-wider"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}
