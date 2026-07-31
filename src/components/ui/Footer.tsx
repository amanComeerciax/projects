'use client';

import { ArrowUp, Terminal, Heart } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 py-12 px-4 sm:px-8 bg-slate-950 z-10">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row items-center justify-between gap-6">
        
        {/* Brand & Copyright */}
        <div className="flex items-center gap-3">
          <div className="w-8 h-8 rounded-lg bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
            <Terminal className="w-4 h-4 text-emerald-400" />
          </div>
          <div>
            <span className="text-sm font-bold text-white block">
              {PERSONAL_INFO.name}
            </span>
            <span className="text-xs text-gray-500 font-mono">
              © {new Date().getFullYear()} All rights reserved. Designed & Built with Next.js 14 & R3F.
            </span>
          </div>
        </div>

        {/* Center Tagline */}
        <div className="text-xs text-gray-400 flex items-center gap-1 font-mono">
          <span>Crafted with</span>
          <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
          <span>for the 3D Web</span>
        </div>

        {/* Back to Top Button */}
        <button
          onClick={scrollToTop}
          className="p-3 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-white/10 text-gray-400 hover:text-white transition-all flex items-center gap-2 text-xs font-mono group"
          data-cursor="pointer"
        >
          <span>BACK TO TOP</span>
          <ArrowUp className="w-4 h-4 group-hover:-translate-y-1 transition-transform text-emerald-400" />
        </button>
      </div>
    </footer>
  );
}
