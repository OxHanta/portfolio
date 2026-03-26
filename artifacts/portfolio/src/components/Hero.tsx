import { motion, useMotionValue, useSpring, useTransform } from "framer-motion";

export function Hero() {
  const mouseX = useMotionValue(0.5);
  const mouseY = useMotionValue(0.5);

  const springCfg = { stiffness: 60, damping: 18, mass: 0.8 };
  const smoothX = useSpring(mouseX, springCfg);
  const smoothY = useSpring(mouseY, springCfg);

  // Photo parallax — moves opposite to cursor
  const photoX = useTransform(smoothX, [0, 1], [12, -12]);
  const photoY = useTransform(smoothY, [0, 1], [8, -8]);

  // Name block tilts subtly toward cursor
  const tiltX = useTransform(smoothY, [0, 1], [4, -4]);
  const tiltY = useTransform(smoothX, [0, 1], [-6, 6]);

  // Spotlight follows cursor
  const spotX = useTransform(smoothX, [0, 1], [0, 100]);
  const spotY = useTransform(smoothY, [0, 1], [0, 100]);

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const { left, top, width, height } = e.currentTarget.getBoundingClientRect();
    mouseX.set((e.clientX - left) / width);
    mouseY.set((e.clientY - top) / height);
  };

  const handleMouseLeave = () => {
    mouseX.set(0.5);
    mouseY.set(0.5);
  };

  return (
    <section
      className="relative w-full h-screen overflow-hidden bg-[#0a0a0a]"
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
    >
      {/* Full-bleed photo with parallax */}
      <motion.div
        className="absolute inset-[-24px]"
        style={{ x: photoX, y: photoY }}
      >
        <img
          src={`${import.meta.env.BASE_URL}images/profile.png`}
          alt="Portrait"
          className="w-full h-full object-cover"
        />
      </motion.div>

      {/* Cursor spotlight */}
      <motion.div
        className="absolute inset-0 pointer-events-none z-10"
        style={{
          background: useTransform(
            [spotX, spotY],
            ([x, y]) =>
              `radial-gradient(circle 380px at ${x}% ${y}%, rgba(255,68,43,0.18) 0%, transparent 70%)`
          ),
        }}
      />

      {/* Gradients */}
      <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/70 to-transparent z-10" />
      <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/55 to-transparent z-10" />

      {/* Name — middle left, inverted blend */}
      <motion.div
        className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-20"
        style={{
          rotateX: tiltX,
          rotateY: tiltY,
          transformPerspective: 800,
          mixBlendMode: "difference",
        }}
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
      >
        <h1 className="text-white leading-none" style={{ color: "white" }}>
          <span className="block font-['Inter_Tight'] font-black text-5xl md:text-7xl lg:text-8xl">
            Hi!
          </span>
          <span className="block font-['Inter'] font-normal italic text-5xl md:text-7xl lg:text-8xl tracking-tight">
            I'm Malik
          </span>
        </h1>
      </motion.div>

      {/* Roles — bottom right */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 right-6 md:right-10 z-20 text-right"
      >
        <h2 className="font-['Inter_Tight'] font-bold text-white text-2xl md:text-4xl leading-tight">
          <span className="font-['DM_Mono'] text-2xl md:text-4xl font-bold text-white">//</span> Graphic Designer
          <br />
          Drone Pilot
          <br />
          Vibe Coder
        </h2>
      </motion.div>
    </section>
  );
}
