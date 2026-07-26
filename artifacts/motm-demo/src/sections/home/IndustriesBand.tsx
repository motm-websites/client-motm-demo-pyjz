import React from "react";
import { Link } from "wouter";
import { Marquee } from "@/components/ui/Marquee";
import { INDUSTRIES } from "@/data/company";

export function IndustriesBand() {
  return (
    <section className="py-24 bg-[#080F1C] border-y border-white/5 overflow-hidden">
      <div className="max-w-7xl mx-auto px-6 mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6">
        <div>
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-cyan-500 mb-3 block">
            INDUSTRIES WE SERVE
          </span>
          <h2 className="font-space font-bold text-3xl md:text-4xl text-white tracking-tight">
            Deep Roots in Industrial Markets
          </h2>
        </div>
        <Link href="/industries" className="text-sm font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap">
          Browse All Industries →
        </Link>
      </div>

      <div className="w-full relative">
        {/* Gradients to fade edges */}
        <div className="absolute left-0 top-0 bottom-0 w-32 bg-gradient-to-r from-[#080F1C] to-transparent z-10 pointer-events-none" />
        <div className="absolute right-0 top-0 bottom-0 w-32 bg-gradient-to-l from-[#080F1C] to-transparent z-10 pointer-events-none" />
        
        <Marquee 
          direction="right"
          items={INDUSTRIES.map((ind, i) => (
            <div key={i} className="px-6 py-4 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm text-slate-300 font-medium hover:text-cyan-300 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all duration-300 whitespace-nowrap">
              {ind}
            </div>
          ))}
          itemClassName="px-3"
        />
      </div>
    </section>
  );
}