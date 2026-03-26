import { useState, useRef } from "react";
import { motion, AnimatePresence } from "framer-motion";

export function Hero() {
  const [malikHovered, setMalikHovered] = useState(false);
  const [imgPos, setImgPos] = useState({ x: 0, y: 0 });
  const sectionRef = useRef<HTMLElement>(null);

  const handleMalikMove = (e: React.MouseEvent) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    setImgPos({
      x: e.clientX - rect.left,
      y: e.clientY - rect.top,
    });
  };

  return (
    <section
      ref={sectionRef}
      className="relative w-full h-screen bg-[#0D0D0D] flex items-center justify-center overflow-hidden"
      onMouseMove={malikHovered ? handleMalikMove : undefined}
    >
      {/* Subtle noise/vignette */}
      <div
        className="absolute inset-0 pointer-events-none z-0"
        style={{
          background:
            "radial-gradient(ellipse at center, transparent 40%, rgba(0,0,0,0.6) 100%)",
        }}
      />

      {/* Main content */}
      <div className="relative z-10 text-center select-none px-6">

        {/* Row 1 — Hello, I'm Malik* */}
        <div className="flex items-baseline justify-center flex-wrap gap-x-4 gap-y-1">
          <span
            style={{ fontFamily: "'Antic', sans-serif" }}
            className="text-5xl md:text-7xl xl:text-8xl text-white leading-none"
          >
            Hello,
          </span>

          <span
            style={{ fontFamily: "'Gluten', cursive" }}
            className="relative text-5xl md:text-7xl xl:text-8xl text-white font-black leading-none cursor-default"
            onMouseEnter={() => setMalikHovered(true)}
            onMouseLeave={() => setMalikHovered(false)}
          >
            I'm Malik
            <sup
              style={{ fontFamily: "'Gluten', cursive" }}
              className="text-[#B8752A] text-2xl md:text-4xl font-black align-super ml-0.5"
            >
              *
            </sup>
          </span>
        </div>

        {/* Row 2 — tagline + I Build */}
        <div className="flex items-end justify-center gap-6 md:gap-10 mt-3 flex-wrap">
          <p
            style={{ fontFamily: "'Chivo Mono', monospace" }}
            className="text-xs md:text-sm text-white/50 leading-snug text-right italic"
          >
            bringing ideas to life
            <br />
            across every medium
          </p>
          <span
            style={{ fontFamily: "'Chivo Mono', monospace" }}
            className="text-5xl md:text-7xl xl:text-8xl text-white font-black leading-none tracking-tight"
          >
            I&nbsp;&nbsp;Build
          </span>
        </div>
      </div>

      {/* Hover image — follows cursor */}
      <AnimatePresence>
        {malikHovered && (
          <motion.div
            className="absolute z-30 pointer-events-none"
            style={{
              left: imgPos.x,
              top: imgPos.y,
              transform: "translate(-50%, -110%)",
            }}
            initial={{ opacity: 0, scale: 0.88, y: 12 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.88, y: 12 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
          >
            <img
              src={`${import.meta.env.BASE_URL}images/malik-hover.png`}
              alt="Malik"
              className="w-[480px] max-w-[80vw] rounded-2xl"
              draggable={false}
            />
          </motion.div>
        )}
      </AnimatePresence>

      {/* Bottom nav hint */}
      <div className="absolute bottom-8 left-0 right-0 flex justify-between items-end px-6 md:px-10 z-10">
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
