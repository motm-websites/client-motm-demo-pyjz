import React, { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { GlassCard } from "./GlassCard";

interface TimelineStep {
  step: number;
  label: string;
  description: string;
}

interface TimelineProps {
  steps: TimelineStep[];
}

export function Timeline({ steps }: TimelineProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const isInView = useInView(containerRef, { once: true, amount: 0.1 });

  return (
    <div ref={containerRef} className="relative w-full max-w-5xl mx-auto py-12">
      {/* Center line (desktop) / Left line (mobile) */}
      <div className="absolute left-[28px] md:left-1/2 md:-translate-x-1/2 top-0 bottom-0 w-[2px] bg-white/10 rounded-full overflow-hidden">
        <motion.div 
          className="w-full bg-gradient-to-b from-cyan-400 via-blue-500 to-transparent origin-top"
          initial={{ height: "0%" }}
          animate={isInView ? { height: "100%" } : { height: "0%" }}
          transition={{ duration: 1.5, ease: "easeInOut" }}
        />
      </div>

      <div className="space-y-12 md:space-y-24">
        {steps.map((item, index) => {
          const isEven = index % 2 === 0;
          return (
            <motion.div 
              key={item.step}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.6, delay: 0.2 }}
              className={`relative flex flex-col md:flex-row items-start md:items-center gap-8 ${
                isEven ? "md:flex-row-reverse" : ""
              }`}
            >
              {/* Step Node */}
              <div className="absolute left-0 md:left-1/2 md:-translate-x-1/2 w-14 h-14 rounded-full bg-[#050B16] border-2 border-cyan-500/30 flex items-center justify-center shadow-[0_0_20px_rgba(6,182,212,0.15)] z-10">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan-400 to-blue-600 flex items-center justify-center">
                  <span className="font-space font-bold text-white text-lg">{item.step}</span>
                </div>
              </div>

              {/* Spacer for desktop layout */}
              <div className="hidden md:block w-1/2" />

              {/* Content Card */}
              <div className="w-full md:w-1/2 pl-20 md:pl-0 px-0 md:px-12">
                <GlassCard className="p-6 md:p-8">
                  <h3 className="font-space font-bold text-xl md:text-2xl text-white mb-3">{item.label}</h3>
                  <p className="text-slate-400 leading-relaxed">{item.description}</p>
                </GlassCard>
              </div>
            </motion.div>
          );
        })}
      </div>
    </div>
  );
}