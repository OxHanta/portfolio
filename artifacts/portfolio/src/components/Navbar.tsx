import { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Menu, X } from "lucide-react";

export function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.85);
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const navLinks = [
    { name: "About", href: "#about" },
    { name: "Projects", href: "#projects" },
  ];

  const textColor = scrolled ? "text-black" : "text-white";
  const hoverColor = "hover:text-primary";

  return (
    <>
      <motion.nav
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
        className={`fixed top-0 left-0 right-0 z-50 py-4 transition-all duration-300 ${
          scrolled ? "bg-white border-b border-[#e5e5e5]" : "bg-transparent"
        }`}
      >
        <div className="max-w-7xl mx-auto px-6 md:px-10 flex justify-between items-center">
          <div className="flex-1">
            <a
              href="#"
              className={`font-['DM_Mono'] text-[11px] uppercase tracking-widest transition-colors duration-300 ${textColor} ${hoverColor}`}
            >
              © Alex Design &amp; Strategy
            </a>
          </div>

          {/* Desktop Nav */}
          <div className="hidden md:flex flex-1 justify-center gap-10">
            {navLinks.map((link) => (
              <a
                key={link.name}
                href={link.href}
                className={`font-['DM_Mono'] text-[11px] uppercase tracking-widest transition-colors duration-300 ${textColor} ${hoverColor}`}
              >
                {link.name}
              </a>
            ))}
          </div>

          <div className="hidden md:flex flex-1 justify-end">
            <a
              href="#contact"
              className={`font-['DM_Mono'] text-[11px] uppercase tracking-widest transition-colors duration-300 ${textColor} ${hoverColor}`}
            >
              Contact
            </a>
          </div>

          {/* Mobile Toggle */}
          <button
            className={`md:hidden transition-colors duration-300 ${textColor} ${hoverColor}`}
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
          >
            {mobileMenuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </motion.nav>

      {/* Mobile Menu */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-40 bg-white flex flex-col items-center justify-center gap-8 md:hidden"
          >
            {[...navLinks, { name: "Contact", href: "#contact" }].map((link) => (
              <motion.a
                key={link.name}
                href={link.href}
                onClick={() => setMobileMenuOpen(false)}
                className="font-['Inter_Tight'] text-4xl font-bold text-black hover:text-primary transition-colors"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
              >
                {link.name}
              </motion.a>
            ))}
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
