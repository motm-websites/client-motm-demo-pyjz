import React from "react";
import { Link } from "wouter";
import { Target, Users, TrendingUp, Clock } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { GlassCard } from "@/components/ui/GlassCard";

const INSIGHTS = [
  {
    category: "Lead Generation",
    time: "6 min read",
    title: "Why 80% of B2B Lead Generation Fails in Industrial Markets — and How to Fix It",
    icon: Target,
    color: "cyan"
  },
  {
    category: "ABM Strategy",
    time: "8 min read",
    title: "Account-Based Marketing for Engineering Companies: A Practical Implementation Guide",
    icon: Users,
    color: "blue"
  },
  {
    category: "Sales Strategy",
    time: "5 min read",
    title: "Building a Predictable Sales Pipeline When Your Product Has a 6-Month Sales Cycle",
    icon: TrendingUp,
    color: "indigo"
  }
];

export function InsightsPreview() {
  return (
    <section id="insights" className="py-24 bg-[#080F1C] relative border-t border-white/5">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <SectionHeading 
            eyebrow="INSIGHTS"
            title="From the MOTM Growth Intelligence Desk"
            className="mb-0"
          />
          <Link href="/insights" className="text-sm font-bold uppercase tracking-wider text-cyan-400 hover:text-cyan-300 transition-colors whitespace-nowrap mb-2">
            View All Insights →
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {INSIGHTS.map((insight, i) => {
            const Icon = insight.icon;
            return (
              <GlassCard key={i} className="p-0 flex flex-col group h-full cursor-pointer">
                {/* Graphic Panel (No external images) */}
                <div className="h-48 bg-gradient-to-br from-[#050B16] to-[#0A1628] border-b border-white/5 relative overflow-hidden flex items-center justify-center">
                  <Icon className="absolute w-64 h-64 text-white/[0.03] -rotate-12 group-hover:scale-110 transition-transform duration-700" />
                  <div className="relative w-16 h-16 rounded-2xl bg-white/5 border border-white/10 flex items-center justify-center backdrop-blur-sm group-hover:scale-110 transition-transform duration-300 shadow-[0_0_30px_rgba(6,182,212,0.15)]">
                    <Icon className="w-8 h-8 text-cyan-400" />
                  </div>
                </div>

                {/* Content */}
                <div className="p-6 flex-1 flex flex-col">
                  <div className="flex items-center gap-4 mb-4">
                    <span className="text-xs font-bold uppercase tracking-wider text-cyan-400">
                      {insight.category}
                    </span>
                    <span className="flex items-center gap-1 text-xs text-slate-500">
                      <Clock className="w-3 h-3" /> {insight.time}
                    </span>
                  </div>
                  <h3 className="font-space font-bold text-xl text-white leading-snug mb-6 group-hover:text-cyan-100 transition-colors">
                    {insight.title}
                  </h3>
                  <Link href="/insights" className="mt-auto text-sm font-bold uppercase tracking-wider text-slate-400 group-hover:text-cyan-400 transition-colors inline-flex items-center gap-2">
                    Read Article <span className="transform transition-transform group-hover:translate-x-1">→</span>
                  </Link>
                </div>
              </GlassCard>
            );
          })}
        </div>
      </div>
    </section>
  );
}