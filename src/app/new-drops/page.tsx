'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Image from 'next/image';
import { ShoppingBag, Plus } from 'lucide-react';

export default function NewDrops() {
  const drops = [
    { id: 't1', name: 'Phantom Oversize', price: 'IDR 349.000', img: '/assets/image/t1.jpg', tag: 'Limited' },
    { id: 't2', name: 'Cyber Acid Wash', price: 'IDR 299.000', img: '/assets/image/t2.jpg', tag: 'New' },
    { id: 't3', name: 'Void Heavy Cotton', price: 'IDR 399.000', img: '/assets/image/t3.jpg', tag: 'Exclusive' },
  ];

  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="pt-40 pb-20 px-6 lg:px-12">
        <div className="flex flex-col md:flex-row justify-between items-baseline mb-16 border-b border-white/10 pb-10">
          <h1 className="text-7xl lg:text-[120px] font-black tracking-tighter italic uppercase leading-none">
            New <span className="text-white/20">Drops.</span>
          </h1>
          <p className="text-[10px] font-black uppercase tracking-[0.5em] text-white/40">Drop_01 // March 2026</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
          {drops.map((item) => (
            <div key={item.id} className="group cursor-pointer">
              <div className="relative aspect-[3/4] overflow-hidden rounded-2xl bg-[#111] mb-6 border border-white/5">
                <Image src={item.img} alt={item.name} fill className="object-cover group-hover:scale-110 transition-transform duration-1000 grayscale group-hover:grayscale-0" />
                <div className="absolute top-6 left-6 bg-white text-black px-4 py-1 rounded-full text-[8px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                  {item.tag}
                </div>
                <button className="absolute bottom-6 right-6 w-12 h-12 bg-white text-black rounded-full flex items-center justify-center opacity-0 group-hover:opacity-100 translate-y-4 group-hover:translate-y-0 transition-all">
                  <Plus size={20} strokeWidth={3} />
                </button>
              </div>
              <div className="space-y-1">
                <h3 className="text-lg font-black italic uppercase tracking-tighter">{item.name}</h3>
                <p className="text-sm font-medium text-white/40">{item.price}</p>
              </div>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}