import React, { useState } from "react";
import { Loader2, CheckCircle2 } from "lucide-react";
import { Button } from "@/components/ui/Button";

export function FeaturedCTA() {
  const [email, setEmail] = useState("");
  const [status, setStatus] = useState<"idle" | "loading" | "success">("idle");
  const [error, setError] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email || !/^\S+@\S+\.\S+$/.test(email)) {
      setError("Please enter a valid business email");
      return;
    }
    setError("");
    setStatus("loading");
    setTimeout(() => {
      setStatus("success");
    }, 1500);
  };

  return (
    <section className="py-24 bg-[#050B16] relative px-6">
      <div className="max-w-4xl mx-auto relative rounded-3xl overflow-hidden shadow-[0_0_50px_rgba(6,182,212,0.1)]">
        {/* Background */}
        <div className="absolute inset-0 bg-gradient-to-br from-[#0A1628] to-[#050B16] -z-10" />
        <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top_right,rgba(6,182,212,0.15),transparent_50%)] -z-10" />
        <div className="absolute inset-0 grid-bg opacity-[0.03] -z-10" />
        
        <div className="p-8 md:p-16 flex flex-col items-center text-center relative z-10 border border-white/10 rounded-3xl">
          <span className="text-xs font-bold uppercase tracking-[0.15em] text-amber-400 bg-amber-400/10 px-4 py-1.5 rounded-full border border-amber-400/20 mb-6 flex items-center gap-2">
            <span className="w-1.5 h-1.5 rounded-full bg-amber-400 animate-pulse" />
            LIMITED AVAILABILITY — FREE STRATEGY SESSION
          </span>
          
          <h2 className="font-space font-bold text-3xl md:text-4xl lg:text-5xl text-white tracking-tight leading-tight mb-4">
            Get a Free B2B Growth Audit for Your Business
          </h2>
          
          <p className="text-slate-400 text-lg md:text-xl max-w-2xl mb-10 leading-relaxed">
            In 45 minutes, we'll identify your three biggest pipeline gaps and outline an action plan. No obligation. Engineers and manufacturing operators only.
          </p>

          {status === "success" ? (
            <div className="flex flex-col items-center animate-in fade-in zoom-in duration-500">
              <div className="w-12 h-12 rounded-full bg-cyan-500/20 flex items-center justify-center mb-4">
                <CheckCircle2 className="w-6 h-6 text-cyan-400" />
              </div>
              <p className="text-lg font-space font-bold text-white mb-2">Request received!</p>
              <p className="text-slate-400">We'll reach out to {email} within one business day.</p>
            </div>
          ) : (
            <form onSubmit={handleSubmit} className="w-full max-w-md flex flex-col gap-3">
              <div className="flex flex-col sm:flex-row gap-3">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Your business email"
                  className={`flex-1 h-14 bg-black/40 border ${error ? 'border-red-500' : 'border-white/20 focus:border-cyan-500'} rounded-xl px-4 text-white outline-none backdrop-blur-sm transition-colors`}
                />
                <Button type="submit" size="lg" disabled={status === "loading"} className="h-14 shrink-0 sm:w-auto w-full">
                  {status === "loading" ? <Loader2 className="w-5 h-5 animate-spin" /> : "Request Free Audit →"}
                </Button>
              </div>
              {error && <p className="text-red-400 text-xs text-left px-2">{error}</p>}
            </form>
          )}
        </div>
      </div>
    </section>
  );
}