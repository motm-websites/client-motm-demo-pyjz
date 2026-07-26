import React, { useRef, useState, useEffect } from "react";
import { motion, useMotionValue, useSpring } from "framer-motion";
import { useForm } from "@/components/forms/FormContext";
import { Button } from "@/components/ui/Button";

export function FinalCTABand() {
  const { openForm } = useForm();
  
  // Magnetic button logic
  const btnRef = useRef<HTMLButtonElement>(null);
  const x = useMotionValue(0);
  const y = useMotionValue(0);
  
  const springConfig = { damping: 20, stiffness: 300, mass: 0.5 };
  const springX = useSpring(x, springConfig);
  const springY = useSpring(y, springConfig);

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    if (!btnRef.current) return;
    const rect = btnRef.current.getBoundingClientRect();
    const centerX = rect.left + rect.width / 2;
    const centerY = rect.top + rect.height / 2;
    
    // Max movement is 8px
    const distanceX = (e.clientX - centerX) * 0.2; 
    const distanceY = (e.clientY - centerY) * 0.2;
    
    x.set(Math.max(-8, Math.min(8, distanceX)));
    y.set(Math.max(-8, Math.min(8, distanceY)));
  };

  const handleMouseLeave = () => {
    x.set(0);
    y.set(0);
  };

  return (
    <section className="py-32 bg-[#080F1C] relative overflow-hidden flex flex-col items-center justify-center text-center">
      {/* Dynamic Background */}
      <div className="absolute inset-0 grid-bg opacity-10 pointer-events-none" />
      <div className="absolute top-1/2 left-1/4 -translate-y-1/2 w-96 h-96 bg-cyan-500/20 rounded-full blur-[120px] pointer-events-none animate-[pulse_10s_ease-in-out_infinite]" />
      <div className="absolute top-1/2 right-1/4 -translate-y-1/2 w-96 h-96 bg-blue-600/20 rounded-full blur-[120px] pointer-events-none animate-[pulse_8s_ease-in-out_infinite_reverse]" />

      <div className="max-w-4xl mx-auto px-6 relative z-10 flex flex-col items-center">
        <motion.h2 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-space font-bold text-4xl md:text-5xl lg:text-[4rem] text-white tracking-tight leading-[1.1] mb-6"
        >
          Don't let another quarter pass without a <span className="gradient-text">predictable pipeline.</span>
        </motion.h2>
        
        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="text-xl md:text-2xl text-slate-400 mb-12"
        >
          Every business that waited is now watching competitors who didn't.
        </motion.p>
        
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.4 }}
          className="flex flex-col sm:flex-row gap-4 items-center justify-center"
        >
          <motion.button
            ref={btnRef}
            onMouseMove={handleMouseMove}
            onMouseLeave={handleMouseLeave}
            style={{ x: springX, y: springY }}
            onClick={() => openForm("strategy-call")}
            className="h-14 px-8 text-base bg-white text-black font-medium rounded-full shadow-[0_0_20px_rgba(255,255,255,0.1)] hover:bg-slate-200 transition-colors relative overflow-hidden group min-w-[240px]"
          >
            <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/50 to-transparent -translate-x-full animate-[sheen_6s_infinite] pointer-events-none" style={{ transform: "skewX(-20deg)" }} />
            <span className="relative z-10 font-bold tracking-wide">Book a Free Strategy Call</span>
          </motion.button>
          
          <Button 
            variant="outline" 
            size="lg" 
            onClick={() => document.getElementById("how-we-solve-it")?.scrollIntoView({ behavior: "smooth" })}
          >
            See How It Works
          </Button>
        </motion.div>
      </div>
    </section>
  );
}