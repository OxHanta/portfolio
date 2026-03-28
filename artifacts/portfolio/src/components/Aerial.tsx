import { useRef } from "react";
import { motion, useScroll, useTransform, useSpring } from "framer-motion";
import { useCursor } from "@/context/CursorContext";

const PHOTOS = [
  { id: 1, aspect: "aspect-[16/10]", w: 380 },
  { id: 2, aspect: "aspect-[4/3]",   w: 280 },
  { id: 3, aspect: "aspect-[16/10]", w: 420 },
  { id: 4, aspect: "aspect-[3/2]",   w: 310 },
  { id: 5, aspect: "aspect-[16/10]", w: 360 },
  { id: 6, aspect: "aspect-[4/3]",   w: 290 },
];

function AerialPhoto({ photo }: { photo: (typeof PHOTOS)[number] }) {
  const { setLabel } = useCursor();

  return (
    <div
      style={{ width: photo.w, flexShrink: 0 }}
      className={`relative ${photo.aspect} bg-[#161616] overflow-hidden cursor-none`}
      onMouseEnter={() => setLabel("View Shot")}
      onMouseLeave={() => setLabel("")}
    >
      <div className="absolute inset-0 flex items-center justify-center">
        <span
          className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/20"
          style={{ letterSpacing: "0.15em" }}
        >
          shot_{String(photo.id).padStart(2, "0")}.jpg
        </span>
      </div>
      <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
    </div>
  );
}

export function Aerial() {
  const { setLabel } = useCursor();
  const sectionRef = useRef<HTMLElement>(null);
  const stripRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: sectionRef,
    offset: ["start end", "end start"],
  });

  const rawStrip = useTransform(scrollYProgress, [0, 1], [60, -60]);
  const stripX = useSpring(rawStrip, { stiffness: 65, damping: 16, mass: 0.7 });

  return (
    <section
      ref={sectionRef}
      className="relative bg-[#0B0B0B] py-28 overflow-hidden"
    >
      {/* Section label */}
      <p className="absolute top-4 left-6 md:left-10 font-['DM_Mono'] text-[11px] uppercase tracking-widest text-[#FF442B]">
        // Aerial Direction
      </p>

      {/* Heading */}
      <div className="px-6 md:px-10 mb-14">
        <h2
          style={{ fontFamily: "'Inter Tight', sans-serif" }}
          className="text-white font-bold text-5xl md:text-6xl lg:text-7xl leading-[0.95] tracking-tight"
        >
          Eyes in the Sky
        </h2>
      </div>

      {/* Featured video placeholder */}
      <div className="px-6 md:px-10 mb-6">
        <div
          className="relative w-full aspect-video bg-[#111111] overflow-hidden cursor-none"
          onMouseEnter={() => setLabel("Play Reel")}
          onMouseLeave={() => setLabel("")}
        >
          <div className="absolute inset-0 bg-gradient-to-br from-[#191919] to-[#090909]" />

          {/* Scanline texture */}
          <div
            className="absolute inset-0 opacity-[0.04] pointer-events-none"
            style={{
              backgroundImage:
                "repeating-linear-gradient(0deg, transparent, transparent 2px, rgba(255,255,255,1) 2px, rgba(255,255,255,1) 3px)",
            }}
          />

          {/* Centre play mark */}
          <div className="absolute inset-0 flex flex-col items-center justify-center gap-5">
            <div className="w-16 h-16 rounded-full border border-white/20 flex items-center justify-center">
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
                <path d="M5 3.5L14.5 9L5 14.5V3.5Z" fill="rgba(255,255,255,0.45)" />
              </svg>
            </div>
            <span
              className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/25"
            >
              aerial_reel.mp4
            </span>
          </div>

          {/* Corner meta */}
          <span className="absolute bottom-5 left-6 font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/30">
            Featured Reel
          </span>
          <span className="absolute bottom-5 right-6 font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/30">
            4K · 2024
          </span>

          {/* Top right tag */}
          <span className="absolute top-5 right-6 font-['DM_Mono'] text-[10px] uppercase tracking-widest text-[#FF442B]/60">
            Drone Footage
          </span>
        </div>
      </div>

      {/* Horizontal photo strip — parallax drift */}
      <motion.div
        ref={stripRef}
        style={{ x: stripX }}
        className="flex gap-4 px-6 md:px-10"
        aria-label="Aerial photo strip"
      >
        {PHOTOS.map((photo) => (
          <AerialPhoto key={photo.id} photo={photo} />
        ))}
      </motion.div>

      {/* Scroll hint */}
      <div className="px-6 md:px-10 mt-5 flex items-center gap-3">
        <div className="h-px w-8 bg-white/20" />
        <span className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/30">
          {PHOTOS.length} Aerial Shots
        </span>
      </div>
    </section>
  );
}
