import { motion } from "framer-motion";

export function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#e8e8e8]">

      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.png`}
          alt="Portrait"
          className="w-full h-full object-cover"
        />
        {/* Bottom gradient */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
        {/* Left gradient for name legibility */}
        <div className="absolute inset-y-0 left-0 w-1/2 bg-gradient-to-r from-black/50 to-transparent" />
      </div>

      {/* Name — middle left */}
      <motion.div
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ duration: 0.9, delay: 0.3, ease: [0.16, 1, 0.3, 1] }}
        className="absolute left-6 md:left-10 top-1/2 -translate-y-1/2 z-20"
      >
        <p className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-white/50 mb-2">
          Hello
        </p>
        <h1 className="font-['Inter_Tight'] font-black text-white leading-none">
          <span className="block text-5xl md:text-7xl lg:text-8xl">Hi! I'm</span>
          <span className="block text-6xl md:text-8xl lg:text-9xl text-white">Malik</span>
        </h1>
      </motion.div>

      {/* Title — bottom right */}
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
