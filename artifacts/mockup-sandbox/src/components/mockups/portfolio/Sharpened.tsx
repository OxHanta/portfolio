import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Twitter, Linkedin, Instagram, ArrowRight, ArrowLeft } from "lucide-react";

export function Sharpened() {
  const heroRef = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: heroRef,
    offset: ["start start", "end start"],
  });
  const yFrame = useTransform(scrollYProgress, [0, 1], [0, 150]);

  return (
    <div className="min-h-screen bg-white text-black font-['Inter'] selection:bg-[#FF442B] selection:text-white overflow-x-hidden">
      <style>{`
        @keyframes marquee {
          0% { transform: translateX(0%); }
          100% { transform: translateX(-50%); }
        }
        .animate-marquee {
          animation: marquee 25s linear infinite;
        }
      `}</style>

      {/* Hero Section */}
      <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden bg-white pt-12 md:pt-20">
        {/* Background massive text */}
        <div className="absolute inset-0 flex items-center justify-center z-0 overflow-hidden pointer-events-none">
          <h1 className="text-[15vw] md:text-[22vw] font-['Inter_Tight'] font-black text-black whitespace-nowrap opacity-[0.18] leading-none select-none tracking-tighter">
            ALEX GRAHAM
          </h1>
        </div>

        {/* Foreground Browser Frame */}
        <motion.div 
          style={{ y: yFrame }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[92%] md:w-[80%] max-w-[1000px] h-[75vh] max-h-[850px] border border-[#d4d4d4] rounded-xl bg-white shadow-[0_4px_24px_rgba(0,0,0,0.08)] overflow-hidden flex flex-col"
        >
          {/* Frame Top Bar */}
          <div className="h-10 border-b border-[#e5e5e5] flex items-center justify-between px-4 bg-white/80 backdrop-blur-md z-20 relative">
            <span className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-black/60">
              © Alex Design
            </span>
            <div className="hidden md:flex flex-1 justify-center gap-12">
              <a href="#about" className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-black/60 hover:text-[#FF442B] transition-colors">About</a>
              <a href="#services" className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-black/60 hover:text-[#FF442B] transition-colors">Services</a>
              <a href="#projects" className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-black/60 hover:text-[#FF442B] transition-colors">Projects</a>
            </div>
            <a href="#contact" className="font-['DM_Mono'] text-[10px] uppercase tracking-widest text-black/60 hover:text-[#FF442B] transition-colors text-right">
              Contact
            </a>
          </div>

          {/* Frame Content */}
          <div className="relative flex-1 bg-[#f5f5f5] overflow-hidden group">
            <img 
              src="/__mockup/images/profile.png" 
              alt="Alex Graham Portrait" 
              className="w-full h-full object-cover grayscale transition-all duration-700 group-hover:scale-105 group-hover:grayscale-0"
            />
            
            {/* Dark gradient overlay at bottom for text readability */}
            <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-black/80 to-transparent pointer-events-none"></div>

            {/* Social Icons Bottom Left */}
            <div className="absolute bottom-6 left-6 flex flex-col gap-4 z-10">
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors"><Twitter size={18} /></a>
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors"><Linkedin size={18} /></a>
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors"><Instagram size={18} /></a>
            </div>

            {/* Title Bottom Right */}
            <div className="absolute bottom-6 right-6 text-right z-10">
              <h2 className="text-white font-['Inter_Tight'] font-bold text-3xl md:text-5xl leading-[1.1] tracking-tight">
                Web Designer <br />
                Art Director
              </h2>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Marquee Section */}
      <div className="border-y border-[#e5e5e5] overflow-hidden py-3 bg-white flex whitespace-nowrap">
        <div className="animate-marquee flex w-max">
          {[...Array(2)].map((_, i) => (
            <div key={i} className="flex whitespace-nowrap items-center">
              {[...Array(6)].map((_, j) => (
                <span key={j} className="text-[48px] font-['Inter_Tight'] font-bold text-black mx-4 tracking-tight uppercase">
                  — Alex Graham
                </span>
              ))}
            </div>
          ))}
        </div>
      </div>

      {/* Intro Section */}
      <section id="about" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="border-t border-[#e5e5e5] pt-4 mb-12">
          <p className="font-['DM_Mono'] text-xs text-black/50 uppercase tracking-widest">// Intro</p>
        </div>
        
        <div className="grid md:grid-cols-12 gap-12 items-start">
          <div className="md:col-span-8 lg:col-span-7">
            <h3 className="text-3xl md:text-5xl font-['Inter_Tight'] font-bold leading-[1.1] tracking-tight mb-8">
              I build sharp, uncompromising digital experiences for brands that want to stand out.
            </h3>
            <p className="text-lg md:text-xl text-black/70 leading-[1.7] max-w-[640px] mb-12">
              With over a decade of experience bridging the gap between stark editorial design and fluid interactive development, I create websites that don't just look good—they demand attention. No fluff, no templates, just deliberate design.
            </p>
            <a 
              href="#projects" 
              className="inline-flex items-center text-[#FF442B] font-['Inter_Tight'] font-bold text-xl group relative overflow-hidden"
            >
              See my Work <ArrowRight className="ml-2 w-5 h-5 transition-transform group-hover:translate-x-1" />
              <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#FF442B] origin-left scale-x-0 transition-transform duration-300 ease-out group-hover:scale-x-100"></span>
            </a>
          </div>
        </div>
      </section>

      {/* Services Section */}
      <section id="services" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-[#e5e5e5]">
        <div className="border-t border-black pt-4 mb-16 md:mb-24">
          <p className="font-['DM_Mono'] text-xs text-black/50 uppercase tracking-widest">// Services</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          {/* Service 1 */}
          <div>
            <h4 className="text-[28px] font-['Inter_Tight'] font-bold mb-8 tracking-tight">Art Direction & Design</h4>
            <ul className="border-t border-[#e5e5e5]">
              {[
                { num: "01", text: "Brand Identity Systems" },
                { num: "02", text: "Editorial Web Design" },
                { num: "03", text: "Interactive Prototyping" },
                { num: "04", text: "Design Systems" }
              ].map((item, i) => (
                <li key={i} className="flex items-center py-5 border-b border-[#e5e5e5] group hover:bg-[#fafafa] transition-colors">
                  <span className="font-['DM_Mono'] text-[12px] text-black/40 w-12">{item.num}</span>
                  <span className="font-['Inter'] text-lg text-black group-hover:translate-x-2 transition-transform">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Service 2 */}
          <div>
            <h4 className="text-[28px] font-['Inter_Tight'] font-bold mb-8 tracking-tight">Creative Development</h4>
            <ul className="border-t border-[#e5e5e5]">
              {[
                { num: "05", text: "React & Next.js" },
                { num: "06", text: "Framer Motion & GSAP" },
                { num: "07", text: "Headless CMS Integration" },
                { num: "08", text: "Performance Optimization" }
              ].map((item, i) => (
                <li key={i} className="flex items-center py-5 border-b border-[#e5e5e5] group hover:bg-[#fafafa] transition-colors">
                  <span className="font-['DM_Mono'] text-[12px] text-black/40 w-12">{item.num}</span>
                  <span className="font-['Inter'] text-lg text-black group-hover:translate-x-2 transition-transform">{item.text}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      {/* Projects Section */}
      <section id="projects" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto border-t border-[#e5e5e5]">
        <div className="border-t border-black pt-4 mb-16 md:mb-24 flex justify-between items-end">
          <p className="font-['DM_Mono'] text-xs text-black/50 uppercase tracking-widest">// Selected Work</p>
        </div>

        <div className="flex flex-col gap-24 md:gap-32">
          {[
            {
              id: 1,
              title: "Onyx Editorial",
              year: "2024",
              desc: "A brutalist digital magazine platform focusing on art and architecture.",
              tags: ["Design", "Development", "Next.js"],
              img: "/__mockup/images/project-1.png"
            },
            {
              id: 2,
              title: "Aura Studio",
              year: "2023",
              desc: "Complete rebranding and e-commerce experience for a luxury fragrance house.",
              tags: ["Art Direction", "Shopify"],
              img: "/__mockup/images/project-2.png"
            },
            {
              id: 3,
              title: "Nexus Fintech",
              year: "2023",
              desc: "Marketing site and dashboard design for an institutional crypto trading platform.",
              tags: ["UI/UX", "React"],
              img: "/__mockup/images/project-3.png"
            },
            {
              id: 4,
              title: "Framer Architecture",
              year: "2022",
              desc: "Portfolio site for an award-winning architectural firm based in Copenhagen.",
              tags: ["Web Design", "Framer"],
              img: "/__mockup/images/project-4.png"
            }
          ].map((project) => (
            <div key={project.id} className="grid md:grid-cols-2 gap-8 md:gap-16 items-center group cursor-pointer">
              {/* Image */}
              <div className="w-full aspect-[4/3] bg-[#f5f5f5] overflow-hidden relative">
                <img 
                  src={project.img} 
                  alt={project.title}
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-[1.03] transition-all duration-700 ease-[0.16,1,0.3,1]"
                />
              </div>

              {/* Info */}
              <div className="flex flex-col justify-center">
                <div className="font-['DM_Mono'] text-sm text-black/50 mb-4">{project.year}</div>
                <h3 className="text-4xl md:text-5xl font-['Inter_Tight'] font-bold tracking-tight mb-6 group-hover:text-[#FF442B] transition-colors duration-300">
                  {project.title}
                </h3>
                <p className="text-lg text-black/70 mb-8 max-w-md leading-relaxed">
                  {project.desc}
                </p>
                <div className="flex flex-wrap gap-2 mt-auto">
                  {project.tags.map(tag => (
                    <span key={tag} className="bg-black text-white text-[11px] font-['DM_Mono'] uppercase tracking-widest px-3 py-1.5 whitespace-nowrap">
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          ))}
        </div>
      </section>

      {/* Testimonials Section */}
      <section className="py-32 md:py-48 px-6 md:px-12 bg-[#f9f9f9]">
        <div className="max-w-4xl mx-auto text-center relative">
          <div className="mb-12">
            <p className="text-[32px] md:text-[40px] font-['Inter_Tight'] font-medium italic leading-[1.3] text-black">
              "Alex completely transformed how we present ourselves online. The design is stark, unapologetic, and exactly what we needed to stand out in a crowded market."
            </p>
          </div>
          <div className="font-['DM_Mono'] text-sm uppercase tracking-widest text-black/60 mb-16">
            — Sarah Jenkins, Founder at Onyx
          </div>

          {/* Navigation */}
          <div className="flex items-center justify-center gap-6">
            <button className="w-12 h-12 flex items-center justify-center border border-[#e5e5e5] hover:border-black hover:bg-black hover:text-white transition-all bg-white rounded-full">
              <ArrowLeft size={18} />
            </button>
            <span className="font-['DM_Mono'] text-sm tracking-widest">01 / 03</span>
            <button className="w-12 h-12 flex items-center justify-center border border-[#e5e5e5] hover:border-black hover:bg-black hover:text-white transition-all bg-white rounded-full">
              <ArrowRight size={18} />
            </button>
          </div>
        </div>
      </section>

      {/* Contact Section */}
      <section id="contact" className="py-24 md:py-32 px-6 md:px-12 max-w-7xl mx-auto">
        <div className="border-t border-black pt-4 mb-16 md:mb-24">
          <p className="font-['DM_Mono'] text-xs text-black/50 uppercase tracking-widest">// Contact</p>
        </div>

        <div className="grid md:grid-cols-2 gap-16 md:gap-24">
          <div>
            <h2 className="text-5xl md:text-[80px] font-['Inter_Tight'] font-bold leading-[0.9] tracking-tighter mb-8">
              Let's Work <br /> Together
            </h2>
            <a 
              href="mailto:hello@alexgraham.design" 
              className="inline-block text-2xl md:text-3xl font-['Inter_Tight'] font-medium text-black hover:text-[#FF442B] transition-colors border-b-2 border-transparent hover:border-[#FF442B] pb-1"
            >
              hello@alexgraham.design
            </a>
            
            <div className="mt-16 flex gap-8">
              <a href="#" className="font-['DM_Mono'] text-sm uppercase tracking-widest hover:text-[#FF442B] transition-colors">Twitter</a>
              <a href="#" className="font-['DM_Mono'] text-sm uppercase tracking-widest hover:text-[#FF442B] transition-colors">LinkedIn</a>
              <a href="#" className="font-['DM_Mono'] text-sm uppercase tracking-widest hover:text-[#FF442B] transition-colors">Instagram</a>
            </div>
          </div>

          <div>
            <form className="flex flex-col gap-12" onSubmit={(e) => e.preventDefault()}>
              <div className="relative">
                <input 
                  type="text" 
                  id="name"
                  placeholder=" "
                  className="w-full bg-transparent border-b border-black py-4 px-0 text-xl font-['Inter'] focus:outline-none focus:border-[#FF442B] peer transition-colors rounded-none"
                  required
                />
                <label 
                  htmlFor="name" 
                  className="absolute left-0 top-4 text-black/50 text-xl font-['Inter'] transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#FF442B] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-sm"
                >
                  Name
                </label>
              </div>

              <div className="relative">
                <input 
                  type="email" 
                  id="email"
                  placeholder=" "
                  className="w-full bg-transparent border-b border-black py-4 px-0 text-xl font-['Inter'] focus:outline-none focus:border-[#FF442B] peer transition-colors rounded-none"
                  required
                />
                <label 
                  htmlFor="email" 
                  className="absolute left-0 top-4 text-black/50 text-xl font-['Inter'] transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#FF442B] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-sm"
                >
                  Email
                </label>
              </div>

              <div className="relative">
                <textarea 
                  id="message"
                  placeholder=" "
                  rows={4}
                  className="w-full bg-transparent border-b border-black py-4 px-0 text-xl font-['Inter'] focus:outline-none focus:border-[#FF442B] peer transition-colors resize-none rounded-none"
                  required
                />
                <label 
                  htmlFor="message" 
                  className="absolute left-0 top-4 text-black/50 text-xl font-['Inter'] transition-all peer-focus:-top-6 peer-focus:text-sm peer-focus:text-[#FF442B] peer-not-placeholder-shown:-top-6 peer-not-placeholder-shown:text-sm"
                >
                  Message
                </label>
              </div>

              <button 
                type="submit" 
                className="w-full bg-black text-white py-6 font-['DM_Mono'] uppercase tracking-widest text-sm hover:bg-[#FF442B] transition-colors mt-4"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="border-t border-[#e5e5e5] py-8 px-6 md:px-12">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="font-['DM_Mono'] text-xs uppercase tracking-widest text-black/60">
            © Alex Design & Strategy 2025
          </p>
          <button 
            onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
            className="font-['DM_Mono'] text-xs uppercase tracking-widest hover:text-[#FF442B] transition-colors"
          >
            ↑ Back to top
          </button>
        </div>
      </footer>
    </div>
  );
}
