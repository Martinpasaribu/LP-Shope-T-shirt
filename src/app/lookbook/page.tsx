'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import Image from 'next/image';

export default function Lookbook() {
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="pt-40 pb-20 px-6 lg:px-12 max-w-7xl mx-auto">
        <div className="text-center mb-32">
          <h2 className="text-[15vw] font-black uppercase italic leading-none opacity-10 select-none">Lookbook</h2>
          <p className="text-xs font-black uppercase tracking-[1em] -mt-10">Summer Rebellion — 2026</p>
        </div>

        <div className="columns-1 md:columns-2 gap-12 space-y-12">
          <div className="relative group overflow-hidden rounded-3xl border border-white/5">
            <Image src="/assets/image/t1.jpg" alt="lb1" width={800} height={1200} className="object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
            <div className="absolute inset-0 bg-gradient-to-t from-black via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity p-10 flex items-end">
              <span className="text-4xl font-black italic uppercase tracking-tighter">The Visionary.</span>
            </div>
          </div>
          <div className="relative group overflow-hidden rounded-3xl border border-white/5 md:translate-y-20">
            <Image src="/assets/image/t2.jpg" alt="lb2" width={800} height={1000} className="object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
          <div className="relative group overflow-hidden rounded-3xl border border-white/5">
            <Image src="/assets/image/t3.jpg" alt="lb3" width={800} height={1400} className="object-cover opacity-60 group-hover:opacity-100 transition-opacity" />
          </div>
        </div>
      </section>
      <div className="h-40" /> {/* Spacer for parallax feel */}
      <Footer />
    </main>
  );
}