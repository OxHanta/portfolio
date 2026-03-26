import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { Twitter, Linkedin, Instagram, ArrowRight } from "lucide-react";

const PROJECTS = [
  {
    id: 1,
    title: "Formula Vintage",
    year: "2024",
    desc: "Crafted a design that honors the rich heritage of classic cars.",
    tags: ["Landing Page", "Mobile App", "Redesign"],
    img: "project-1.png",
  },
  {
    id: 2,
    title: "Sprey Zest",
    year: "2024",
    desc: "Playful, bold approach to packaging and branding.",
    tags: ["Website Design", "Branding"],
    img: "project-2.png",
  },
  {
    id: 3,
    title: "Super Pro",
    year: "2020",
    desc: "Redefined what it means to be a professional.",
    tags: ["Desktop App", "Mobile App"],
    img: "project-3.png",
  },
  {
    id: 4,
    title: "Architech Buildings",
    year: "2024",
    desc: "Redefined the concept of modern living.",
    tags: ["Mobile App", "Branding", "Website Design"],
    img: "project-4.png",
  },
];

const SERVICES = [
  {
    num: "01",
    title: "Art Direction",
    items: ["Brand Identity", "Visual Strategy", "Campaign Direction", "Photography Styling"],
  },
  {
    num: "02",
    title: "Web Design",
    items: ["UI/UX Design", "Wireframing", "Prototyping", "Design Systems"],
  },
  {
    num: "03",
    title: "Interaction",
    items: ["Motion Graphics", "Micro-interactions", "Framer Prototypes", "Web Animations"],
  },
  {
    num: "04",
    title: "Development",
    items: ["Frontend Dev", "React & Next.js", "Creative Coding", "Performance Opt"],
  },
];

