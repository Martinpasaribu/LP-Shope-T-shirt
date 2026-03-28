import { Zap, MapPin, Globe, ArrowUpRight, ShoppingCart } from 'lucide-react';
import { FaTwitter, FaFacebook, FaInstagram, FaYoutube } from "react-icons/fa";
import Link from 'next/link';

export const Footer = () => (
  <footer className="relative bg-black text-white pt-32 pb-12 px-6 lg:px-12 overflow-hidden border-t border-white/5">
    {/* Subtle Background Text */}
    <div className="absolute top-10 right-[-5%] text-[15vw] font-black opacity-[0.02] pointer-events-none uppercase italic">
      Authentic
    </div>
    
    <div className="max-w-7xl mx-auto">
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-20 pb-20 border-b border-white/10">
        
        {/* Left Side: Brand Identity */}
        <div className="space-y-10">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 bg-white text-black px-3 py-1 rounded-sm">
              <Zap size={16} fill="black" />
              <span className="text-[10px] font-black uppercase tracking-widest">Premium Quality</span>
            </div>
            <h2 className="text-5xl font-black italic uppercase tracking-tighter">
              NEONCORE<span className="text-white/20">STUDIO.</span>
            </h2>
            <p className="text-white/40 text-lg font-medium max-w-sm leading-tight uppercase italic">
              "Bukan sekadar pakaian, tapi pernyataan identitas urban yang berani."
            </p>
          </div>

          {/* Social icons updated with your requested Fa-icons */}
          <div className="flex gap-6 text-white/30">
            <FaInstagram size={22} className="hover:text-white transition-all cursor-pointer hover:-translate-y-1" />
            <FaTwitter size={22} className="hover:text-white transition-all cursor-pointer hover:-translate-y-1" />
            <FaFacebook size={22} className="hover:text-white transition-all cursor-pointer hover:-translate-y-1" />
            <FaYoutube size={22} className="hover:text-white transition-all cursor-pointer hover:-translate-y-1" />
          </div>
        </div>

        {/* Right Side: Information Grid */}
        <div className="grid grid-cols-2 gap-8">
          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Warehouse</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest">
              <li className="flex items-center gap-3"><MapPin size={14} className="text-white/40" /> Jakarta, Indonesia</li>
              <li className="flex items-center gap-3"><Globe size={14} className="text-white/40" /> Worldwide Shipping</li>
            </ul>
          </div>

          <div className="space-y-6">
            <h4 className="text-[10px] font-black uppercase tracking-[0.4em] text-white/20">Help</h4>
            <ul className="space-y-4 text-xs font-bold uppercase tracking-widest text-white/60">
              <li><Link href="#" className="hover:text-white flex items-center gap-1 group">Size Guide <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" /></Link></li>
              <li><Link href="#" className="hover:text-white flex items-center gap-1 group">Shipping <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" /></Link></li>
              <li><Link href="#" className="hover:text-white flex items-center gap-1 group">Returns <ArrowUpRight size={12} className="opacity-0 group-hover:opacity-100 transition-all" /></Link></li>
            </ul>
          </div>
        </div>
      </div>

      {/* --- BOTTOM SECTION --- */}
      <div className="pt-10 flex flex-col md:flex-row justify-between items-center gap-6">
        <div className="flex items-center gap-4 text-[9px] font-black uppercase tracking-[0.3em] text-white/20">
          <span>Privacy Policy</span>
          <span>•</span>
          <span>Terms of Service</span>
        </div>

        <p className="text-[9px] font-black uppercase tracking-[0.4em] text-white/10">
          © 2026 NEONCORE. CRAFTED BY ARAITDEVELOPER
        </p>

        <div className="flex items-center gap-2 bg-white/5 px-4 py-2 rounded-full border border-white/5">
           <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
           <span className="text-[8px] font-black uppercase tracking-widest">Store Online</span>
        </div>
      </div>
    </div>
  </footer>
);