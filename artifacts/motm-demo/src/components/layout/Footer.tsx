import React from "react";
import { Link } from "wouter";
import { COMPANY, SERVICES } from "@/data/company";
import { Linkedin, Twitter, Facebook } from "lucide-react";

export default function Footer() {
  return (
    <footer className="relative bg-[#050B16] pt-24 pb-8 overflow-hidden border-t border-white/5">
      {/* Blueprint grid bg overlay */}
      <div className="absolute inset-0 grid-bg opacity-20 pointer-events-none" />
      
      <div className="max-w-7xl mx-auto px-6 relative z-10">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-8 mb-16">
          
          {/* Brand Col */}
          <div className="md:col-span-4 lg:col-span-4 flex flex-col gap-6">
            <Link href="/" className="flex items-center gap-1 group inline-flex w-fit">
              <span className="font-space font-bold text-2xl tracking-tight text-white group-hover:text-cyan-400 transition-colors">MOTM</span>
              <span className="text-cyan-500 font-bold text-3xl leading-none mb-1">•</span>
            </Link>
            <p className="text-slate-400 max-w-sm">
              {COMPANY.tagline}
            </p>
            <div className="flex gap-4 mt-2">
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all">
                <Linkedin className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="w-10 h-10 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-slate-400 hover:text-cyan-400 hover:border-cyan-500/30 hover:bg-cyan-500/10 transition-all">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 lg:col-span-2">
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-wider text-sm">Company</h4>
            <ul className="space-y-4">
              {["Services", "Industries", "About", "Insights", "Contact"].map(link => (
                <li key={link}>
                  <Link href={`/${link.toLowerCase()}`} className="text-slate-400 hover:text-cyan-400 transition-colors text-sm">
                    {link}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Services */}
          <div className="md:col-span-5 lg:col-span-3">
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-wider text-sm">Capabilities</h4>
            <ul className="space-y-4">
              {SERVICES.slice(0, 5).map((service, i) => (
                <li key={i}>
                  <Link href="/services" className="text-slate-400 hover:text-cyan-400 transition-colors text-sm block leading-snug">
                    {service.split(' —')[0]}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Contact */}
          <div className="md:col-span-12 lg:col-span-3">
            <h4 className="font-space font-bold text-white mb-6 uppercase tracking-wider text-sm">Headquarters</h4>
            <p className="text-slate-400 text-sm leading-relaxed mb-6">
              {COMPANY.address}
            </p>
            <Link href="/contact" className="text-cyan-400 font-medium text-sm hover:text-cyan-300 transition-colors flex items-center gap-2 group">
              Get Directions 
              <span className="transform transition-transform group-hover:translate-x-1">→</span>
            </Link>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-slate-500 text-sm">
            {COMPANY.copyright}
          </p>
          <div className="flex gap-6 text-sm">
            <Link href="/privacy" className="text-slate-500 hover:text-slate-300 transition-colors">Privacy Policy</Link>
            <Link href="/terms" className="text-slate-500 hover:text-slate-300 transition-colors">Terms of Service</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}