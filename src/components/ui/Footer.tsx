'use client';

import { ArrowUp, Terminal, Heart, Mail, Phone, Globe } from 'lucide-react';
import { PERSONAL_INFO } from '@/data/portfolioData';
import { GithubIcon, LinkedinIcon } from '@/components/ui/Icons';

export function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="relative border-t border-white/10 py-14 px-4 sm:px-8 bg-slate-950 z-10">
      <div className="max-w-6xl mx-auto">

        {/* Top Row: Brand + Links */}
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-8 mb-10">
          
          {/* Brand */}
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 rounded-xl bg-emerald-600/20 border border-emerald-500/30 flex items-center justify-center">
              <Terminal className="w-5 h-5 text-emerald-400" />
            </div>
            <div>
              <span className="text-base font-bold text-white block">
                {PERSONAL_INFO.name}
              </span>
              <span className="text-xs text-gray-500 font-mono">
                {PERSONAL_INFO.title}
              </span>
            </div>
          </div>

          {/* Social Icons */}
          <div className="flex items-center gap-3">
            <a
              href={PERSONAL_INFO.github}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-emerald-600/20 text-gray-400 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              aria-label="GitHub"
              data-cursor="pointer"
            >
              <GithubIcon className="w-4.5 h-4.5" />
            </a>
            <a
              href={PERSONAL_INFO.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-blue-400 hover:bg-blue-600/20 text-gray-400 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              aria-label="LinkedIn"
              data-cursor="pointer"
            >
              <LinkedinIcon className="w-4.5 h-4.5" />
            </a>
            <a
              href={PERSONAL_INFO.portfolio}
              target="_blank"
              rel="noopener noreferrer"
              className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 hover:border-amber-400 hover:bg-amber-600/20 text-gray-400 hover:text-white flex items-center justify-center transition-all hover:scale-110"
              aria-label="Portfolio"
              data-cursor="pointer"
            >
              <Globe className="w-4.5 h-4.5" />
            </a>
          </div>
        </div>

        {/* Contact Info Row */}
        <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 mb-10 py-6 px-6 rounded-2xl bg-white/[0.02] border border-white/5">
          <a
            href={`mailto:${PERSONAL_INFO.email}`}
            className="flex items-center gap-2.5 text-gray-400 hover:text-emerald-300 transition-colors text-sm"
            data-cursor="pointer"
          >
            <Mail className="w-4 h-4 text-emerald-400" />
            <span>{PERSONAL_INFO.email}</span>
          </a>
          <a
            href={`tel:${PERSONAL_INFO.phone}`}
            className="flex items-center gap-2.5 text-gray-400 hover:text-emerald-300 transition-colors text-sm"
            data-cursor="pointer"
          >
            <Phone className="w-4 h-4 text-amber-400" />
            <span>{PERSONAL_INFO.phone}</span>
          </a>
          <a
            href={PERSONAL_INFO.portfolio}
            target="_blank"
            rel="noopener noreferrer"
            className="flex items-center gap-2.5 text-gray-400 hover:text-emerald-300 transition-colors text-sm"
            data-cursor="pointer"
          >
            <Globe className="w-4 h-4 text-blue-400" />
            <span>mohammadaman.in</span>
          </a>
        </div>

        {/* Bottom Row */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4 pt-6 border-t border-white/5">
          <span className="text-xs text-gray-500 font-mono">
            © {new Date().getFullYear()} {PERSONAL_INFO.name}. All rights reserved.
          </span>

          <div className="text-xs text-gray-400 flex items-center gap-1 font-mono">
            <span>Crafted with</span>
            <Heart className="w-3.5 h-3.5 text-amber-400 fill-amber-400" />
            <span>using Next.js & R3F</span>
          </div>

          <button
            onClick={scrollToTop}
            className="p-2.5 rounded-xl bg-white/5 border border-white/10 hover:border-emerald-400 hover:bg-white/10 text-gray-400 hover:text-white transition-all flex items-center gap-2 text-xs font-mono group"
            data-cursor="pointer"
          >
            <span>TOP</span>
            <ArrowUp className="w-3.5 h-3.5 group-hover:-translate-y-1 transition-transform text-emerald-400" />
          </button>
        </div>
      </div>
    </footer>
  );
}