export function Elevated() {
  const heroRef = useRef(null);
  const { scrollY } = useScroll();
  const yFrame = useTransform(scrollY, [0, 1000], [0, 150]);

  return (
    <div className="bg-white text-black min-h-screen font-['Inter'] selection:bg-[#FF442B] selection:text-white overflow-x-hidden">
      {/* 1. HERO */}
      <section ref={heroRef} className="relative h-screen w-full flex items-center justify-center overflow-hidden pt-20">
        {/* Background Outlined Text */}
        <div className="absolute inset-0 flex items-center justify-center z-0 pointer-events-none overflow-hidden">
          <h1 
            className="text-[18vw] font-['Inter_Tight'] font-black whitespace-nowrap leading-none"
            style={{ 
              color: "transparent",
              WebkitTextStroke: "1.5px #000"
            }}
          >
            ALEX GRAHAM
          </h1>
        </div>

        {/* Foreground Browser Frame */}
        <motion.div 
          style={{ y: yFrame }}
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 1, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          className="relative z-10 w-[90%] md:w-[80%] max-w-5xl h-[75vh] border border-black bg-white flex flex-col"
        >
          {/* Frame Top Bar */}
          <div className="h-12 border-b border-black flex items-center justify-between px-6 bg-white z-20 relative">
            <span className="font-['DM_Mono'] text-[10px] md:text-xs uppercase tracking-wider text-black">
              © Alex Design & Strategy
            </span>
            <div className="hidden md:flex gap-6">
              <a href="#about" className="font-['DM_Mono'] text-xs uppercase text-black hover:text-[#FF442B] transition-colors">About</a>
              <a href="#services" className="font-['DM_Mono'] text-xs uppercase text-black hover:text-[#FF442B] transition-colors">Services</a>
              <a href="#projects" className="font-['DM_Mono'] text-xs uppercase text-black hover:text-[#FF442B] transition-colors">Projects</a>
              <a href="#contact" className="font-['DM_Mono'] text-xs uppercase text-black hover:text-[#FF442B] transition-colors">Contact</a>
            </div>
          </div>

          {/* Frame Content */}
          <div className="relative flex-1 bg-[#FAFAF8] overflow-hidden">
            <img 
              src="/__mockup/images/profile.png" 
              alt="Alex Graham Portrait" 
              className="w-full h-full object-cover grayscale"
            />

            {/* Float Social Icons OVER the photo */}
            <div className="absolute bottom-8 left-6 flex flex-col gap-4 z-20">
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors drop-shadow-md">
                <Twitter size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors drop-shadow-md">
                <Linkedin size={20} />
              </a>
              <a href="#" className="text-white hover:text-[#FF442B] transition-colors drop-shadow-md">
                <Instagram size={20} />
              </a>
            </div>

            {/* Float Title OVER the photo */}
            <div className="absolute bottom-8 right-6 text-right z-20">
              <h2 className="text-white font-['Inter_Tight'] font-bold text-2xl md:text-4xl leading-tight" style={{ textShadow: "0 2px 10px rgba(0,0,0,0.5)" }}>
                Web Designer <br />
                Art Director
              </h2>
            </div>
          </div>
        </motion.div>
      </section>

      {/* 2. MARQUEE */}
      <section className="py-16 md:py-24 bg-white overflow-hidden relative">
        <div className="flex whitespace-nowrap overflow-hidden">
          <motion.div
            animate={{ x: [0, -1000] }}
            transition={{
              repeat: Infinity,
              ease: "linear",
              duration: 40,
            }}
            className="flex items-center gap-8"
          >
            {[...Array(20)].map((_, i) => (
              <React.Fragment key={i}>
                <span className="font-['Inter_Tight'] font-light italic text-[36px] text-black">
                  Alex Graham
                </span>
                <span className="text-black text-xl">•</span>
              </React.Fragment>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 3. INTRO */}
      <section id="about" className="py-24 px-6 md:px-12 bg-white">
        <div className="max-w-7xl mx-auto flex flex-col lg:flex-row gap-16">
          <div className="lg:w-1/3">
            <h2 className="font-['DM_Mono'] uppercase tracking-[0.2em] text-sm text-black">
              About
            </h2>
          </div>
          <div className="lg:w-2/3">
            <h3 className="font-['Inter_Tight'] font-bold text-4xl md:text-[56px] leading-[1.1] mb-12">
              Versatile Designer, <br className="hidden md:block"/>
              Strategic Partner
            </h3>
            <div className="max-w-[720px] text-lg font-['Inter'] leading-[1.8] text-gray-800 space-y-6 mb-12">
              <p>
                I am a multidisciplinary designer focusing on digital experiences and brand identities. Over the past decade, I have collaborated with forward-thinking companies to craft products that are not only beautiful but intuitively functional.
              </p>
              <p>
                My approach is rooted in structural clarity and typographic rigor. By stripping away the unnecessary, I elevate the core message, ensuring every project speaks with confidence and intent.
              </p>
            </div>
            <a 
              href="#projects" 
              className="inline-flex items-center gap-2 border border-black px-8 py-4 rounded-full font-['Inter'] text-sm hover:bg-black hover:text-white transition-colors duration-300 group"
            >
              View Projects
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </a>
          </div>
        </div>
      </section>

      {/* 4. SERVICES */}
      <section id="services" className="border-y border-black bg-white">
        <div className="flex flex-col md:flex-row w-full divide-y md:divide-y-0 md:divide-x divide-black">
          {SERVICES.map((srv, idx) => (
            <div key={idx} className="flex-1 p-8 md:p-12">
              <span className="font-['DM_Mono'] text-xs text-gray-500 mb-8 block">{srv.num}</span>
              <h3 className="font-['Inter_Tight'] font-bold text-2xl mb-8">{srv.title}</h3>
              <ul className="flex flex-col divide-y divide-gray-200">
                {srv.items.map((item, i) => (
                  <li key={i} className="py-3 text-sm font-['Inter'] text-gray-600">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </section>

      {/* 5. PROJECTS */}
      <section id="projects" className="pt-24 bg-white">
        <div className="max-w-7xl mx-auto px-6 md:px-12 mb-16">
          <p className="font-['DM_Mono'] text-sm uppercase tracking-widest border-b border-black pb-4">
            Selected Works
          </p>
        </div>

        <div className="flex flex-col border-t border-black">
          {PROJECTS.map((project, idx) => {
            const isImageLeft = idx % 2 === 0;

            return (
              <div key={project.id} className="flex flex-col md:flex-row min-h-[400px] border-b border-black group">
                {/* Text Panel */}
                <div className={`w-full md:w-[40%] p-8 md:p-16 flex flex-col justify-center ${isImageLeft ? 'md:order-2 border-t md:border-t-0 md:border-l border-black' : 'md:order-1 border-b md:border-b-0 md:border-r border-black'}`}>
                  <span className="font-['DM_Mono'] text-sm text-gray-500 mb-6 block">
                    {project.year}
                  </span>
                  <h3 className="font-['Inter_Tight'] font-bold text-4xl mb-4 group-hover:text-[#FF442B] transition-colors">
                    {project.title}
                  </h3>
                  <p className="font-['Inter'] text-gray-600 mb-8 max-w-sm">
                    {project.desc}
                  </p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="border border-black px-4 py-1.5 rounded-full font-['DM_Mono'] text-[10px] uppercase tracking-wider">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>

                {/* Image Panel */}
                <div className={`w-full md:w-[60%] h-[400px] md:h-auto overflow-hidden ${isImageLeft ? 'md:order-1' : 'md:order-2'}`}>
                  <img 
                    src={`/__mockup/images/${project.img}`} 
                    alt={project.title}
                    className="w-full h-full object-cover grayscale group-hover:grayscale-0 transition-all duration-700 hover:scale-105"
                  />
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* 6. TESTIMONIALS */}
      <section className="py-32 bg-[#F5F5F0] px-6 md:px-12">
        <div className="max-w-4xl mx-auto flex flex-col items-center text-center">
          <span className="font-['Inter_Tight'] text-[#FF442B] text-[120px] leading-[0.5] font-black mb-8">
            &ldquo;
          </span>
          <p className="font-['Inter_Tight'] font-light italic text-2xl md:text-[28px] leading-relaxed mb-12 max-w-3xl text-gray-900">
            Alex doesn't just design interfaces; they engineer experiences. The level of typographic detail and structural precision brought to our platform transformed how users interact with our brand entirely.
          </p>
          <div className="w-16 h-[1px] bg-black mb-8"></div>
          <div className="mb-12">
            <h4 className="font-['Inter_Tight'] font-bold text-lg">Sarah Jenkins</h4>
            <span className="font-['DM_Mono'] text-xs text-gray-600 uppercase tracking-widest">VP of Design, Acme Corp</span>
          </div>
          <div className="flex gap-4">
            {[1, 2, 3].map(i => (
              <div key={i} className={`w-12 h-12 rounded-full border border-black overflow-hidden ${i === 2 ? 'ring-2 ring-offset-2 ring-offset-[#F5F5F0] ring-[#FF442B]' : 'opacity-50'}`}>
                <img src={`/__mockup/images/profile.png`} alt="Avatar" className="w-full h-full object-cover grayscale" />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. CONTACT */}
      <section id="contact" className="border-t border-black bg-white">
        <div className="flex flex-col md:flex-row min-h-[600px] divide-y md:divide-y-0 md:divide-x divide-black">
          {/* Left Column */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <h2 className="font-['Inter_Tight'] font-bold text-5xl md:text-[80px] leading-none mb-12">
              Get in <br /> touch.
            </h2>
            <a href="mailto:hello@alexgraham.design" className="font-['Inter_Tight'] text-2xl md:text-[48px] hover:text-[#FF442B] transition-colors underline decoration-1 underline-offset-8">
              hello@alexgraham.design
            </a>
          </div>

          {/* Right Column */}
          <div className="w-full md:w-1/2 p-8 md:p-16 flex flex-col justify-center">
            <form className="max-w-md w-full space-y-8" onSubmit={(e) => e.preventDefault()}>
              <div>
                <input 
                  type="text" 
                  placeholder="NAME" 
                  className="w-full border-b border-black pb-4 text-lg font-['DM_Mono'] uppercase tracking-wider bg-transparent outline-none focus:border-[#FF442B] transition-colors placeholder:text-gray-400"
                />
              </div>
              <div>
                <input 
                  type="email" 
                  placeholder="EMAIL" 
                  className="w-full border-b border-black pb-4 text-lg font-['DM_Mono'] uppercase tracking-wider bg-transparent outline-none focus:border-[#FF442B] transition-colors placeholder:text-gray-400"
                />
              </div>
              <div>
                <textarea 
                  placeholder="MESSAGE" 
                  rows={4}
                  className="w-full border-b border-black pb-4 text-lg font-['DM_Mono'] uppercase tracking-wider bg-transparent outline-none focus:border-[#FF442B] transition-colors placeholder:text-gray-400 resize-none"
                />
              </div>
              <button 
                type="submit"
                className="w-full bg-black text-white font-['DM_Mono'] uppercase tracking-[0.2em] py-5 text-sm hover:bg-[#FF442B] transition-colors"
              >
                Send Message
              </button>
            </form>
          </div>
        </div>
      </section>

      {/* 8. FOOTER */}
      <footer className="border-t border-black bg-white">
        <div className="flex flex-col md:flex-row justify-between items-center p-6 md:px-12 md:py-8 border-b border-black">
          <span className="font-['Inter_Tight'] font-bold text-xl mb-4 md:mb-0">
            Alex Graham
          </span>
          <div className="flex gap-6">
            <a href="#" className="font-['DM_Mono'] text-sm uppercase hover:text-[#FF442B] transition-colors">Twitter</a>
            <a href="#" className="font-['DM_Mono'] text-sm uppercase hover:text-[#FF442B] transition-colors">LinkedIn</a>
            <a href="#" className="font-['DM_Mono'] text-sm uppercase hover:text-[#FF442B] transition-colors">Instagram</a>
          </div>
        </div>
        <div className="flex flex-col md:flex-row justify-between items-center p-6 md:px-12 md:py-8 text-gray-500">
          <span className="font-['DM_Mono'] text-xs uppercase tracking-wider mb-2 md:mb-0">
            © 2025 All Rights Reserved
          </span>
          <span className="font-['DM_Mono'] text-xs uppercase tracking-wider">
            Web Designer & Art Director
          </span>
        </div>
      </footer>
    </div>
  );
}
