import React from "react";
import { Zap, Layers, Network, Crosshair, HardHat, BarChart2, Award } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { DIFFERENTIATORS } from "@/data/company";
import { GlassCard } from "@/components/ui/GlassCard";

const ICONS = [Zap, Layers, Network, Crosshair, HardHat, BarChart2, Award];
const SHORT_TITLES = [
  "Embedded Partner",
  "Strategy + Execution",
  "Omnichannel Reach",
  "Account-Based Focus",
  "Engineering Team",
  "Transparent Process",
  "Proven Track Record"
];

export function WhyChooseUs() {
  return (
    <section className="py-24 bg-[#050B16]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="OUR DIFFERENCE"
          title="What Makes MOTM Different"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4">
          {DIFFERENTIATORS.map((diff, i) => {
            const Icon = ICONS[i] || Zap;
            return (
              <GlassCard key={i} className="p-6">
                <div className="w-10 h-10 rounded-full bg-cyan-500/10 flex items-center justify-center border border-cyan-500/20 mb-4">
                  <Icon className="w-5 h-5 text-cyan-400" />
                </div>
                <h4 className="font-space font-bold text-white text-lg mb-2">{SHORT_TITLES[i]}</h4>
                <p className="text-slate-400 text-sm leading-relaxed">{diff}</p>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}