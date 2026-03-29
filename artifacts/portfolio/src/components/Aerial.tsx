import { useRef } from "react";
import {
  motion,
  useAnimationFrame,
  useMotionValue,
  useScroll,
  useSpring,
  useTransform,
  useVelocity,
  wrap,
} from "framer-motion";
import { useCursor } from "@/context/CursorContext";

const DRONE_IMGS = [
  "https://images.unsplash.com/photo-1765475467677-579353b25ce0?q=80&w=1074&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1770770155448-8461474b4e7a?q=80&w=1074&auto=format&fit=crop",
  "https://images.unsplash.com/photo-1767915701832-9cd6751fe4ff?q=80&w=627&auto=format&fit=crop",
];

const PHOTOS = [
  { id: 1, aspect: "aspect-[16/10]", w: 380, src: DRONE_IMGS[0] },
  { id: 2, aspect: "aspect-[4/3]",   w: 280, src: DRONE_IMGS[1] },
  { id: 3, aspect: "aspect-[16/10]", w: 420, src: DRONE_IMGS[2] },
  { id: 4, aspect: "aspect-[3/2]",   w: 310, src: DRONE_IMGS[0] },
  { id: 5, aspect: "aspect-[16/10]", w: 360, src: DRONE_IMGS[1] },
  { id: 6, aspect: "aspect-[4/3]",   w: 290, src: DRONE_IMGS[2] },
];

// 4 copies for seamless wrap
const STRIP = [...PHOTOS, ...PHOTOS, ...PHOTOS, ...PHOTOS];

export function Aerial() {
  const { setLabel } = useCursor();
  const isPaused = useRef(false);

  /* ── infinite scroll (same pattern as Ticker) ── */
  const baseX = useMotionValue(0);
  const { scrollY } = useScroll();
  const scrollVelocity = useVelocity(scrollY);
  const smoothVelocity = useSpring(scrollVelocity, { damping: 60, stiffness: 300 });
  const velocityFactor = useTransform(
    smoothVelocity,
    [-2000, 0, 2000],
    [-3, 0, 3],
    { clamp: false }
  );

  // each copy is 25 % of 4× track → wrap between -25 and 0
  const x = useTransform(baseX, (v) => `${wrap(-25, 0, v)}%`);

  const BASE_SPEED = -0.9; // px-% per second — slower & more cinematic than Ticker

  useAnimationFrame((_t, delta) => {
    if (isPaused.current) return;
    const vf = velocityFactor.get();
    baseX.set(baseX.get() + BASE_SPEED * (delta / 1000) * (1 + vf));
  });

  return (
    <section className="relative bg-[#0B0B0B] py-28 overflow-hidden">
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
      <div className="px-6 md:px-10 mb-10">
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
            <span className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/25">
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
          <span className="absolute top-5 right-6 font-['DM_Mono'] text-[10px] uppercase tracking-widest text-[#FF442B]/60">
            Drone Footage
          </span>
        </div>
      </div>

      {/* ── Infinite auto-scroll photo strip ── */}
      <div
        className="w-full overflow-hidden cursor-none select-none"
        onMouseEnter={() => {
          isPaused.current = true;
          setLabel("View Shot");
        }}
        onMouseLeave={() => {
          isPaused.current = false;
          setLabel("");
        }}
      >
        <motion.div
          style={{ x }}
          className="flex items-stretch gap-4 w-max"
        >
          {STRIP.map((photo, i) => (
            <div
              key={i}
              style={{ width: photo.w, flexShrink: 0 }}
              className={`relative ${photo.aspect} bg-[#161616] overflow-hidden`}
            >
              <img
                src={photo.src}
                alt={`Aerial shot ${photo.id}`}
                draggable={false}
                className="absolute inset-0 w-full h-full object-cover"
              />
              <div className="absolute inset-0 bg-gradient-to-b from-transparent via-transparent to-black/40 pointer-events-none" />
            </div>
          ))}
        </motion.div>
      </div>

      {/* Strip meta */}
      <div className="px-6 md:px-10 mt-5 flex items-center gap-3">
        <div className="h-px w-8 bg-white/20" />
        <span className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-white/30">
          {PHOTOS.length} Aerial Shots
        </span>
      </div>
    </section>
  );
}
