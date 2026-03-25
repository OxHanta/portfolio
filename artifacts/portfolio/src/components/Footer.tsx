export function Footer() {
  return (
    <footer className="bg-white py-8 px-6 md:px-12 border-t border-border">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-6">
        <p className="text-black text-xs font-mono tracking-widest uppercase">
          &copy; {new Date().getFullYear()} Alex Design & Strategy
        </p>
        
        <div className="flex gap-6 text-xs font-mono uppercase tracking-widest">
          <a href="#" className="text-black hover:text-primary transition-colors">LinkedIn</a>
          <a href="#" className="text-black hover:text-primary transition-colors">Twitter</a>
          <a href="#" className="text-black hover:text-primary transition-colors">Instagram</a>
        </div>
      </div>
    </footer>
  );
}
