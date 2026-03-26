import { motion } from "framer-motion";
import { Linkedin, Twitter, Instagram } from "lucide-react";

export function Hero() {
  return (
    <section className="relative w-full h-screen overflow-hidden bg-[#e8e8e8]">

      {/* Full-bleed photo */}
      <div className="absolute inset-0">
        <img
          src={`${import.meta.env.BASE_URL}images/profile.png`}
          alt="Portrait"
          className="w-full h-full object-cover grayscale"
        />
        {/* Bottom gradient for text readability */}
        <div className="absolute inset-x-0 bottom-0 h-2/5 bg-gradient-to-t from-black/60 to-transparent" />
      </div>

      {/* Top nav overlay */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, delay: 0.2 }}
        className="absolute top-0 inset-x-0 z-20 flex items-center justify-between px-6 md:px-10 h-14 bg-transparent"
      >
        <span className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-black/70">
          © Alex Design &amp; Strategy
        </span>
        <div className="hidden md:flex items-center gap-12">
          <a href="#projects" className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-black/70 hover:text-black transition-colors">Projects</a>
          <a href="#about" className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-black/70 hover:text-black transition-colors">About</a>
        </div>
        <a href="#contact" className="font-['DM_Mono'] text-[11px] uppercase tracking-widest text-black/70 hover:text-black transition-colors hidden md:block">Contact</a>
      </motion.div>

      {/* Social links — bottom left, with text labels */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 left-6 md:left-10 z-20 flex flex-col gap-3"
      >
        {[
          { icon: Linkedin, label: "Linkedin", href: "https://linkedin.com" },
          { icon: Twitter, label: "Twitter", href: "https://twitter.com" },
          { icon: Instagram, label: "Instagram", href: "https://instagram.com" },
        ].map(({ icon: Icon, label, href }) => (
          <a
            key={label}
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-white hover:text-primary transition-colors group"
          >
            <Icon size={15} strokeWidth={1.5} />
            <span className="font-['DM_Mono'] text-[11px] uppercase tracking-widest">
              {label}
            </span>
          </a>
        ))}
      </motion.div>

      {/* Title — bottom right */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.8, delay: 0.6 }}
        className="absolute bottom-8 right-6 md:right-10 z-20 text-right"
      >
        <h2 className="font-['Inter_Tight'] font-bold text-white text-2xl md:text-4xl leading-tight">
          <span className="font-['DM_Mono'] text-base md:text-lg font-normal text-white/70">//</span> Graphic Designer
          <br />
          Drone Pilot
          <br />
          Vibe Coder
        </h2>
      </motion.div>

    </section>
  );
}
