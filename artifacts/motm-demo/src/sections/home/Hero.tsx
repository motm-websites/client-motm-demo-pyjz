import React from "react";
import { motion, useScroll, useTransform } from "framer-motion";
import { ChevronDown } from "lucide-react";
import { useForm } from "@/components/forms/FormContext";
import { Button } from "@/components/ui/Button";
import { Badge } from "@/components/ui/Badge";
import { getImageSrc } from "@/data/images";
import { COMPANY } from "@/data/company";

export function Hero() {
  const { openForm } = useForm();
  const { scrollY } = useScroll();
  const y = useTransform(scrollY, [0, 1000], [0, 350]);

  const scrollToSolution = () => {
    document.getElementById("how-we-solve-it")?.scrollIntoView({ behavior: "smooth" });
  };

  return (
    <section className="relative h-[100dvh] min-h-[600px] w-full flex flex-col items-center justify-center overflow-hidden bg-black">
      {/* Media Layer */}
      <motion.div style={{ y }} className="absolute inset-[-10%] w-[120%] h-[120%] z-0">
        <video 
          autoPlay 
          muted 
          loop 
          playsInline 
          poster={getImageSrc("hero-poster")}
          className="w-full h-full object-cover hidden md:block opacity-60"
          onError={(e) => {
            const target = e.currentTarget as HTMLVideoElement;
            target.style.display = 'none';
          }}
        >
          <source src="/hero-1.mp4" type="video/mp4" />
        </video>
        <img 
          src={getImageSrc("hero-poster")} 
          alt="Industrial B2B Operations" 
          className="w-full h-full object-cover md:hidden opacity-60"
          onError={(e) => {
            const target = e.currentTarget as HTMLImageElement;
            target.style.background = "linear-gradient(135deg, #050B16 0%, #0a1628 50%, #050B16 100%)";
          }}
        />
      </motion.div>

      {/* Overlays */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,transparent_20%,rgba(5,11,22,0.85)_80%)] z-0 pointer-events-none" />
      <div className="absolute inset-0 bg-gradient-to-t from-[#050B16] via-transparent to-transparent z-0 pointer-events-none" />
      <div className="absolute inset-0 grid-bg opacity-10 z-0 pointer-events-none" />

      {/* Content */}
      <div className="relative z-10 flex flex-col items-center text-center gap-8 max-w-5xl mx-auto px-6 mt-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
        >
          <Badge pulseColor="amber">B2B Growth Partner for Engineering & Manufacturing</Badge>
        </motion.div>

        <motion.h1 
          className="flex flex-col gap-2 font-space"
          initial="hidden"
          animate="visible"
          variants={{
            hidden: {},
            visible: { transition: { staggerChildren: 0.1, delayChildren: 0.6 } }
          }}
        >
          <motion.span 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-xl md:text-2xl lg:text-3xl text-slate-300 font-medium"
          >
            Most industrial companies generate leads by chance.
          </motion.span>
          <motion.span 
            variants={{ hidden: { opacity: 0, y: 20 }, visible: { opacity: 1, y: 0, transition: { duration: 0.6 } } }}
            className="text-4xl sm:text-5xl md:text-7xl lg:text-[6.5rem] font-bold tracking-tight leading-[1.1] gradient-text"
          >
            MOTM builds systems that make it inevitable.
          </motion.span>
        </motion.h1>

        <motion.p 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.9 }}
          className="text-lg md:text-xl text-slate-400 max-w-3xl leading-relaxed"
        >
          {COMPANY.valueProposition}
        </motion.p>

        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 1.1 }}
          className="flex flex-col sm:flex-row gap-4 mt-4"
        >
          <Button size="lg" onClick={() => openForm("strategy-call")}>
            Book a Free Strategy Call
          </Button>
          <Button variant="outline" size="lg" onClick={scrollToSolution}>
            View Our Approach
          </Button>
        </motion.div>
      </div>

      {/* Scroll Indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.4, duration: 1 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10 flex flex-col items-center gap-2 cursor-pointer"
        onClick={scrollToSolution}
      >
        <span className="text-xs uppercase tracking-widest text-slate-500 font-semibold">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
        >
          <ChevronDown className="text-cyan-500 w-6 h-6" />
        </motion.div>
      </motion.div>
    </section>
  );
}