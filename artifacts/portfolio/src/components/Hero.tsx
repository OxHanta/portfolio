import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";

const CYCLING_WORDS = ["Build", "Code", "Shoot", "Fly"];

export function Hero() {
  const [malikHovered, setMalikHovered] = useState(false);
  const [wordIndex, setWordIndex] = useState(0);

  useEffect(() => {
    const id = setInterval(() => {
      setWordIndex((i) => (i + 1) % CYCLING_WORDS.length);
    }, 1800);
    return () => clearInterval(id);
  }, []);

  return (
    <section className="relative w-full h-screen bg-[#0D0D0D] flex items-center justify-center overflow-hidden">
      {/* Vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background: "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.55) 100%)",
        }}
      />
      {/* Main content — w-fit so container shrinks to text width, mx-auto centers it */}
      <div className="relative z-10 select-none flex flex-col items-start w-fit mx-auto px-6">

        {/* Row 1 — Hello, I'm Malik* */}
        <div className="flex items-baseline flex-wrap gap-x-3">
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
        </div>

        {/* Row 2 — tagline left + I Build right */}
        <div className="flex items-end gap-5 mt-1 mr-[0px] pl-[40px] pr-[40px]">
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
            <span className="relative overflow-hidden" style={{ height: "1.1em", minWidth: "5ch", display: "inline-flex", alignItems: "flex-end" }}>
              <AnimatePresence mode="wait" initial={false}>
                <motion.span
                  key={CYCLING_WORDS[wordIndex]}
                  initial={{ y: "100%", opacity: 0 }}
                  animate={{ y: "0%", opacity: 1 }}
                  exit={{ y: "-100%", opacity: 0 }}
                  transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
                  style={{ display: "inline-block", lineHeight: 1.1 }}
                >
                  <span className="text-[#b8752a]">{CYCLING_WORDS[wordIndex]}</span>
                </motion.span>
              </AnimatePresence>
            </span>
          </span>
        </div>
      </div>
      {/* Hover image — fixed bottom position, animate in/out */}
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
      {/* Bottom metadata */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-between px-6 md:px-10 z-10 pointer-events-none">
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
      </div>
    </section>
  );
}
