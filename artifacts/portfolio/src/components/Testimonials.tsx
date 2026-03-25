import { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, ArrowRight } from "lucide-react";

const TESTIMONIALS = [
  {
    id: 1,
    quote: "Alex transformed our brand identity completely. The new design language perfectly captures our vision and has significantly improved our user engagement.",
    author: "Maya Lopez",
    title: "CEO, Fundwizz",
  },
  {
    id: 2,
    quote: "Working with Alex was a seamless experience. His attention to detail and strategic approach helped us launch our product weeks ahead of schedule.",
    author: "David Chen",
    title: "Founder, TechFlow",
  },
  {
    id: 3,
    quote: "An exceptional designer who truly understands how to balance aesthetic beauty with functional usability. I highly recommend Alex for any digital project.",
    author: "Sarah Jenkins",
    title: "Marketing Director, Horizon",
  },
];

export function Testimonials() {
  const [current, setCurrent] = useState(0);

  const next = () => setCurrent((c) => (c + 1) % TESTIMONIALS.length);
  const prev = () => setCurrent((c) => (c - 1 + TESTIMONIALS.length) % TESTIMONIALS.length);

  return (
    <section className="py-24 px-6 md:px-12 bg-white relative z-10 border-t border-border">
      <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
        
        <div className="mb-12 font-mono text-sm text-black">
          {String(current + 1).padStart(2, '0')} / {String(TESTIMONIALS.length).padStart(2, '0')}
        </div>

        <div className="min-h-[200px] flex items-center justify-center mb-12">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
            >
              <h3 className="text-2xl md:text-4xl lg:text-5xl font-display font-medium italic text-black leading-tight">
                "{TESTIMONIALS[current].quote}"
              </h3>
            </motion.div>
          </AnimatePresence>
        </div>

        <div className="mb-12">
          <p className="font-mono text-lg text-black font-bold mb-1">
            // {TESTIMONIALS[current].author}
          </p>
          <p className="text-muted-foreground font-sans">
            {TESTIMONIALS[current].title}
          </p>
        </div>

        <div className="flex items-center gap-6">
          <button 
            onClick={prev}
            className="w-12 h-12 rounded-full border border-black flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
          >
            <ArrowLeft size={20} />
          </button>
          
          <div className="flex gap-4">
            {TESTIMONIALS.map((_, i) => (
              <button 
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-12 h-12 rounded-full overflow-hidden border-2 transition-all ${
                  i === current ? 'border-primary scale-110' : 'border-transparent opacity-50 hover:opacity-100'
                }`}
              >
                <img 
                  src={`${import.meta.env.BASE_URL}images/profile.png`} 
                  alt="Profile" 
                  className="w-full h-full object-cover grayscale"
                />
              </button>
            ))}
          </div>

          <button 
            onClick={next}
            className="w-12 h-12 rounded-full border border-black flex items-center justify-center text-black hover:bg-black hover:text-white transition-colors"
          >
            <ArrowRight size={20} />
          </button>
        </div>

      </div>
    </section>
  );
}
