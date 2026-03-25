import { ArrowUp } from "lucide-react";

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="bg-black py-12 px-6 border-t border-white/5">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-white/40 text-sm font-sans tracking-widest">
          &copy; {new Date().getFullYear()} KAELEN STUDIO. ALL RIGHTS RESERVED.
        </p>
        
        <button 
          onClick={scrollToTop}
          className="flex items-center gap-2 text-white/50 hover:text-white transition-colors uppercase tracking-widest text-xs font-sans"
        >
          Back to top <ArrowUp size={16} />
        </button>
      </div>
    </footer>
  );
}
