import { Facebook, Twitter, Instagram } from "lucide-react";
import { Link } from "react-router-dom";

const Navbar = () => (
  <nav className="sticky top-0 z-50 w-full border-b border-stone-100 bg-white/80 backdrop-blur-md">
    <div className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
      
      
      <Link to="/" className="font-serif text-xl font-bold tracking-tighter text-stone-900">
        VeganVibe<span className="text-lime-600">.</span>
      </Link>
      
      
      <div className="flex items-center gap-8 text-[11px] font-bold uppercase tracking-widest text-stone-400">
        <Link to="/" className="hover:text-stone-900 transition-colors">Blog</Link>
        <Link to="/about" className="hover:text-stone-900 transition-colors">Hakkımızda</Link>
        <Link to="/write" className="text-stone-900 underline decoration-lime-500 underline-offset-4">Yaz</Link>
      </div>

      
      <div className="flex items-center gap-4 text-stone-300">
        {[Facebook, Twitter, Instagram].map((Icon, i) => (
          <Icon key={i} size={16} className="cursor-pointer transition-colors hover:text-stone-900" />
        ))}
      </div>

    </div>
  </nav>
);

export default Navbar;