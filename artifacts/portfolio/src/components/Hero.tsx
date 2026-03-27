import { useState, useEffect, useRef } from "react";
import {
  motion,
  AnimatePresence,
  useScroll,
  useTransform,
  useSpring,
  useMotionValue,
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

  // Row 1 drifts left as you scroll
  const rawRow1X = useTransform(scrollYProgress, [0, 1], [0, -160]);
  const row1X = useSpring(rawRow1X, { stiffness: 80, damping: 20 });

  // Row 2 drifts right as you scroll
  const rawRow2X = useTransform(scrollYProgress, [0, 1], [0, 160]);
  const row2X = useSpring(rawRow2X, { stiffness: 80, damping: 20 });

  // Bottom meta fades out as you scroll
  const metaOpacity = useTransform(scrollYProgress, [0, 0.3], [1, 0]);

  // Mouse tilt tracking — normalised -1 to +1
  const tiltX = useMotionValue(0);
  const tiltY = useMotionValue(0);
  const rotateY = useSpring(useTransform(tiltX, [-1, 1], [-14, 14]), { stiffness: 90, damping: 18 });
  const rotateX = useSpring(useTransform(tiltY, [-1, 1], [8, -8]),  { stiffness: 90, damping: 18 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    tiltX.set(((e.clientX - rect.left) / rect.width)  * 2 - 1);
    tiltY.set(((e.clientY - rect.top)  / rect.height) * 2 - 1);
  };

  const handleMouseLeave = () => {
    tiltX.set(0);
    tiltY.set(0);
  };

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
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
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

        {/* Row 1 — drifts left on scroll */}
        <motion.div
          style={{ x: row1X }}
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

        {/* Row 2 — drifts right on scroll */}
        <motion.div
          style={{ x: row2X }}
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

      {/* Hover photos — 6 images fan out from centre */}
      <AnimatePresence>
        {malikHovered && (
          <>
            {[
              // src,          w,   h,   left,  top,   tX,     tY,     iX,   iY,    perspective, delay
              ["malik-2.png", 155, 165, "10%", "50%", "0%",  "-50%",  210,   0,    700,  0     ],
              ["malik-1.png", 150, 160, "50%", "22%", "-50%","0%",    0,    150,   900,  0.06  ],
              ["malik-3.png", 150, 160, "50%", "72%", "-50%","0%",    0,   -150,   800,  0.10  ],
              ["malik-4.png", 148, 158, "84%", "25%", "-50%","0%",   -180,  140,   750,  0.14  ],
              ["malik-5.png", 148, 158, "10%", "70%", "0%",  "0%",    200, -110,   850,  0.18  ],
              ["malik-6.png", 148, 158, "84%", "68%", "-50%","0%",   -180, -110,   800,  0.22  ],
            ].map(([src, w, h, left, top, tX, tY, iX, iY, persp, delay]) => (
              <motion.img
                key={src as string}
                src={`${import.meta.env.BASE_URL}images/${src}`}
                alt="Malik"
                draggable={false}
                className="absolute z-20 pointer-events-none rounded-2xl object-cover"
                style={{
                  width: w as number,
                  height: h as number,
                  left: left as string,
                  top: top as string,
                  translateX: tX as string,
                  translateY: tY as string,
                  rotateY,
                  rotateX,
                  transformPerspective: persp as number,
                }}
                initial={{ opacity: 0, x: iX as number, y: iY as number }}
                animate={{ opacity: 1, x: 0, y: 0 }}
                exit={{   opacity: 0, x: iX as number, y: iY as number }}
                transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1], delay: delay as number }}
              />
            ))}
          </>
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
