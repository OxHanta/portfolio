import { motion } from "framer-motion";

export function About() {
  const skills = [
    "Creative Direction",
    "Cinematography",
    "Motion Graphics",
    "VFX & Post",
    "Editorial Design",
    "Color Grading"
  ];

  return (
    <section id="about" className="py-32 px-6 md:px-12 bg-background relative z-10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row gap-16 items-center">
        
        <motion.div 
          initial={{ opacity: 0, x: -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1 }}
          className="w-full md:w-1/2 relative group"
        >
          <div className="absolute inset-0 bg-primary/10 translate-x-4 translate-y-4 rounded-lg transition-transform duration-500 group-hover:translate-x-2 group-hover:translate-y-2"></div>
          <div className="relative overflow-hidden rounded-lg aspect-[3/4]">
            {/* Dark cinematic filter over the image */}
            <div className="absolute inset-0 bg-black/20 mix-blend-multiply z-10 group-hover:bg-transparent transition-all duration-700"></div>
            <img 
              src={`${import.meta.env.BASE_URL}images/profile.png`} 
              alt="Portrait of the artist" 
              className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 scale-105 group-hover:scale-100"
            />
          </div>
        </motion.div>

        <motion.div 
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 1, delay: 0.2 }}
          className="w-full md:w-1/2 flex flex-col justify-center"
        >
          <h2 className="text-4xl md:text-6xl font-display mb-8">
            BEYOND <br/><span className="italic text-muted-foreground">THE LENS</span>
          </h2>
          
          <div className="space-y-6 text-lg text-muted-foreground font-sans font-light leading-relaxed">
            <p>
              I am a multidisciplinary artist focused on exploring the tension between light, motion, and human emotion. My work spans across digital landscapes, blending analog textures with cutting-edge VFX.
            </p>
            <p>
              With over a decade of experience in creative direction and cinematography, I strive to build immersive worlds that challenge perceptions and leave a lingering atmospheric resonance.
            </p>
          </div>

          <div className="mt-12 flex flex-wrap gap-3">
            {skills.map((skill, index) => (
              <motion.span
                key={skill}
                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.4, delay: 0.4 + (index * 0.1) }}
                className="px-4 py-2 border border-white/10 rounded-full text-sm font-sans tracking-wide text-white/80 bg-white/5 hover:bg-white hover:text-black transition-colors duration-300 cursor-default"
              >
                {skill}
              </motion.span>
            ))}
          </div>
        </motion.div>

      </div>
    </section>
  );
}
