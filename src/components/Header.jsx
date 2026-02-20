import { Search, Instagram, Twitter, Facebook } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Header() {
  return (
    <header className="sticky top-0 z-50 border-b border-stone-100 bg-white px-12 py-4">
      <div className="mx-auto flex max-w-7xl flex-col gap-4">
        
        <div className="flex items-center justify-between">
          
          <Link to="/" className="text-2xl font-light tracking-[0.3em] uppercase text-stone-800">
            Vegan<span className="font-bold">Vibe 🥑</span>
          </Link>

          <div className="flex h-12 w-full max-w-md items-center gap-3 rounded-xl bg-stone-50 px-4">
            <Search size={18} className="text-stone-400" />
            <input type="text" placeholder="Ara..." className="w-full bg-transparent text-sm outline-none" />
          </div>

          <Link to="/write" className="rounded-xl bg-black px-6 py-3 text-sm font-bold text-white hover:bg-stone-800 transition-all">
            Yaz
          </Link>
        </div>

        {/* Alt Kısım */}
        <div className="flex items-center justify-between border-t border-stone-50 pt-4">
          <nav className="flex gap-8 text-[11px] font-bold uppercase tracking-widest text-stone-400">
            <Link to="/" className="hover:text-black transition-colors">Blog</Link>
            <Link to="/about" className="hover:text-black transition-colors">Hakkımızda</Link>
            <Link to="/write" className="text-lime-600">İçerik Üret</Link>
          </nav>
          
          <div className="flex gap-5 text-stone-300">
            <Instagram size={18} className="hover:text-stone-800 cursor-pointer transition-colors" />
            <Twitter size={18} className="hover:text-stone-800 cursor-pointer transition-colors" />
            <Facebook size={18} className="hover:text-stone-800 cursor-pointer transition-colors" />
          </div>
        </div>

      </div>
    </header>
  );
}