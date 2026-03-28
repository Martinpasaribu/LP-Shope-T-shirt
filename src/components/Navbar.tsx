import { ShoppingBag, Search, Menu, Zap } from 'lucide-react';
import Link from 'next/link';

export const Navbar = () => (
  <nav className="fixed top-0 w-full z-50 p-6 flex justify-center">
    <div className="max-w-7xl w-full bg-black/80 backdrop-blur-xl border border-white/10 rounded-full px-8 h-16 flex items-center justify-between shadow-2xl">
      
      {/* Brand Logo */}
      <Link href="/" className="flex items-center gap-2 group">
        <Zap className="text-white fill-white group-hover:text-yellow-400 group-hover:fill-yellow-400 transition-colors" size={20} />
        <span className="text-xl font-black tracking-tighter uppercase italic">
          NEON<span className="text-white/40">CORE</span>
        </span>
      </Link>

      {/* Streetwear Navigation */}
      <div className="hidden md:flex gap-8 text-[10px] font-black uppercase tracking-[0.2em] text-white/40">
        <Link href="/new-drops" className="hover:text-white transition-colors">New Drops</Link>
        <Link href="/lookbook" className="hover:text-white transition-colors">Lookbook</Link>
        <Link href="/archives" className="hover:text-white transition-colors">Archives</Link>
      </div>

      {/* Actions */}
      <div className="flex items-center gap-6">
         <div className="hidden sm:block">
            <Search size={18} className="text-white/40 hover:text-white cursor-pointer transition-colors" />
         </div>
         <div className="relative group cursor-pointer">
            <ShoppingBag size={20} className="text-white group-hover:scale-110 transition-transform" />
            <span className="absolute -top-2 -right-2 bg-white text-black text-[8px] font-black w-4 h-4 rounded-full flex items-center justify-center">
              2
            </span>
         </div>
         <button className="md:hidden text-white">
            <Menu size={20} />
         </button>
      </div>
    </div>
  </nav>
);