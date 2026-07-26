import React from "react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";
import { Marquee } from "@/components/ui/Marquee";
import { Button } from "@/components/ui/Button";

const PAINS = [
  { title: "Inconsistent Pipeline", body: "Without structured lead generation, your pipeline depends on luck and referrals — unpredictable by definition." },
  { title: "Deals Lost to Follow-Up", body: "Over 60% of B2B deals are lost not to competition, but to silence. Weak follow-up is invisible revenue leakage." },
  { title: "Wrong Market, Wrong Contacts", body: "Outreach to the wrong industries or roles wastes budget and burns credibility with the accounts that matter." },
  { title: "Invisible in Your Market", body: "If decision-makers don't know you exist, they buy from someone else — regardless of your product quality." },
  { title: "No Repeatable Process", body: "Every deal requiring heroics from the founder is a deal that can't be replicated, predicted, or scaled." },
  { title: "Growth Without a System", body: "Referral-driven revenue plateaus. Real scale requires a structured, market-facing growth engine." },
];

export function RealProblem() {
  const scrollToServices = () => {
    document.getElementById("services")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="py-24 bg-[#080F1C] relative overflow-hidden">
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(6,182,212,0.05)_0%,transparent_70%)] pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 mb-16 relative z-10">
        <SectionHeading 
          eyebrow="THE REAL COST OF INACTION"
          title={<>
            <span className="text-slate-300 block mb-2">The problem isn't just that you're missing leads.</span>
            <span className="gradient-text">It's the compounding cost of every missed opportunity.</span>
          </>}
          align="center"
          className="max-w-4xl"
        />
      </div>

      <div className="relative z-10 flex flex-col gap-6 mb-16">
        {/* Row 1 */}
        <Marquee 
          direction="left"
          items={PAINS.slice(0, 3).map((pain, i) => (
            <GlassCard key={`r1-${i}`} className="w-[300px] md:w-[350px] p-6 h-full flex flex-col justify-center" hoverEffect={false}>
              <h4 className="font-space font-bold text-white text-lg mb-3">{pain.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{pain.body}</p>
            </GlassCard>
          ))}
          itemClassName="px-3"
        />
        {/* Row 2 */}
        <Marquee 
          direction="right"
          items={PAINS.slice(3, 6).map((pain, i) => (
            <GlassCard key={`r2-${i}`} className="w-[300px] md:w-[350px] p-6 h-full flex flex-col justify-center" hoverEffect={false}>
              <h4 className="font-space font-bold text-white text-lg mb-3">{pain.title}</h4>
              <p className="text-slate-400 text-sm leading-relaxed">{pain.body}</p>
            </GlassCard>
          ))}
          itemClassName="px-3"
        />
      </div>

      <div className="max-w-3xl mx-auto px-6 text-center relative z-10">
        <p className="text-xl text-slate-300 italic mb-10">
          "Every month without a system is not a pause. It's a decision — one your competitors are already making for you."
        </p>
        <Button variant="outline" onClick={scrollToServices}>
          See How We Fix This
        </Button>
      </div>
    </section>
  );
}