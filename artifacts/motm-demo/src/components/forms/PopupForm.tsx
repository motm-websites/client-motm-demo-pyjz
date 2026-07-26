import React, { useState, useEffect } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { X, CheckCircle2, Loader2, AlertCircle } from "lucide-react";
import { useForm } from "./FormContext";
import { Button } from "../ui/Button";

const ENQUIRY_TYPES = [
  "B2B Lead Generation",
  "Sales Outsourcing & Strategy",
  "Account-Based Marketing (ABM)",
  "Omnichannel Outreach",
  "Pipeline Building",
  "General Enquiry",
];

const INDUSTRIES = [
  "Industrial Manufacturing",
  "Engineering Products",
  "Precision Component Manufacturing",
  "Automation",
  "EPC",
  "Other",
];

const QUALIFIERS: Record<string, string[]> = {
  "B2B Lead Generation": ["No consistent pipeline", "Relying on referrals", "Limited market reach", "Low qualified leads"],
  "Sales Outsourcing & Strategy": ["No dedicated sales team", "High cost of in-house sales", "Poor conversion rates", "Need strategy & execution"],
  "Account-Based Marketing (ABM)": ["Unclear target accounts", "Low engagement rates", "Need decision-maker access", "Premium segment targeting"],
  "Omnichannel Outreach": ["Email only", "LinkedIn only", "No structured outreach", "Inconsistent follow-up"],
  "Pipeline Building": ["No pipeline visibility", "Long sales cycles", "Low win rates", "No performance tracking"],
  "General Enquiry": ["Exploring options", "Already have a sales team", "Looking for a partner", "Need full outsourcing"],
};

