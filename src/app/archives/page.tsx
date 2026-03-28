'use client';

import { Navbar } from '@/components/Navbar';
import { Footer } from '@/components/Footer';
import { Search, Filter } from 'lucide-react';

export default function Archives() {
  const years = ['2026', '2025', '2024'];
  
  return (
    <main className="min-h-screen bg-black text-white">
      <Navbar />
      <section className="pt-40 pb-20 px-6 lg:px-12">
        <div className="flex justify-between items-center mb-12">
          <div className="space-y-2">
            <h1 className="text-5xl font-black italic uppercase tracking-tighter">Archives.</h1>
            <p className="text-[10px] font-black uppercase tracking-[0.3em] text-white/20">The Past is the Future</p>
          </div>
          <div className="flex gap-4">
             <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Search size={16} />
             </button>
             <button className="w-10 h-10 rounded-full border border-white/10 flex items-center justify-center hover:bg-white hover:text-black transition-all">
                <Filter size={16} />
             </button>
          </div>
        </div>

        <div className="space-y-1">
          {years.map((year) => (
            <div key={year} className="group flex justify-between items-center py-10 border-b border-white/5 hover:px-6 transition-all cursor-pointer hover:bg-white/5">
              <div className="flex items-center gap-20">
                <span className="text-white/20 font-black italic group-hover:text-white transition-colors">{year}</span>
                <h3 className="text-3xl md:text-5xl font-black italic uppercase tracking-tighter group-hover:translate-x-4 transition-transform duration-500">
                  {year === '2026' ? 'Void Collection' : year === '2025' ? 'Cyberpunk Era' : 'Legacy Series'}
                </h3>
              </div>
              <span className="text-[10px] font-black uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
                View Collection
              </span>
            </div>
          ))}
        </div>
      </section>
      <Footer />
    </main>
  );
}