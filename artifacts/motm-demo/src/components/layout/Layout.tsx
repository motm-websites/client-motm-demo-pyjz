import React, { useEffect } from 'react';
import Navbar from './Navbar';
import Footer from './Footer';

export default function Layout({ children }: { children: React.ReactNode }) {
  useEffect(() => {
    const bar = document.getElementById('scroll-progress');
    const handler = () => {
      const scrolled = window.scrollY;
      const max = document.body.scrollHeight - window.innerHeight;
      if (bar && max > 0) {
        bar.style.width = `${(scrolled / max) * 100}%`;
      }
    };
    window.addEventListener('scroll', handler, { passive: true });
    // Trigger once on mount
    handler();
    return () => window.removeEventListener('scroll', handler);
  }, []);
  
  return (
    <>
      <div id="scroll-progress" className="fixed top-0 left-0 h-0.5 bg-gradient-to-r from-cyan-400 to-blue-600 z-[9999] transition-all duration-100" style={{ width: 0 }} />
      <Navbar />
      <main className="flex-1 min-h-screen">
        {children}
      </main>
      <Footer />
    </>
  );
}