export function PopupForm() {
  const { isOpen, intent, prefilled, closeForm } = useForm();
  const [step, setStep] = useState(1);
  const [enquiryType, setEnquiryType] = useState<string>("");
  const [industry, setIndustry] = useState<string>("");
  const [selectedQualifiers, setSelectedQualifiers] = useState<string[]>([]);
  
  const [formData, setFormData] = useState({ name: "", company: "", phone: "", email: "", message: "" });
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");

  // Reset form when intent/prefilled changes or modal opens
  useEffect(() => {
    if (isOpen) {
      setStep(1);
      setStatus("idle");
      setErrors({});
      setEnquiryType("");
      setSelectedQualifiers([]);
      setIndustry(prefilled?.category || "");

      if (intent === "strategy-call") setEnquiryType("B2B Lead Generation");
      else if (intent === "case-study") setEnquiryType("General Enquiry");

      if (prefilled?.symptoms) {
        setFormData((prev) => ({
          ...prev,
          message: `Assessment findings:\n- ${prefilled.symptoms!.join("\n- ")}`,
        }));
      } else {
        setFormData({ name: "", company: "", phone: "", email: "", message: "" });
      }
    }
  }, [isOpen, intent, prefilled]);

  if (!isOpen) return null;

  const currentQualifiers = QUALIFIERS[enquiryType] || QUALIFIERS["General Enquiry"];

  const toggleQualifier = (q: string) => {
    setSelectedQualifiers(prev => prev.includes(q) ? prev.filter(x => x !== q) : [...prev, q]);
  };

  const handleNext = () => {
    if (step === 1 && !enquiryType) return;
    if (step === 2 && !industry) return;
    setStep(step + 1);
  };

  const validate = () => {
    const newErrors: Record<string, string> = {};
    if (!formData.name) newErrors.name = "Name is required";
    if (!formData.company) newErrors.company = "Company is required";
    if (!formData.phone || formData.phone.length < 10) newErrors.phone = "Valid phone number is required";
    if (!formData.email || !/^\S+@\S+\.\S+$/.test(formData.email)) newErrors.email = "Valid email is required";
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!validate()) return;
    
    setStatus("loading");
    // Simulate API call
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <AnimatePresence>
      <div className="fixed inset-0 z-[100] flex items-center justify-center p-4">
        {/* Backdrop */}
        <motion.div 
          initial={{ opacity: 0 }} 
          animate={{ opacity: 1 }} 
          exit={{ opacity: 0 }} 
          className="absolute inset-0 bg-black/60 backdrop-blur-sm"
          onClick={status !== "success" ? closeForm : undefined}
        />

        {/* Modal */}
        <motion.div 
          initial={{ scale: 0.95, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          exit={{ scale: 0.95, opacity: 0 }}
          className="relative w-full max-w-xl bg-black/80 backdrop-blur-2xl rounded-3xl overflow-hidden shadow-[0_0_0_1px_rgba(6,182,212,0.3),0_0_40px_rgba(6,182,212,0.08)] flex flex-col max-h-[90vh]"
        >
          {/* Header */}
          <div className="flex items-center justify-between p-6 border-b border-white/10 shrink-0">
            <div>
              {intent === "urgent" && (
                <div className="flex items-center gap-2 text-amber-500 mb-2">
                  <AlertCircle className="w-4 h-4" />
                  <span className="text-xs font-bold uppercase tracking-wider">Priority Review Requested</span>
                </div>
              )}
              {intent === "case-study" && (
                <div className="text-cyan-400 text-xs font-bold uppercase tracking-wider mb-2">Case Study Access</div>
              )}
              <h2 className="text-xl md:text-2xl font-space font-bold text-white">
                {step === 1 ? "What can we help you with?" :
                 step === 2 ? "Tell us about your context" :
                 status === "success" ? "Request Received" : "Contact Details"}
              </h2>
            </div>
            {status !== "success" && (
              <button onClick={closeForm} className="p-2 text-slate-400 hover:text-white rounded-full hover:bg-white/10 transition-colors">
                <X className="w-5 h-5" />
              </button>
            )}
          </div>

          {/* Progress */}
          {status !== "success" && (
            <div className="flex px-6 py-4 gap-2 border-b border-white/5 shrink-0 bg-black/40">
              {[1, 2, 3].map(i => (
                <div key={i} className={`h-1 flex-1 rounded-full transition-colors ${i <= step ? (intent === 'urgent' ? 'bg-amber-500' : 'bg-cyan-500') : 'bg-white/10'}`} />
              ))}
            </div>
          )}

          {/* Body */}
          <div className="p-6 overflow-y-auto custom-scrollbar flex-1">
            <AnimatePresence mode="wait">
              {status === "success" ? (
                <motion.div key="success" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} className="flex flex-col items-center justify-center py-12 text-center">
                  <div className="w-16 h-16 bg-cyan-500/20 rounded-full flex items-center justify-center mb-6">
                    <CheckCircle2 className="w-8 h-8 text-cyan-400" />
                  </div>
                  <h3 className="text-2xl font-space font-bold text-white mb-2">We'll be in touch</h3>
                  <p className="text-slate-400 max-w-sm mb-8">Your request has been received. Our team will review your details and reach out within 24 hours.</p>
                  <Button onClick={closeForm} variant="outline">Close Window</Button>
                </motion.div>
              ) : step === 1 ? (
                <motion.div key="step1" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 20, opacity: 0 }} className="space-y-3">
                  {ENQUIRY_TYPES.map(type => (
                    <button
                      key={type}
                      onClick={() => { setEnquiryType(type); setTimeout(handleNext, 300); }}
                      className={`w-full text-left p-4 rounded-xl border transition-all ${
                        enquiryType === type 
                          ? `bg-${intent === 'urgent' ? 'amber' : 'cyan'}-500/10 border-${intent === 'urgent' ? 'amber' : 'cyan'}-500 text-white` 
                          : 'bg-white/5 border-white/10 text-slate-300 hover:bg-white/10 hover:border-white/20'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </motion.div>
              ) : step === 2 ? (
                <motion.div key="step2" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 20, opacity: 0 }} className="space-y-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">Industry</label>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {INDUSTRIES.map(ind => (
                        <button
                          key={ind}
                          onClick={() => setIndustry(ind)}
                          className={`p-3 rounded-lg border text-sm transition-all text-left ${
                            industry === ind ? 'bg-cyan-500/10 border-cyan-500 text-white' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {ind}
                        </button>
                      ))}
                    </div>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-300 mb-3">Which challenges resonate most?</label>
                    <div className="flex flex-wrap gap-2">
                      {currentQualifiers.map(q => (
                        <button
                          key={q}
                          onClick={() => toggleQualifier(q)}
                          className={`px-4 py-2 rounded-full border text-sm transition-all ${
                            selectedQualifiers.includes(q) ? 'bg-cyan-500/20 border-cyan-500 text-cyan-50 text-center flex items-center' : 'bg-white/5 border-white/10 text-slate-400 hover:bg-white/10'
                          }`}
                        >
                          {q}
                        </button>
                      ))}
                    </div>
                  </div>
                </motion.div>
              ) : (
                <motion.div key="step3" initial={{ x: -20, opacity: 0 }} animate={{ x: 0, opacity: 1 }} exit={{ x: 20, opacity: 0 }}>
                  <form id="popup-form" onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Full Name</label>
                        <input
                          type="text"
                          value={formData.name}
                          onChange={e => setFormData({...formData, name: e.target.value})}
                          className={`w-full bg-white/5 border ${errors.name ? 'border-red-500' : 'border-white/10 focus:border-cyan-500'} rounded-lg px-4 py-3 text-white outline-none`}
                        />
                        {errors.name && <p className="text-red-400 text-xs mt-1">{errors.name}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Company Name</label>
                        <input
                          type="text"
                          value={formData.company}
                          onChange={e => setFormData({...formData, company: e.target.value})}
                          className={`w-full bg-white/5 border ${errors.company ? 'border-red-500' : 'border-white/10 focus:border-cyan-500'} rounded-lg px-4 py-3 text-white outline-none`}
                        />
                        {errors.company && <p className="text-red-400 text-xs mt-1">{errors.company}</p>}
                      </div>
                    </div>
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Phone Number</label>
                        <input
                          type="tel"
                          value={formData.phone}
                          onChange={e => setFormData({...formData, phone: e.target.value})}
                          className={`w-full bg-white/5 border ${errors.phone ? 'border-red-500' : 'border-white/10 focus:border-cyan-500'} rounded-lg px-4 py-3 text-white outline-none`}
                        />
                        {errors.phone && <p className="text-red-400 text-xs mt-1">{errors.phone}</p>}
                      </div>
                      <div>
                        <label className="block text-xs font-medium text-slate-400 mb-1">Work Email</label>
                        <input
                          type="email"
                          value={formData.email}
                          onChange={e => setFormData({...formData, email: e.target.value})}
                          className={`w-full bg-white/5 border ${errors.email ? 'border-red-500' : 'border-white/10 focus:border-cyan-500'} rounded-lg px-4 py-3 text-white outline-none`}
                        />
                        {errors.email && <p className="text-red-400 text-xs mt-1">{errors.email}</p>}
                      </div>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-400 mb-1">Additional Context (Optional)</label>
                      <textarea
                        value={formData.message}
                        onChange={e => setFormData({...formData, message: e.target.value})}
                        rows={3}
                        className="w-full bg-white/5 border border-white/10 focus:border-cyan-500 rounded-lg px-4 py-3 text-white outline-none resize-none"
                      />
                    </div>
                  </form>
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          {/* Footer */}
          {status !== "success" && (
            <div className="p-6 border-t border-white/10 bg-black/40 flex justify-between shrink-0">
              {step > 1 ? (
                <button onClick={() => setStep(step - 1)} className="px-4 py-2 text-sm text-slate-400 hover:text-white">
                  ← Back
                </button>
              ) : <div />}
              
              {step < 3 ? (
                <Button onClick={handleNext} disabled={(step===1 && !enquiryType) || (step===2 && !industry)}>
                  Next Step →
                </Button>
              ) : (
                <Button 
                  onClick={handleSubmit} 
                  disabled={status === "loading"}
                  className={intent === "urgent" ? "bg-amber-600 hover:bg-amber-500" : "bg-gradient-to-r from-cyan-500 to-blue-600 hover:from-cyan-400 hover:to-blue-500"}
                >
                  {status === "loading" ? <Loader2 className="w-5 h-5 animate-spin" /> : "Submit Request →"}
                </Button>
              )}
            </div>
          )}
        </motion.div>
      </div>
    </AnimatePresence>
  );
}