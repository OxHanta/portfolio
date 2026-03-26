import { useRef } from "react";
import { motion, useScroll, useTransform, MotionValue } from "framer-motion";
import { ArrowRight } from "lucide-react";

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
  const start = index / total;
  const end = (index + 1) / total;

  const color = useTransform(
    progress,
    [Math.max(0, start - 0.05), start, (start + end) / 2, end],
    ["#2e2e2e", "#FF442B", "#FF442B", "#ffffff"]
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
    offset: ["start end", "end start"],
  });

  const words = SENTENCE.split(" ");

  return (
    <section
      id="about"
      ref={containerRef}
      className="relative bg-[#0C0C0C]"
      style={{ minHeight: "220vh" }}
    >
      <div className="sticky top-0 h-screen flex flex-col justify-center px-6 md:px-12">
        <div className="max-w-6xl mx-auto w-full">

          <motion.p
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-primary mb-10"
          >
            // Intro
          </motion.p>

          <h2 className="font-['Inter_Tight'] font-bold text-4xl md:text-6xl lg:text-7xl leading-tight mb-14">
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

          <motion.a
            href="#projects"
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="inline-flex items-center gap-2 text-white font-['DM_Mono'] text-[11px] uppercase tracking-widest hover:text-primary hover:gap-4 transition-all duration-300"
          >
            See my Work <ArrowRight size={14} />
          </motion.a>

        </div>
      </div>
    </section>
  );
}
