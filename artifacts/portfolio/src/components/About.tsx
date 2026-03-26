import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";

const SENTENCE =
  "I'm a versatile designer who partners with founders to turn ideas into real products. I focus on clear interfaces, sharp decisions, and fast execution.";

function Word({
  word,
  progress,
  index,
  total,
}: {
  word: string;
  progress: MotionValue<number>;
  index: number;
  total: number;
}) {
  const pct = index / total;
  const color = useTransform(
    progress,
    [Math.max(0, pct - 0.12), pct, Math.min(1, pct + 0.12)],
    ["#2a2a2a", "#FF442B", "#ffffff"]
  );

  return (
    <motion.span style={{ color }} className="inline">
      {word}{" "}
    </motion.span>
  );
}

export function About() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 0.8", "end 0.2"],
  });

  const words = SENTENCE.split(" ");

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#0C0C0C]"
      style={{ minHeight: "160vh" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-16 overflow-hidden">
        <div className="max-w-5xl mx-auto w-full">

          <p className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-primary mb-10">
            // Intro
          </p>

          <h2 className="font-['Inter_Tight'] font-bold text-4xl md:text-6xl lg:text-7xl leading-[1.05] mb-10 text-center">
            {words.map((word, i) => (
              <Word
                key={i}
                word={word}
                progress={scrollYProgress}
                index={i}
                total={words.length}
              />
            ))}
          </h2>

          <div className="flex flex-col md:flex-row items-center justify-between gap-6 mt-8">
            <p className="text-[#555] font-['Inter'] text-sm md:text-base leading-relaxed max-w-sm">
              Bringing your vision to life quickly and efficiently — whether it's branding, apps, or websites — I've got it covered, delivering smooth and effective solutions from start to finish.
            </p>

            <motion.a
              href="#projects"
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.3 }}
              className="shrink-0 inline-flex items-center gap-2 border border-white/30 text-white font-['DM_Mono'] text-[11px] uppercase tracking-widest px-6 py-3 rounded-full hover:bg-white hover:text-black transition-all duration-300"
            >
              See my Work
            </motion.a>
          </div>

        </div>
      </div>
    </section>
  );
}
