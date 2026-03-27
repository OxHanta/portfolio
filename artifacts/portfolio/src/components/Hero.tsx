import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
} from "framer-motion";

const CYCLING_WORDS = ["Design", "Code", "Shoot", "Fly"];
const GLITCH_CHARS = "!<>-_\\/[]{}=+*^?#@%&$";

function useScramble(target: string) {
  const [display, setDisplay] = useState(target);
  const iterRef = useRef(0);
  const idRef = useRef<ReturnType<typeof setInterval> | null>(null);

  useEffect(() => {
    iterRef.current = 0;
    if (idRef.current) clearInterval(idRef.current);

    idRef.current = setInterval(() => {
      const iter = iterRef.current;
      const maxIter = target.length * 4;

      setDisplay(
        target
          .split("")
          .map((char, i) => {
            if (char === " ") return " ";
            if (i < Math.floor(iter / 4)) return char;
            return GLITCH_CHARS[Math.floor(Math.random() * GLITCH_CHARS.length)];
          })
          .join("")
      );

      iterRef.current++;
      if (iter >= maxIter) {
        setDisplay(target);
        if (idRef.current) clearInterval(idRef.current);
      }
    }, 35);

    return () => {
      if (idRef.current) clearInterval(idRef.current);
    };
  }, [target]);

  return display;
}

export function Hero() {
  const [malikHovered, setMalikHovered] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);
  const scrambled = useScramble(CYCLING_WORDS[wordIndex]);
  const sectionRef = useRef<HTMLElement>(null);

  // Scroll tracking scoped to the hero section
  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start start", "end start"],
  });

  // Row 1 drifts up faster — feels further away (background layer)
  const rawRow1Y = useTransform(scrollYProgress, [0, 1], [0, -180]);
  const row1Y = useSpring(rawRow1Y, { stiffness: 80, damping: 20 });

  // Row 2 drifts up slower — feels closer (foreground layer)
  const rawRow2Y = useTransform(scrollYProgress, [0, 1], [0, -80]);
  const row2Y = useSpring(rawRow2Y, { stiffness: 80, damping: 20 });

  // Bottom meta fades out as you scroll
  const metaOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
    }, 3000);
    return () => clearInterval(id);
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#0D0D0D] flex items-center justify-center overflow-hidden"
    >
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 select-none flex flex-col items-start w-fit mx-auto px-6">

        {/* Row 1 — parallax layer (moves faster = feels deeper) */}
        <motion.div
          style={{ y: row1Y }}
          className="flex items-baseline flex-wrap gap-x-3"
        >
          <span
            style={{ fontFamily: "'Antic', sans-serif" }}
            className="text-5xl md:text-6xl xl:text-7xl text-white leading-none"
          >
            Hello,
          </span>

          <span
            style={{ fontFamily: "'Gluten', cursive" }}
            className="relative text-4xl md:text-5xl xl:text-6xl text-white font-black leading-none cursor-default"
            onMouseEnter={() => setMalikHovered(true)}
            onMouseLeave={() => setMalikHovered(false)}
          >
            I'm Malik
            <sup
              style={{ fontFamily: "'Gluten', cursive" }}
              className="text-[#B8752A] text-xl md:text-2xl font-black align-super ml-0.5"
            >
              *
            </sup>
          </span>
        </motion.div>

        {/* Row 2 — parallax layer (moves slower = feels closer) */}
        <motion.div
          style={{ y: row2Y }}
          className="flex items-end gap-5 mt-1 pl-[40px] pr-[40px]"
        >
          <p
            style={{ fontFamily: "'Nunito', sans-serif" }}
            className="text-xs md:text-sm text-white/50 leading-snug font-normal shrink-0"
          >
            bringing ideas to life
            <br />
            across every medium
          </p>
          <span
            style={{ fontFamily: "'Chivo Mono', monospace" }}
            className="flex items-end gap-3 text-4xl md:text-5xl xl:text-6xl text-white font-black leading-none tracking-tight"
          >
            I
            <AnimatePresence mode="wait" initial={false}>
              <motion.span
                key={CYCLING_WORDS[wordIndex]}
                className="text-[#FF442B] inline-block"
                style={{ minWidth: "6ch", lineHeight: 1.1 }}
                initial={{ opacity: 0, x: -6 }}
                animate={{
                  opacity: [0, 1, 0.7, 1, 0.85, 1],
                  x: [-6, 3, -2, 1, 0],
                  filter: [
                    "blur(4px) brightness(2)",
                    "blur(1px) brightness(1.5)",
                    "blur(0px) brightness(1)",
                    "blur(2px) brightness(1.8)",
                    "blur(0px) brightness(1)",
                  ],
                }}
                exit={{ opacity: 0, x: 6, filter: "blur(6px)" }}
                transition={{ duration: 0.5, ease: "easeOut" }}
              >
                {scrambled}
              </motion.span>
            </AnimatePresence>
          </span>
        </motion.div>
      </div>

      {/* Hover image — fixed bottom position */}
      <AnimatePresence>
        {malikHovered && (
          <motion.div
            className="absolute z-20 pointer-events-none"
            style={{ bottom: "6%", left: "50%", x: "-50%" }}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 30 }}
            transition={{ duration: 0.3, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/malik-hover.png`}
              alt="Malik"
              className="w-[65vw] max-w-3xl"
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom metadata — fades as you scroll */}
      <motion.div
        style={{ opacity: metaOpacity }}
        className="absolute bottom-8 left-0 right-0 flex justify-between px-6 md:px-10 z-10 pointer-events-none"
      >
        <span
          style={{ fontFamily: "'Chivo Mono', monospace" }}
          className="text-[10px] uppercase tracking-widest text-white/30"
        >
          © Malik · 2026
        </span>
        <span
          style={{ fontFamily: "'Chivo Mono', monospace" }}
          className="text-[10px] uppercase tracking-widest text-white/30"
        >
          Scroll ↓
        </span>
      </motion.div>
    </section>
  );
}
