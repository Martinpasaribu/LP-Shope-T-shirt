'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { ShoppingBag, ArrowDownRight, MoveRight, Star, Scan, RefreshCw } from 'lucide-react';
import Image from 'next/image';

export default function StreetwearShowcase() {
  const products = [
    { id: 't1', name: 'OVERSIZED ESSENTIAL', price: 'IDR 249K', img: '/assets/image/t1.jpg', tag: 'NEW DROP' },
    { id: 't2', name: 'GRAPHIC VIBE', price: 'IDR 299K', img: '/assets/image/t2.jpg', tag: 'LIMITED' },
    { id: 't3', name: 'NOBLE COTTON', price: 'IDR 199K', img: '/assets/image/t3.jpg', tag: 'BEST SELLER' },
  ];

  return (
    <main className="min-h-screen bg-[#0a0a0a] text-white selection:bg-white selection:text-black">
      <Navbar />

      {/* --- HERO SECTION: EDITORIAL HEADER --- */}
      <section className="pt-40 pb-10 px-6 lg:px-12">
        <div className="flex flex-col lg:flex-row justify-between items-end gap-10 mb-20">
          <div className="space-y-6">
            {/* Label Kecil di Atas */}
            <div className="flex items-center gap-2 text-white/30">
              <Scan size={14} className="animate-pulse" />
              <span className="text-[9px] font-black uppercase tracking-[0.4em]">Collection_v2.06</span>
            </div>

            {/* Ukuran yang Diperkecil & Lebih Rapi */}
            <h1 className="text-5xl lg:text-7xl font-black leading-[0.95] tracking-tight uppercase italic flex flex-col">
              <span className="italic-stroke">URBAN</span>
              <span className="text-white">CULTURE.</span>
            </h1>
            
            {/* Divider Pendek untuk Estetika */}
            <div className="w-12 h-[2px] bg-white/20" />
          </div>
          
          <div className="max-w-xs text-right space-y-6">
            <p className="text-sm font-medium text-white/50 leading-relaxed uppercase tracking-tighter">
              Didesain untuk kenyamanan maksimal dengan material katun premium 24s. Ekspresikan dirimu melalui potongan oversized yang sempurna.
            </p>
            <button className="bg-white text-black px-10 py-4 rounded-full font-black text-[10px] uppercase tracking-widest hover:invert transition-all flex items-center gap-4 ml-auto">
              Shop Collection <MoveRight size={16} />
            </button>
          </div>
        </div>

        {/* --- BENTO PRODUCT GRID --- */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 h-auto md:h-[800px]">
          
          {/* Main Product (t1) */}
          <div className="md:col-span-2 group relative overflow-hidden rounded-3xl bg-[#111] border border-white/5">
            <Image 
              src="/assets/image/t1.jpg" 
              alt="T-shirt 1" 
              fill 
              className="object-cover opacity-80 group-hover:scale-105 transition-transform duration-1000 grayscale group-hover:grayscale-0" 
            />
            <div className="absolute top-8 left-8">
               <span className="bg-white text-black px-4 py-1 rounded-full text-[9px] font-black uppercase tracking-widest">
                 {products[0].tag}
               </span>
            </div>
            <div className="absolute bottom-10 left-10 right-10 flex justify-between items-end translate-y-4 group-hover:translate-y-0 opacity-0 group-hover:opacity-100 transition-all duration-500">
              <div className="space-y-1">
                <h2 className="text-4xl font-black italic uppercase tracking-tighter">{products[0].name}</h2>
                <p className="font-serif text-xl italic text-white/60">{products[0].price}</p>
              </div>
              <div className="w-14 h-14 bg-white text-black rounded-full flex items-center justify-center hover:scale-110 transition-transform">
                <ShoppingBag size={24} />
              </div>
            </div>
          </div>

          {/* Side Product (t2) */}
          <div className="md:col-span-2 md:row-span-1 grid grid-cols-2 gap-6">
            {/* Small Card t2 */}
            <div className="relative group overflow-hidden rounded-3xl bg-[#111] border border-white/5 p-6 flex flex-col justify-between">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6">
                <Image src="/assets/image/t2.jpg" alt="T-shirt 2" fill className="object-cover group-hover:rotate-6 transition-transform duration-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-white/40">{products[1].name}</h3>
                <div className="flex justify-between items-center">
                  <span className="font-black italic">{products[1].price}</span>
                  <ArrowDownRight size={18} className="text-white/20" />
                </div>
              </div>
            </div>

            {/* Small Card t3 */}
            <div className="relative group overflow-hidden rounded-3xl bg-white text-black p-6 flex flex-col justify-between">
              <div className="relative aspect-square rounded-2xl overflow-hidden mb-6 bg-black">
                <Image src="/assets/image/t3.jpg" alt="T-shirt 3" fill className="object-cover opacity-90 group-hover:scale-110 transition-transform duration-500" />
              </div>
              <div className="space-y-2">
                <h3 className="text-[10px] font-black uppercase tracking-widest text-black/40">{products[2].name}</h3>
                <div className="flex justify-between items-center">
                  <span className="font-black italic">{products[2].price}</span>
                  <ShoppingBag size={18} />
                </div>
              </div>
            </div>

            {/* Banner Section (t3) */}
            <div className="col-span-2 relative overflow-hidden rounded-3xl bg-gradient-to-r from-[#111] to-[#1a1a1a] p-10 flex items-center justify-between border border-white/5 group">
              <div className="space-y-4 z-10">
                <div className="flex gap-1 text-yellow-400">
                  {[...Array(5)].map((_, i) => <Star key={i} size={12} fill="currentColor" />)}
                </div>
                <h3 className="text-3xl font-black italic tracking-tighter uppercase leading-none">
                  Kualitas Premium <br /> <span className="text-white/40 italic">Tanpa Kompromi.</span>
                </h3>
              </div>
              <div className="absolute right-[-10%] top-1/2 -translate-y-1/2 w-48 h-48 bg-white/5 rounded-full blur-3xl group-hover:bg-white/10 transition-colors" />
              <RefreshCw className="text-white/10 animate-spin-slow" size={120} strokeWidth={0.5} />
            </div>
          </div>

        </div>
      </section>

      <style jsx>{`
        .italic-stroke {
          -webkit-text-stroke: 1.5px white;
          color: transparent;
        }
        .animate-spin-slow {
          animation: spin 10s linear infinite;
        }
        @keyframes spin {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <Footer />
    </main>
  );
}