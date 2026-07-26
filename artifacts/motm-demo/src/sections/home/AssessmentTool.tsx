import React, { useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Factory, Wrench, Package, GitBranch, Check, ArrowRight, RefreshCcw } from "lucide-react";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { Button } from "@/components/ui/Button";
import { useForm } from "@/components/forms/FormContext";

const CATEGORIES = [
  { id: "manufacturing", label: "I manufacture industrial / engineering products", icon: Factory },
  { id: "services", label: "I offer engineering or technical services", icon: Wrench },
  { id: "components", label: "I supply components or materials to OEMs", icon: Package },
  { id: "epc", label: "I'm a system integrator or EPC contractor", icon: GitBranch },
];

const SYMPTOMS = [
  "No consistent lead generation",
  "Lost deals due to poor follow-up",
  "Wrong targeting — wrong industries or contacts",
  "Low market visibility",
  "No structured sales process",
  "Relying entirely on referrals",
  "No dedicated sales team",
  "Unclear pipeline or forecast",
];

export function AssessmentTool() {
  const { openForm } = useForm();
  const [step, setStep] = useState(1);
  const [category, setCategory] = useState<string | null>(null);
  const [selectedSymptoms, setSelectedSymptoms] = useState<string[]>([]);

  const toggleSymptom = (symptom: string) => {
    setSelectedSymptoms(prev => 
      prev.includes(symptom) ? prev.filter(s => s !== symptom) : [...prev, symptom]
    );
  };

  const getResult = () => {
    const count = selectedSymptoms.length;
    if (count <= 1) return {
      band: "LOW",
      color: "text-cyan-400",
      fill: "bg-cyan-500",
      percent: 25,
      title: "Your Growth System Is in Early Stages",
      body: "You've identified one area of focus — that's a start. Most engineering businesses benefit from a structured review even before gaps become painful."
    };
    if (count <= 3) return {
      band: "ELEVATED",
      color: "text-amber-500",
      fill: "bg-amber-500",
      percent: 60,
      title: "Your Pipeline Has Meaningful Vulnerabilities",
      body: "Multiple growth gaps compound each other. Businesses in this band typically see stagnating pipelines within 12–18 months without intervention."
    };
    return {
      band: "HIGH RISK",
      color: "text-rose-500",
      fill: "bg-rose-500",
      percent: 90,
      title: "Your Business Is Leaving Qualified Revenue Behind",
      body: "With this many active gaps, you're competing at a structural disadvantage. A specialist review is the highest-ROI action you can take right now."
    };
  };

  const result = getResult();

  const handleComplete = () => {
    const catLabel = CATEGORIES.find(c => c.id === category)?.label || "Other";
    openForm("strategy-call", { category: catLabel, symptoms: selectedSymptoms });
  };

  return (
    <section id="assessment-tool" className="py-24 bg-[#050B16] relative">
      <div className="max-w-4xl mx-auto px-6">
        <SectionHeading 
          eyebrow="GROWTH READINESS CHECK"
          title="How Ready Is Your Business for Predictable B2B Growth?"
          subtitle="Answer two quick questions to understand where your biggest gaps are."
          align="center"
          className="mb-16"
        />

        <div className="bg-white/[0.03] backdrop-blur-xl border border-white/10 rounded-3xl p-6 md:p-10 relative overflow-hidden">
          {/* Progress Pill */}
          <div className="absolute top-6 right-6 md:top-10 md:right-10 px-3 py-1 rounded-full bg-white/10 border border-white/20 text-xs font-bold tracking-wider text-slate-300">
            STEP {step} OF 3
          </div>

          <AnimatePresence mode="wait">
            {step === 1 && (
              <motion.div key="step1" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="pt-8">
                <h3 className="text-xl md:text-2xl font-space font-bold text-white mb-8 text-center max-w-xl mx-auto">
                  Which best describes your business model?
                </h3>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {CATEGORIES.map(cat => {
                    const isSelected = category === cat.id;
                    const Icon = cat.icon;
                    return (
                      <button
                        key={cat.id}
                        onClick={() => { setCategory(cat.id); setTimeout(() => setStep(2), 400); }}
                        className={`p-6 rounded-2xl border flex flex-col items-center text-center gap-4 transition-all duration-300 ${
                          isSelected 
                            ? "bg-cyan-500/10 border-cyan-500 shadow-[0_0_20px_rgba(6,182,212,0.2)]" 
                            : "bg-black/40 border-white/10 hover:border-white/30 hover:bg-white/5"
                        }`}
                      >
                        <div className={`w-12 h-12 rounded-full flex items-center justify-center ${isSelected ? 'bg-cyan-500/20 text-cyan-400' : 'bg-white/10 text-slate-400'}`}>
                          <Icon className="w-6 h-6" />
                        </div>
                        <span className={`font-medium ${isSelected ? 'text-white' : 'text-slate-300'}`}>{cat.label}</span>
                      </button>
                    );
                  })}
                </div>
              </motion.div>
            )}

            {step === 2 && (
              <motion.div key="step2" initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: 20 }} className="pt-8 flex flex-col">
                <button onClick={() => setStep(1)} className="self-start text-sm text-slate-400 hover:text-white mb-4 transition-colors">← Back</button>
                <h3 className="text-xl md:text-2xl font-space font-bold text-white mb-2 text-center">
                  What challenges are you currently facing?
                </h3>
                <p className="text-slate-400 text-center mb-8">Select all that apply.</p>
                
                <div className="flex flex-wrap justify-center gap-3 mb-10 max-w-2xl mx-auto">
                  {SYMPTOMS.map(symptom => {
                    const isSelected = selectedSymptoms.includes(symptom);
                    return (
                      <button
                        key={symptom}
                        onClick={() => toggleSymptom(symptom)}
                        className={`px-4 py-3 rounded-full border text-sm md:text-base font-medium transition-all duration-300 flex items-center gap-2 ${
                          isSelected 
                            ? "bg-amber-500/10 border-amber-500 text-amber-200" 
                            : "bg-black/40 border-white/10 text-slate-300 hover:border-white/30 hover:bg-white/5"
                        }`}
                      >
                        {isSelected && <Check className="w-4 h-4 text-amber-500" />}
                        {symptom}
                      </button>
                    );
                  })}
                </div>

                <div className="flex flex-col items-center gap-4 mt-auto">
                  <div className="text-sm text-slate-400">{selectedSymptoms.length} selected</div>
                  <Button 
                    disabled={selectedSymptoms.length === 0} 
                    onClick={() => setStep(3)}
                    className="w-full sm:w-auto min-w-[200px]"
                  >
                    See Your Result <ArrowRight className="w-4 h-4" />
                  </Button>
                </div>
              </motion.div>
            )}

            {step === 3 && (
              <motion.div key="step3" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="pt-8">
                <button onClick={() => setStep(2)} className="text-sm text-slate-400 hover:text-white mb-6 transition-colors flex items-center gap-1"><RefreshCcw className="w-3 h-3" /> Re-assess</button>
                
                <div className="flex flex-col items-center text-center">
                  {/* Gauge */}
                  <div className="relative w-64 h-32 mb-8 overflow-hidden">
                    {/* Background Arc */}
                    <div className="absolute top-0 left-0 w-full h-full border-[16px] border-white/10 rounded-t-full border-b-0" />
                    {/* Foreground Arc */}
                    <motion.div 
                      className={`absolute top-0 left-0 w-full h-[200%] border-[16px] ${result.color.replace('text-', 'border-')} rounded-full border-b-0 border-r-0`}
                      style={{ transformOrigin: "center" }}
                      initial={{ rotate: -135 }}
                      animate={{ rotate: -135 + (result.percent / 100 * 180) }}
                      transition={{ duration: 1.5, ease: "easeOut", delay: 0.2 }}
                    />
                    <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex flex-col items-center">
                      <span className={`text-2xl font-space font-bold ${result.color}`}>{result.band}</span>
                      <span className="text-xs text-slate-400 uppercase tracking-widest mt-1">Impact Level</span>
                    </div>
                  </div>

                  <h3 className="text-2xl md:text-3xl font-space font-bold text-white mb-4">
                    {result.title}
                  </h3>
                  <p className="text-slate-300 max-w-xl mx-auto mb-8 leading-relaxed">
                    {result.body}
                  </p>

                  <div className="bg-black/40 border border-white/10 rounded-xl p-4 md:p-6 w-full max-w-xl mb-8 text-left">
                    <h4 className="text-sm font-bold text-white uppercase tracking-wider mb-4">Identified Factors:</h4>
                    <ul className="space-y-2">
                      {selectedSymptoms.map(s => (
                        <li key={s} className="flex items-start gap-2 text-sm text-slate-400">
                          <div className="w-1.5 h-1.5 rounded-full bg-cyan-500 mt-1.5 shrink-0" />
                          {s}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <Button size="lg" onClick={handleComplete} className="w-full sm:w-auto shadow-[0_0_30px_rgba(6,182,212,0.3)]">
                    Get Your Free Strategy Review
                  </Button>
                  <p className="text-xs text-slate-500 mt-4">
                    This assessment provides a baseline. An MOTM review confirms your real pipeline potential.
                  </p>
                </div>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </section>
  );
}