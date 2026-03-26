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
        {/* Bottom gradient for text readability */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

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
