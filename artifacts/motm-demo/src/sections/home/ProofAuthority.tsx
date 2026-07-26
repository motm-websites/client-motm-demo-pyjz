import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { CASE_STUDIES } from "@/data/company";
import { getImageSrc } from "@/data/images";
import { Button } from "@/components/ui/Button";
import { useForm } from "@/components/forms/FormContext";
import { GlassCard } from "@/components/ui/GlassCard";

const PROOFS = [
  {
    id: "proof-epc",
    industry: "EPC Company",
    title: CASE_STUDIES[0],
    scope: "Scope: B2B Pipeline Development beyond referrals via multi-channel outreach and ABM targeting."
  },
  {
    id: "proof-precision",
    industry: "Precision Manufacturing MNC",
    title: CASE_STUDIES[1],
    scope: "Scope: Scalable growth system with premium pricing strategy for international component manufacturer."
  },
  {
    id: "proof-automation",
    industry: "Premium Automation",
    title: CASE_STUDIES[2],
    scope: "Scope: Account-Based Marketing execution for high-value automation sector accounts."
  }
];

export function ProofAuthority() {
  const { openForm } = useForm();

  return (
    <section id="proof" className="py-24 bg-[#050B16]">
      <div className="max-w-7xl mx-auto px-6">
        <SectionHeading 
          eyebrow="PROOF OF WORK"
          title="Results That Speak in Business Terms"
          className="mb-16"
        />

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-12">
          {PROOFS.map((proof, i) => (
            <GlassCard key={i} className="p-0 overflow-hidden flex flex-col group h-full">
              {/* Image Layer */}
              <div className="relative h-48 sm:h-56 overflow-hidden">
                <img 
                  src={getImageSrc(proof.id)} 
                  alt={proof.title}
                  className="w-full h-full object-cover opacity-80 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500"
                  onError={(e) => {
                    e.currentTarget.style.display = 'none';
                    e.currentTarget.parentElement!.style.background = "linear-gradient(135deg, #050B16 0%, #071E30 100%)";
                  }}
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] to-transparent" />
                <div className="absolute top-4 left-4">
                  <span className="px-3 py-1 text-xs font-bold uppercase tracking-wider bg-black/60 backdrop-blur-md border border-white/20 text-white rounded-full">
                    {proof.industry}
                  </span>
                </div>
              </div>

              {/* Content Layer */}
              <div className="p-6 flex-1 flex flex-col relative z-10 -mt-6">
                <h3 className="font-space font-bold text-xl text-white mb-4 line-clamp-3">
                  {proof.title}
                </h3>
                <p className="text-slate-400 text-sm mb-6 flex-1">
                  {proof.scope}
                </p>
                <button 
                  onClick={() => openForm("case-study")}
                  className="text-cyan-400 text-sm font-bold uppercase tracking-wider hover:text-cyan-300 transition-colors flex items-center gap-2 mt-auto"
                >
                  Request Case Study →
                </button>
              </div>
            </GlassCard>
          ))}
        </div>

        <p className="text-center text-sm text-slate-500 italic max-w-2xl mx-auto">
          Case study access available upon request. All client operational information and metrics are shared under NDA and modified to protect client confidentiality.
        </p>
      </div>
    </section>
  );
}