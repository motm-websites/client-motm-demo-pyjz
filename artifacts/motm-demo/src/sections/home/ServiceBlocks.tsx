import React from "react";
import { Link } from "wouter";
import { Target, Briefcase, Users, Radio, RefreshCw, Globe, TrendingUp } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SERVICES } from "@/data/company";
import { getImageSrc } from "@/data/images";

const SERVICE_CONFIG = [
  { id: "service-lead-gen", icon: Target, desc: "Systematic identification of high-value prospects in manufacturing and engineering sectors, delivered as qualified leads ready for conversation." },
  { id: "service-sales-outsourcing", icon: Briefcase, desc: "An embedded sales function that handles strategy development, execution, and continuous improvement — without the overhead of building in-house." },
  { id: "service-abm", icon: Users, desc: "Precision targeting of specific accounts and decision-makers with personalized outreach designed for complex B2B sales cycles." },
  { id: "service-omnichannel", icon: Radio, desc: "Structured outreach across calling, email, LinkedIn, WhatsApp, and direct visits — all coordinated from a single engagement." },
  { id: "service-pipeline", icon: TrendingUp, desc: "A continuously improving, measurable sales pipeline with transparent reporting and accountability checkpoints." },
  { id: "none", icon: RefreshCw, desc: "Disciplined follow-up cadences that prevent deals from stalling or slipping through gaps in the pipeline." },
  { id: "none", icon: Globe, desc: "Consistent presence-building across digital and physical industrial marketing channels to create top-of-mind awareness." }
];

export function ServiceBlocks() {
  return (
    <section id="services" className="py-24 bg-[#080F1C]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="WHAT WE DO"
          title="Our Services"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8">
          {SERVICES.map((serviceFullName, i) => {
            const config = SERVICE_CONFIG[i];
            const title = serviceFullName.split(' —')[0].split(' for')[0]; // Simplify title for card
            const Icon = config.icon;
            const imageId = config.id;
            
            return (
              <div 
                key={i} 
                className="group relative h-[360px] rounded-2xl overflow-hidden bg-black border border-white/10 isolate flex flex-col justify-end"
              >
                {/* Background Layer */}
                {imageId !== "none" ? (
                  <>
                    <img 
                      src={getImageSrc(imageId)} 
                      alt={title}
                      loading="lazy"
                      className="absolute inset-0 w-full h-full object-cover opacity-40 group-hover:opacity-60 group-hover:scale-105 transition-all duration-700 ease-out -z-10"
                      onError={(e) => {
                        e.currentTarget.style.display = 'none';
                        e.currentTarget.parentElement!.style.background = "linear-gradient(135deg, #0a1628 0%, #06243A 100%)";
                      }}
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-[#050B16]/80 to-transparent -z-10 pointer-events-none transition-opacity group-hover:opacity-80" />
                  </>
                ) : (
                  <div className="absolute inset-0 bg-gradient-to-br from-[#0a1628] to-[#050B16] -z-10" />
                )}

                {/* Content */}
                <div className="p-8 relative z-10">
                  <div className="w-10 h-10 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4 border border-cyan-500/30">
                    <Icon className="w-5 h-5 text-cyan-400" />
                  </div>
                  <h3 className="font-space font-bold text-2xl text-white mb-3 tracking-tight">
                    {title}
                  </h3>
                  <p className="text-slate-300 text-sm leading-relaxed mb-6 max-w-md opacity-80 group-hover:opacity-100 transition-opacity">
                    {config.desc}
                  </p>
                  <Link 
                    href="/services" 
                    className="inline-flex items-center gap-2 text-sm font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors"
                  >
                    Explore <span className="transform transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
                
                {/* Hover Border Glow */}
                <div className="absolute inset-0 rounded-2xl border-2 border-cyan-500/0 group-hover:border-cyan-500/30 transition-colors pointer-events-none" />
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}