import React from "react";
import { GlassCard } from "@/components/ui/GlassCard";
import { Counter } from "@/components/ui/Counter";
import { Marquee } from "@/components/ui/Marquee";
import { STATS } from "@/data/company";

const INDUSTRY_TERMS = [
  "Industrial Manufacturing", 
  "Engineering Products", 
  "Precision Manufacturing", 
  "Automation Systems", 
  "EPC Companies", 
  "B2B Pipeline", 
  "Sales Outsourcing", 
  "ABM Strategy", 
  "Omnichannel Outreach", 
  "Decision-Maker Targeting", 
  "Pipeline Visibility", 
  "Qualified Leads"
];

export function TrustStrip() {
  return (
    <section className="py-24 bg-[#050B16] relative overflow-hidden border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6 mb-16">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6">
          {STATS.slice(0, 4).map((stat, i) => (
            <GlassCard key={i} className="flex flex-col items-center text-center p-6 sm:p-8" hoverEffect>
              <div className="font-space font-bold text-3xl sm:text-4xl md:text-5xl gradient-text mb-3">
                <Counter value={stat.value} duration={2} />
              </div>
              <p className="text-sm md:text-base text-slate-400 font-medium">
                {stat.label}
              </p>
            </GlassCard>
          ))}
        </div>
      </div>

      {/* Marquee row */}
      <div className="w-full border-y border-white/5 py-6 bg-white/[0.02]">
        <Marquee 
          items={INDUSTRY_TERMS.map((term, i) => (
            <span key={i} className="text-slate-500 font-space font-medium text-lg md:text-xl uppercase tracking-wider hover:text-white transition-colors duration-300">
              {term}
            </span>
          ))}
          direction="left"
          itemClassName="px-8 flex items-center justify-center"
        />
      </div>
    </section>
  );
}