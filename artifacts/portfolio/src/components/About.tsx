import { motion } from "framer-motion";
import { ArrowRight } from "lucide-react";

export function About() {
  return (
    <section id="about" className="py-24 px-6 md:px-12 bg-white relative z-10">
      <div className="max-w-7xl mx-auto">
        
        <div className="border-t border-border pt-8 mb-16">
          <p className="font-mono text-sm text-black uppercase tracking-widest">
            // Intro
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-12 gap-12">
          <div className="md:col-span-8 md:col-start-3">
            <motion.h2 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8 }}
              className="text-3xl md:text-5xl lg:text-6xl font-display font-bold text-black leading-tight mb-10"
            >
              I'm a versatile designer who partners with founders to turn ideas into real products. I focus on clear interfaces, sharp decisions, and fast execution.
            </motion.h2>

            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.8, delay: 0.2 }}
            >
              <p className="text-lg md:text-xl text-muted-foreground font-sans max-w-3xl mb-12 leading-relaxed">
                Whether you're starting from scratch or looking to elevate an existing platform, I bring your vision to life with design that is both beautiful and functional. Let's build something people want to use.
              </p>

              <a 
                href="#projects" 
                className="inline-flex items-center gap-2 text-primary font-bold text-lg hover:gap-4 transition-all duration-300"
              >
                See my Work <ArrowRight size={24} />
              </a>
            </motion.div>
          </div>
        </div>

      </div>
    </section>
  );
}
