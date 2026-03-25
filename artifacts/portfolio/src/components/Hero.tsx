import { motion, useScroll, useTransform } from "framer-motion";
import { Twitter, Linkedin, Instagram } from "lucide-react";
import { useRef } from "react";

export function Hero() {
  const ref = useRef(null);
  const { scrollY } = useScroll();
  
  // Create a parallax effect for the frame, but background stays static
  const yFrame = useTransform(scrollY, [0, 1000], [0, 100]);

  return (
    <section ref={ref} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white pt-20">
      {/* Background massive text */}
      <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden pointer-events-none">
        <h1 className="text-[15vw] md:text-[22vw] font-display font-black text-black whitespace-nowrap opacity-10 leading-none">
          ALEX GRAHAM
        </h1>
      </div>

      {/* Foreground Browser Frame */}
      <motion.div 
        style={{ y: yFrame }}
        initial={{ opacity: 0, y: 40 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
        className="relative z-10 w-[90%] md:w-[80%] max-w-5xl h-[70vh] max-h-[800px] border border-[#e5e5e5] rounded-xl bg-white shadow-2xl shadow-black/5 overflow-hidden flex flex-col"
      >
        {/* Frame Top Bar */}
        <div className="h-12 border-b border-[#e5e5e5] flex items-center justify-between px-6 bg-white/50 backdrop-blur-sm z-20 relative">
          <span className="font-mono text-[10px] md:text-xs uppercase tracking-wider text-black">
            © Alex Design & Strategy
          </span>
          <div className="hidden md:flex gap-6">
            <a href="#about" className="font-mono text-xs uppercase text-black hover:text-primary transition-colors">About</a>
            <a href="#projects" className="font-mono text-xs uppercase text-black hover:text-primary transition-colors">Projects</a>
            <a href="#contact" className="font-mono text-xs uppercase text-black hover:text-primary transition-colors">Contact</a>
          </div>
        </div>

        {/* Frame Content */}
        <div className="relative flex-1 bg-[#f5f5f5] overflow-hidden">
          <img 
            src={`${import.meta.env.BASE_URL}images/profile.png`} 
            alt="Alex Graham Portrait" 
            className="w-full h-full object-cover grayscale"
          />
          
          {/* Dark gradient overlay at bottom for text readability */}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent"></div>

          {/* Social Icons Bottom Left */}
          <div className="absolute bottom-8 left-6 flex flex-col gap-4">
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Twitter size={20} />
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Linkedin size={20} />
            </a>
            <a href="#" className="text-white hover:text-primary transition-colors">
              <Instagram size={20} />
            </a>
          </div>

          {/* Title Bottom Right */}
          <div className="absolute bottom-8 right-6 text-right">
            <h2 className="text-white font-display font-bold text-2xl md:text-4xl leading-tight">
              Web Designer <br />
              Art Director
            </h2>
          </div>
        </div>
      </motion.div>
    </section>
  );
}
